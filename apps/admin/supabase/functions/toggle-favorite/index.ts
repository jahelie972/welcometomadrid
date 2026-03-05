// supabase/functions/toggle-favorite/index.ts
// Supabase Edge Function — Toggle Favorite
// Deploy: supabase functions deploy toggle-favorite
//
// Creates or deletes a UserFavorite record.
// Auth: Yes (user).

import { handleCors } from '../_shared/cors.ts';
import { createUserClient, createAdminClient, getAuthUser } from '../_shared/supabase.ts';
import { jsonResponse, errorResponse } from '../_shared/response.ts';

const VALID_TARGET_TYPES = ['partner', 'bon_plan'] as const;

Deno.serve(async (req: Request) => {
  const corsResponse = handleCors(req);
  if (corsResponse) return corsResponse;

  if (req.method !== 'POST') {
    return errorResponse('Method not allowed', 405);
  }

  try {
    const body = await req.json();
    const { targetType, targetId } = body;

    // --- Validation ---
    if (
      !targetType ||
      !VALID_TARGET_TYPES.includes(targetType as typeof VALID_TARGET_TYPES[number])
    ) {
      return errorResponse(
        `targetType must be one of: ${VALID_TARGET_TYPES.join(', ')}`,
      );
    }
    if (!targetId || typeof targetId !== 'string') {
      return errorResponse('targetId is required');
    }

    // Authenticate user
    const userClient = createUserClient(req);
    const user = await getAuthUser(userClient);
    const userId = user.id;

    const adminClient = createAdminClient();

    // Check for existing favorite
    const { data: existingFavorite } = await adminClient
      .from('user_favorites')
      .select('id')
      .eq('userId', userId)
      .eq('targetType', targetType)
      .eq('targetId', targetId)
      .maybeSingle();

    if (existingFavorite) {
      // Delete the favorite (un-favorite)
      const { error: deleteError } = await adminClient
        .from('user_favorites')
        .delete()
        .eq('id', existingFavorite.id);

      if (deleteError) {
        console.error('Failed to delete favorite:', deleteError);
        return errorResponse('Failed to remove favorite', 500);
      }

      return jsonResponse({
        success: true,
        favorited: false,
      });
    } else {
      // Create the favorite
      const { error: insertError } = await adminClient
        .from('user_favorites')
        .insert({
          userId,
          targetType,
          targetId,
        });

      if (insertError) {
        console.error('Failed to create favorite:', insertError);
        return errorResponse('Failed to add favorite', 500);
      }

      return jsonResponse({
        success: true,
        favorited: true,
      });
    }
  } catch (err) {
    if (err instanceof Error && err.message === 'Unauthorized') {
      return errorResponse('Unauthorized', 401);
    }
    console.error('toggle-favorite error:', err);
    return errorResponse('Internal server error', 500);
  }
});
