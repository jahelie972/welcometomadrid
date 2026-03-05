// supabase/functions/approve-campaign/index.ts
// Supabase Edge Function — Approve/Reject Campaign
// Deploy: supabase functions deploy approve-campaign
//
// Admin approves or rejects a PushCampaign.
// If approved: activates, debits credits.
// If rejected: sets rejection reason, refunds if needed.
// Auth: Yes (admin via custom claims).

import { handleCors } from '../_shared/cors.ts';
import { createUserClient, createAdminClient, getAuthUser } from '../_shared/supabase.ts';
import { jsonResponse, errorResponse } from '../_shared/response.ts';

Deno.serve(async (req: Request) => {
  const corsResponse = handleCors(req);
  if (corsResponse) return corsResponse;

  if (req.method !== 'POST') {
    return errorResponse('Method not allowed', 405);
  }

  try {
    const body = await req.json();
    const { campaignId, action, rejectionReason } = body as {
      campaignId: string;
      action: 'approve' | 'reject';
      rejectionReason?: string;
    };

    // --- Validation ---
    if (!campaignId || typeof campaignId !== 'string') {
      return errorResponse('campaignId is required');
    }
    if (!action || !['approve', 'reject'].includes(action)) {
      return errorResponse('action must be "approve" or "reject"');
    }
    if (action === 'reject' && (!rejectionReason || typeof rejectionReason !== 'string')) {
      return errorResponse('rejectionReason is required when rejecting');
    }

    // Authenticate user and verify admin role
    const userClient = createUserClient(req);
    const user = await getAuthUser(userClient);

    // Check admin role via app_metadata custom claims
    const isAdmin =
      user.app_metadata?.role === 'admin' ||
      user.app_metadata?.role === 'super';

    if (!isAdmin) {
      return errorResponse('Admin access required', 403);
    }

    const adminClient = createAdminClient();

    // Get the campaign
    const { data: campaign, error: campaignError } = await adminClient
      .from('push_campaigns')
      .select('id, partnerId, type, creditCost, status')
      .eq('id', campaignId)
      .single();

    if (campaignError || !campaign) {
      return errorResponse('Campaign not found', 404);
    }

    if (campaign.status !== 'pending') {
      return errorResponse(
        'Campaign is not in pending status',
        400,
        'INVALID_STATUS',
      );
    }

    // Get partner for credit operations
    const { data: partner, error: partnerError } = await adminClient
      .from('partners')
      .select('id, creditBalance')
      .eq('id', campaign.partnerId)
      .single();

    if (partnerError || !partner) {
      return errorResponse('Partner not found', 404);
    }

    const now = new Date().toISOString();

    if (action === 'approve') {
      // --- APPROVE ---

      // Check credit balance (partner may have spent credits since submitting)
      const currentBalance = partner.creditBalance || 0;
      if (currentBalance < campaign.creditCost) {
        return errorResponse(
          'Partner has insufficient credits',
          400,
          'INSUFFICIENT_CREDITS',
        );
      }

      const newBalance = currentBalance - campaign.creditCost;

      // Update campaign status to active
      const campaignUpdate: Record<string, unknown> = {
        status: 'active',
        startsAt: now,
      };

      // For push notifications, set an expiration (e.g., 24 hours)
      if (campaign.type === 'push_notification') {
        campaignUpdate.expiresAt = new Date(
          Date.now() + 24 * 60 * 60 * 1000,
        ).toISOString();
      }

      const { error: updateCampaignError } = await adminClient
        .from('push_campaigns')
        .update(campaignUpdate)
        .eq('id', campaignId);

      if (updateCampaignError) {
        console.error('Failed to update campaign:', updateCampaignError);
        return errorResponse('Failed to approve campaign', 500);
      }

      // Debit credits
      const { error: txError } = await adminClient
        .from('credit_transactions')
        .insert({
          partnerId: campaign.partnerId,
          type: 'spend',
          amount: -campaign.creditCost,
          balanceAfter: newBalance,
          description: `Push notification approuvee`,
          pushCampaignId: campaignId,
        });

      if (txError) {
        console.error('Failed to create credit transaction:', txError);
      }

      // Update Partner credit balance
      await adminClient
        .from('partners')
        .update({ creditBalance: newBalance })
        .eq('id', campaign.partnerId);

      return jsonResponse({
        success: true,
        status: 'active',
        newBalance,
      });
    } else {
      // --- REJECT ---

      const { error: updateCampaignError } = await adminClient
        .from('push_campaigns')
        .update({
          status: 'rejected',
          rejectionReason,
        })
        .eq('id', campaignId);

      if (updateCampaignError) {
        console.error('Failed to reject campaign:', updateCampaignError);
        return errorResponse('Failed to reject campaign', 500);
      }

      // No refund needed for push_notification — credits were not debited at submission.
      // Credits are only debited on approval.

      return jsonResponse({
        success: true,
        status: 'rejected',
      });
    }
  } catch (err) {
    if (err instanceof Error && err.message === 'Unauthorized') {
      return errorResponse('Unauthorized', 401);
    }
    console.error('approve-campaign error:', err);
    return errorResponse('Internal server error', 500);
  }
});
