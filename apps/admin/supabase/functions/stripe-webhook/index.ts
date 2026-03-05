// supabase/functions/stripe-webhook/index.ts
// Supabase Edge Function — Stripe Webhook
// Deploy: supabase functions deploy stripe-webhook
//
// Handles Stripe webhook events (checkout.session.completed) for credit purchases.
// Creates CreditTransaction record, updates Partner.creditBalance.
// Also handles subscription events (future, Jan 2027).

import { corsHeaders } from '../_shared/cors.ts';
import { createAdminClient } from '../_shared/supabase.ts';
import { jsonResponse, errorResponse } from '../_shared/response.ts';
import Stripe from 'stripe';

const stripe = new Stripe(Deno.env.get('STRIPE_SECRET_KEY')!, {
  apiVersion: '2024-06-20',
});

const WEBHOOK_SECRET = Deno.env.get('STRIPE_WEBHOOK_SECRET')!;

Deno.serve(async (req: Request) => {
  // CORS preflight
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  if (req.method !== 'POST') {
    return errorResponse('Method not allowed', 405);
  }

  try {
    // Verify Stripe signature
    const body = await req.text();
    const signature = req.headers.get('stripe-signature');

    if (!signature) {
      return errorResponse('Missing stripe-signature header', 400);
    }

    let event: Stripe.Event;
    try {
      event = await stripe.webhooks.constructEventAsync(
        body,
        signature,
        WEBHOOK_SECRET,
      );
    } catch (err) {
      console.error('Webhook signature verification failed:', err);
      return errorResponse('Invalid signature', 400);
    }

    const adminClient = createAdminClient();

    switch (event.type) {
      // ==============================
      // Credit Purchase (one-time)
      // ==============================
      case 'checkout.session.completed': {
        const session = event.data.object as Stripe.Checkout.Session;

        // Only handle payment mode (credits), not subscription mode
        if (session.mode !== 'payment') {
          break;
        }

        const partnerId = session.metadata?.partnerId;
        const creditAmount = parseInt(session.metadata?.creditAmount || '0', 10);

        if (!partnerId || !creditAmount) {
          console.error('Missing metadata in checkout session:', session.id);
          break;
        }

        // Get current partner balance
        const { data: partner, error: partnerError } = await adminClient
          .from('partners')
          .select('id, creditBalance')
          .eq('id', partnerId)
          .single();

        if (partnerError || !partner) {
          console.error('Partner not found for credit purchase:', partnerId);
          break;
        }

        const currentBalance = partner.creditBalance || 0;
        const newBalance = currentBalance + creditAmount;

        // Create CreditTransaction record
        const { error: txError } = await adminClient
          .from('credit_transactions')
          .insert({
            partnerId,
            type: 'purchase',
            amount: creditAmount,
            balanceAfter: newBalance,
            description: `Achat de ${creditAmount} credits`,
            stripeSessionId: session.id,
          });

        if (txError) {
          console.error('Failed to create credit transaction:', txError);
          break;
        }

        // Update Partner.creditBalance
        const { error: updateError } = await adminClient
          .from('partners')
          .update({ creditBalance: newBalance })
          .eq('id', partnerId);

        if (updateError) {
          console.error('Failed to update partner credit balance:', updateError);
        }

        console.log(
          `Credit purchase: partner=${partnerId}, credits=+${creditAmount}, newBalance=${newBalance}`,
        );
        break;
      }

      // ==============================
      // Subscription Events (future, Jan 2027)
      // ==============================
      case 'customer.subscription.created':
      case 'customer.subscription.updated': {
        const subscription = event.data.object as Stripe.Subscription;
        const partnerId = subscription.metadata?.partnerId;

        if (!partnerId) {
          console.error('Missing partnerId in subscription metadata');
          break;
        }

        // Determine plan from price ID
        const priceId = subscription.items.data[0]?.price?.id;
        let plan = 'free';
        if (priceId?.includes('starter')) plan = 'starter';
        else if (priceId?.includes('pro')) plan = 'pro';

        // Map Stripe subscription status
        let subscriptionStatus = 'active';
        if (subscription.status === 'canceled' || subscription.status === 'unpaid') {
          subscriptionStatus = 'cancelled';
        } else if (
          subscription.status === 'past_due' ||
          subscription.status === 'incomplete_expired'
        ) {
          subscriptionStatus = 'expired';
        }

        await adminClient
          .from('partners')
          .update({
            subscriptionPlan: plan,
            subscriptionStatus,
          })
          .eq('id', partnerId);

        console.log(
          `Subscription ${event.type}: partner=${partnerId}, plan=${plan}, status=${subscriptionStatus}`,
        );
        break;
      }

      case 'customer.subscription.deleted': {
        const subscription = event.data.object as Stripe.Subscription;
        const partnerId = subscription.metadata?.partnerId;

        if (!partnerId) {
          console.error('Missing partnerId in subscription metadata');
          break;
        }

        await adminClient
          .from('partners')
          .update({
            subscriptionPlan: 'free',
            subscriptionStatus: 'cancelled',
          })
          .eq('id', partnerId);

        console.log(`Subscription cancelled: partner=${partnerId}`);
        break;
      }

      default:
        console.log(`Unhandled event type: ${event.type}`);
    }

    // Always return 200 to Stripe to acknowledge receipt
    return jsonResponse({ received: true });
  } catch (err) {
    console.error('stripe-webhook error:', err);
    // Return 200 even on error to prevent Stripe from retrying
    // (log the error for investigation)
    return jsonResponse({ received: true, error: 'Internal processing error' });
  }
});
