// supabase/functions/submit-review/index.ts
// Supabase Edge Function — Submit Review
// Deploy: supabase functions deploy submit-review
//
// Creates a Review record. Enforces 1 review per user per partner.
// Recalculates Partner.averageRating and Partner.reviewCount.
// Auth: Yes (user).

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
    const { partnerId, rating, comment, authorName } = body;

    // --- Validation ---
    if (!partnerId || typeof partnerId !== 'string') {
      return errorResponse('partnerId is required');
    }
    if (!authorName || typeof authorName !== 'string') {
      return errorResponse('authorName is required');
    }
    if (typeof rating !== 'number' || rating < 1 || rating > 5) {
      return errorResponse('rating must be a number between 1 and 5');
    }
    if (!comment || typeof comment !== 'string') {
      return errorResponse('comment is required');
    }
    if (comment.length > 500) {
      return errorResponse('comment must be at most 500 characters');
    }

    // Authenticate user
    const userClient = createUserClient(req);
    const user = await getAuthUser(userClient);
    const userId = user.id;

    const adminClient = createAdminClient();

    // Verify partner exists
    const { data: partner, error: partnerError } = await adminClient
      .from('partners')
      .select('id')
      .eq('id', partnerId)
      .single();

    if (partnerError || !partner) {
      return errorResponse('Partner not found', 404);
    }

    // Enforce 1 review per user per partner
    const { data: existingReview } = await adminClient
      .from('reviews')
      .select('id')
      .eq('partnerId', partnerId)
      .eq('userId', userId)
      .maybeSingle();

    if (existingReview) {
      return errorResponse(
        'You have already reviewed this partner',
        409,
        'ALREADY_REVIEWED',
      );
    }

    // Create Review record
    const { data: newReview, error: insertError } = await adminClient
      .from('reviews')
      .insert({
        partnerId,
        userId,
        authorName,
        rating,
        comment,
        status: 'visible',
      })
      .select('id')
      .single();

    if (insertError) {
      console.error('Failed to create review:', insertError);
      return errorResponse('Failed to submit review', 500);
    }

    // Recalculate Partner.averageRating and Partner.reviewCount
    const { data: reviews, error: reviewsError } = await adminClient
      .from('reviews')
      .select('rating')
      .eq('partnerId', partnerId)
      .eq('status', 'visible');

    if (!reviewsError && reviews && reviews.length > 0) {
      const totalRating = reviews.reduce((sum, r) => sum + r.rating, 0);
      const averageRating = Math.round((totalRating / reviews.length) * 10) / 10;
      const reviewCount = reviews.length;

      await adminClient
        .from('partners')
        .update({ averageRating, reviewCount })
        .eq('id', partnerId);
    }

    return jsonResponse({
      success: true,
      reviewId: newReview.id,
    });
  } catch (err) {
    if (err instanceof Error && err.message === 'Unauthorized') {
      return errorResponse('Unauthorized', 401);
    }
    console.error('submit-review error:', err);
    return errorResponse('Internal server error', 500);
  }
});
