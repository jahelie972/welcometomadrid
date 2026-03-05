// supabase/functions/create-boost/index.ts
// Supabase Edge Function — Create Boost / Push Campaign
// Deploy: supabase functions deploy create-boost
//
// Creates a PushCampaign record.
// For boost_list type: activates immediately, debits credits.
// For push_notification: sets status=pending for admin approval (no credit debit yet).
// Auth: Yes (partner owner).

import { handleCors } from '../_shared/cors.ts';
import { createUserClient, createAdminClient, getAuthUser } from '../_shared/supabase.ts';
import { jsonResponse, errorResponse } from '../_shared/response.ts';

interface TargetFilter {
  field: string;
  value: string;
}

Deno.serve(async (req: Request) => {
  const corsResponse = handleCors(req);
  if (corsResponse) return corsResponse;

  if (req.method !== 'POST') {
    return errorResponse('Method not allowed', 405);
  }

  try {
    const body = await req.json();
    const {
      partnerId,
      type,
      creditCost,
      message,
      targetFilters,
    } = body as {
      partnerId: string;
      type: 'boost_list' | 'push_notification';
      creditCost: number;
      message?: string;
      targetFilters?: TargetFilter[];
    };

    // --- Validation ---
    if (!partnerId || typeof partnerId !== 'string') {
      return errorResponse('partnerId is required');
    }
    if (!type || !['boost_list', 'push_notification'].includes(type)) {
      return errorResponse('type must be "boost_list" or "push_notification"');
    }
    if (typeof creditCost !== 'number' || creditCost < 1) {
      return errorResponse('creditCost must be a positive number');
    }
    if (type === 'push_notification' && (!message || typeof message !== 'string')) {
      return errorResponse('message is required for push_notification');
    }
    if (message && message.length > 500) {
      return errorResponse('message must be at most 500 characters');
    }

    // Authenticate user
    const userClient = createUserClient(req);
    const user = await getAuthUser(userClient);
    const userId = user.id;

    const adminClient = createAdminClient();

    // Verify partner ownership
    const { data: partner, error: partnerError } = await adminClient
      .from('partners')
      .select('id, userId, creditBalance, boostActive')
      .eq('id', partnerId)
      .single();

    if (partnerError || !partner) {
      return errorResponse('Partner not found', 404);
    }

    if (partner.userId !== userId) {
      return errorResponse('Not authorized for this partner', 403, 'NOT_OWNER');
    }

    // Check credit balance
    const currentBalance = partner.creditBalance || 0;
    if (currentBalance < creditCost) {
      return errorResponse(
        'Insufficient credits',
        400,
        'INSUFFICIENT_CREDITS',
      );
    }

    const now = new Date().toISOString();

    if (type === 'boost_list') {
      // --- BOOST LIST: Activate immediately ---

      // Check no existing active boost
      if (partner.boostActive) {
        return errorResponse(
          'A boost is already active for this partner',
          409,
          'BOOST_ALREADY_ACTIVE',
        );
      }

      const expiresAt = new Date(
        Date.now() + 7 * 24 * 60 * 60 * 1000,
      ).toISOString(); // +7 days

      // Create PushCampaign
      const { data: campaign, error: campaignError } = await adminClient
        .from('push_campaigns')
        .insert({
          partnerId,
          type: 'boost_list',
          creditCost,
          status: 'active',
          startsAt: now,
          expiresAt,
          impressions: 0,
          clicks: 0,
        })
        .select('id')
        .single();

      if (campaignError) {
        console.error('Failed to create boost campaign:', campaignError);
        return errorResponse('Failed to create boost', 500);
      }

      // Debit credits
      const newBalance = currentBalance - creditCost;

      const { error: txError } = await adminClient
        .from('credit_transactions')
        .insert({
          partnerId,
          type: 'spend',
          amount: -creditCost,
          balanceAfter: newBalance,
          description: 'Boost liste (7 jours)',
          pushCampaignId: campaign.id,
        });

      if (txError) {
        console.error('Failed to create credit transaction:', txError);
      }

      // Update Partner credit balance and boost status
      const { error: updateError } = await adminClient
        .from('partners')
        .update({
          creditBalance: newBalance,
          boostActive: true,
          boostExpiresAt: expiresAt,
        })
        .eq('id', partnerId);

      if (updateError) {
        console.error('Failed to update partner:', updateError);
      }

      return jsonResponse({
        success: true,
        campaignId: campaign.id,
        type: 'boost_list',
        status: 'active',
        expiresAt,
        newBalance,
      });
    } else {
      // --- PUSH NOTIFICATION: Pending admin approval ---
      // Credits are NOT debited yet (debited on admin approval)

      const { data: campaign, error: campaignError } = await adminClient
        .from('push_campaigns')
        .insert({
          partnerId,
          type: 'push_notification',
          creditCost,
          message,
          targetFilters: targetFilters || null,
          status: 'pending',
          impressions: 0,
          clicks: 0,
        })
        .select('id')
        .single();

      if (campaignError) {
        console.error('Failed to create push campaign:', campaignError);
        return errorResponse('Failed to create campaign', 500);
      }

      return jsonResponse({
        success: true,
        campaignId: campaign.id,
        type: 'push_notification',
        status: 'pending',
      });
    }
  } catch (err) {
    if (err instanceof Error && err.message === 'Unauthorized') {
      return errorResponse('Unauthorized', 401);
    }
    console.error('create-boost error:', err);
    return errorResponse('Internal server error', 500);
  }
});
