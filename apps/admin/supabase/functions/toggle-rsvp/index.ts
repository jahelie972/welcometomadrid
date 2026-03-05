// supabase/functions/toggle-rsvp/index.ts
// Supabase Edge Function — Toggle RSVP
// Deploy: supabase functions deploy toggle-rsvp
//
// Creates or updates an RSVP record. Checks capacity (if maxCapacity set).
// Recalculates Event.rsvpCount. Returns updated RSVP status.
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
    const { eventId } = body;

    if (!eventId || typeof eventId !== 'string') {
      return errorResponse('eventId is required');
    }

    // Authenticate user
    const userClient = createUserClient(req);
    const user = await getAuthUser(userClient);
    const userId = user.id;

    // Use admin client for data operations (bypass RLS for aggregation)
    const adminClient = createAdminClient();

    // Get event details
    const { data: event, error: eventError } = await adminClient
      .from('events')
      .select('id, maxCapacity, rsvpCount, status')
      .eq('id', eventId)
      .single();

    if (eventError || !event) {
      return errorResponse('Event not found', 404);
    }

    if (event.status !== 'upcoming') {
      return errorResponse('Event is not accepting RSVPs', 400);
    }

    // Check for existing RSVP
    const { data: existingRsvp } = await adminClient
      .from('rsvps')
      .select('id, status')
      .eq('eventId', eventId)
      .eq('userId', userId)
      .maybeSingle();

    let newStatus: 'confirmed' | 'cancelled';

    if (existingRsvp) {
      // Toggle existing RSVP
      newStatus = existingRsvp.status === 'confirmed' ? 'cancelled' : 'confirmed';

      // If re-confirming, check capacity
      if (newStatus === 'confirmed' && event.maxCapacity) {
        const currentConfirmed = event.rsvpCount || 0;
        if (currentConfirmed >= event.maxCapacity) {
          return errorResponse('Event is at full capacity', 400, 'EVENT_FULL');
        }
      }

      const { error: updateError } = await adminClient
        .from('rsvps')
        .update({ status: newStatus })
        .eq('id', existingRsvp.id);

      if (updateError) {
        console.error('Failed to update RSVP:', updateError);
        return errorResponse('Failed to update RSVP', 500);
      }
    } else {
      // Create new RSVP — check capacity first
      newStatus = 'confirmed';

      if (event.maxCapacity) {
        const currentConfirmed = event.rsvpCount || 0;
        if (currentConfirmed >= event.maxCapacity) {
          return errorResponse('Event is at full capacity', 400, 'EVENT_FULL');
        }
      }

      const { error: insertError } = await adminClient
        .from('rsvps')
        .insert({
          eventId,
          userId,
          status: 'confirmed',
        });

      if (insertError) {
        console.error('Failed to create RSVP:', insertError);
        return errorResponse('Failed to create RSVP', 500);
      }
    }

    // Recalculate Event.rsvpCount
    const { count, error: countError } = await adminClient
      .from('rsvps')
      .select('id', { count: 'exact', head: true })
      .eq('eventId', eventId)
      .eq('status', 'confirmed');

    if (!countError) {
      await adminClient
        .from('events')
        .update({ rsvpCount: count ?? 0 })
        .eq('id', eventId);
    }

    return jsonResponse({
      success: true,
      status: newStatus,
      rsvpCount: count ?? 0,
    });
  } catch (err) {
    if (err instanceof Error && err.message === 'Unauthorized') {
      return errorResponse('Unauthorized', 401);
    }
    console.error('toggle-rsvp error:', err);
    return errorResponse('Internal server error', 500);
  }
});
