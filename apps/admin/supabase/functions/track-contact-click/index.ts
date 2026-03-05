// supabase/functions/track-contact-click/index.ts
// Supabase Edge Function — Track Contact Click
// Deploy: supabase functions deploy track-contact-click
//
// Creates a ContactClick record when a user clicks WhatsApp/email/phone/website
// on a partner page. Increments Partner.totalClicks.
// Auth: No (guest allowed).

import { handleCors } from '../_shared/cors.ts';
import { createAdminClient } from '../_shared/supabase.ts';
import { jsonResponse, errorResponse } from '../_shared/response.ts';

const VALID_CONTACT_TYPES = ['whatsapp', 'email', 'phone', 'website'] as const;

Deno.serve(async (req: Request) => {
  // Handle CORS preflight
  const corsResponse = handleCors(req);
  if (corsResponse) return corsResponse;

  if (req.method !== 'POST') {
    return errorResponse('Method not allowed', 405);
  }

  try {
    const body = await req.json();
    const { partnerId, contactType, userId } = body;

    // --- Validation ---
    if (!partnerId || typeof partnerId !== 'string') {
      return errorResponse('partnerId is required');
    }
    if (
      !contactType ||
      !VALID_CONTACT_TYPES.includes(contactType as typeof VALID_CONTACT_TYPES[number])
    ) {
      return errorResponse(
        `contactType must be one of: ${VALID_CONTACT_TYPES.join(', ')}`,
      );
    }

    // Use admin client since guests can create contact clicks (no RLS restriction)
    const supabase = createAdminClient();

    // Verify partner exists
    const { data: partner, error: partnerError } = await supabase
      .from('partners')
      .select('id, totalClicks')
      .eq('id', partnerId)
      .single();

    if (partnerError || !partner) {
      return errorResponse('Partner not found', 404);
    }

    // Create ContactClick record
    const { error: insertError } = await supabase
      .from('contact_clicks')
      .insert({
        partnerId,
        contactType,
        userId: userId || null,
      });

    if (insertError) {
      console.error('Failed to create contact click:', insertError);
      return errorResponse('Failed to record contact click', 500);
    }

    // Increment Partner.totalClicks
    const { error: updateError } = await supabase
      .from('partners')
      .update({ totalClicks: (partner.totalClicks || 0) + 1 })
      .eq('id', partnerId);

    if (updateError) {
      console.error('Failed to update partner totalClicks:', updateError);
      // Non-critical — the click was still recorded
    }

    return jsonResponse({ success: true });
  } catch (err) {
    console.error('track-contact-click error:', err);
    return errorResponse('Internal server error', 500);
  }
});
