// supabase/functions/respond-to-review/index.ts
// Supabase Edge Function — Respond to Review
// Deploy: supabase functions deploy respond-to-review
//
// Partner responds to a review. Sets partnerResponse and partnerResponseAt.
// Auth: Yes (partner owner).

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
    const { reviewId, partnerId, response } = body;

    // --- Validation ---
    if (!reviewId || typeof reviewId !== 'string') {
      return errorResponse('reviewId is required');
    }
    if (!partnerId || typeof partnerId !== 'string') {
      return errorResponse('partnerId is required');
    }
    if (!response || typeof response !== 'string') {
      return errorResponse('response is required');
    }
    if (response.length > 500) {
      return errorResponse('response must be at most 500 characters');
    }

    // Authenticate user
    const userClient = createUserClient(req);
    const user = await getAuthUser(userClient);
    const userId = user.id;

    const adminClient = createAdminClient();

    // Verify partner ownership
    const { data: partner, error: partnerError } = await adminClient
      .from('partners')
      .select('id, userId')
      .eq('id', partnerId)
      .single();

    if (partnerError || !partner) {
      return errorResponse('Partner not found', 404);
    }

    if (partner.userId !== userId) {
      return errorResponse(
        'Not authorized to respond for this partner',
        403,
        'NOT_OWNER',
      );
    }

    // Get the review and verify it belongs to this partner
    const { data: review, error: reviewError } = await adminClient
      .from('reviews')
      .select('id, partnerId, partnerResponse')
      .eq('id', reviewId)
      .single();

    if (reviewError || !review) {
      return errorResponse('Review not found', 404, 'REVIEW_NOT_FOUND');
    }

    if (review.partnerId !== partnerId) {
      return errorResponse(
        'This review does not belong to your partner page',
        403,
        'NOT_OWNER',
      );
    }

    // Check for existing response
    if (review.partnerResponse) {
      return errorResponse(
        'A response has already been submitted for this review',
        409,
        'ALREADY_RESPONDED',
      );
    }

    // Update review with partner response
    const { error: updateError } = await adminClient
      .from('reviews')
      .update({
        partnerResponse: response,
        partnerResponseAt: new Date().toISOString(),
      })
      .eq('id', reviewId);

    if (updateError) {
      console.error('Failed to update review:', updateError);
      return errorResponse('Failed to submit response', 500);
    }

    return jsonResponse({ success: true });
  } catch (err) {
    if (err instanceof Error && err.message === 'Unauthorized') {
      return errorResponse('Unauthorized', 401);
    }
    console.error('respond-to-review error:', err);
    return errorResponse('Internal server error', 500);
  }
});
