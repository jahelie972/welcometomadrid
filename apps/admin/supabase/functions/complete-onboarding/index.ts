// supabase/functions/complete-onboarding/index.ts
// Supabase Edge Function — Complete Onboarding
// Deploy: supabase functions deploy complete-onboarding
//
// Updates User profile fields. Creates UserChecklist instances from selected
// ChecklistTemplate IDs. Sets User.onboardingCompleted = true.
// Auth: Yes (user).

import { handleCors } from '../_shared/cors.ts';
import { createUserClient, createAdminClient, getAuthUser } from '../_shared/supabase.ts';
import { jsonResponse, errorResponse } from '../_shared/response.ts';

interface OnboardingProfile {
  displayName?: string;
  situation?: string;
  arrivalDate?: string;
  budgetMin?: number;
  budgetMax?: number;
  workArea?: string;
  hasChildren?: boolean;
  childrenAges?: number[];
  hasPets?: boolean;
  professionalStatus?: string;
}

Deno.serve(async (req: Request) => {
  const corsResponse = handleCors(req);
  if (corsResponse) return corsResponse;

  if (req.method !== 'POST') {
    return errorResponse('Method not allowed', 405);
  }

  try {
    const body = await req.json();
    const { profile, selectedTemplateIds } = body as {
      profile: OnboardingProfile;
      selectedTemplateIds: string[];
    };

    // --- Validation ---
    if (!profile || typeof profile !== 'object') {
      return errorResponse('profile object is required');
    }
    if (
      !selectedTemplateIds ||
      !Array.isArray(selectedTemplateIds)
    ) {
      return errorResponse('selectedTemplateIds array is required');
    }

    // Authenticate user
    const userClient = createUserClient(req);
    const user = await getAuthUser(userClient);
    const userId = user.id;

    const adminClient = createAdminClient();

    // Check user is not already onboarded
    const { data: existingUser, error: userError } = await adminClient
      .from('users')
      .select('id, onboardingCompleted')
      .eq('id', userId)
      .single();

    if (userError || !existingUser) {
      return errorResponse('User profile not found', 404);
    }

    if (existingUser.onboardingCompleted) {
      return errorResponse('Onboarding already completed', 409, 'ALREADY_ONBOARDED');
    }

    // Build profile update — only include allowed fields
    const allowedFields: (keyof OnboardingProfile)[] = [
      'displayName',
      'situation',
      'arrivalDate',
      'budgetMin',
      'budgetMax',
      'workArea',
      'hasChildren',
      'childrenAges',
      'hasPets',
      'professionalStatus',
    ];

    const profileUpdate: Record<string, unknown> = {};
    for (const field of allowedFields) {
      if (profile[field] !== undefined) {
        profileUpdate[field] = profile[field];
      }
    }

    // Set onboarding as completed
    profileUpdate.onboardingCompleted = true;
    profileUpdate.status = 'onboarded';

    // Update user profile
    const { error: updateError } = await adminClient
      .from('users')
      .update(profileUpdate)
      .eq('id', userId);

    if (updateError) {
      console.error('Failed to update user profile:', updateError);
      return errorResponse('Failed to update profile', 500);
    }

    // Fetch selected checklist templates
    const createdChecklistIds: string[] = [];

    if (selectedTemplateIds.length > 0) {
      const { data: templates, error: templatesError } = await adminClient
        .from('checklist_templates')
        .select('id, title, steps, category')
        .in('id', selectedTemplateIds)
        .eq('status', 'published');

      if (templatesError) {
        console.error('Failed to fetch templates:', templatesError);
        return errorResponse('Failed to fetch checklist templates', 500);
      }

      if (templates && templates.length > 0) {
        // Create UserChecklist instances from templates
        const checklistInserts = templates.map((template) => {
          // Initialize steps with completed: false
          const steps = (template.steps || []).map(
            (step: { order: number; title: string; description?: string; links?: string[] }) => ({
              ...step,
              completed: false,
              completedAt: null,
            }),
          );

          return {
            userId,
            templateId: template.id,
            title: template.title,
            steps,
            progress: 0,
            isCustom: false,
            status: 'in_progress',
          };
        });

        const { data: createdChecklists, error: insertError } = await adminClient
          .from('user_checklists')
          .insert(checklistInserts)
          .select('id');

        if (insertError) {
          console.error('Failed to create user checklists:', insertError);
          return errorResponse('Failed to create checklists', 500);
        }

        if (createdChecklists) {
          createdChecklistIds.push(...createdChecklists.map((c) => c.id));
        }
      }
    }

    return jsonResponse({
      success: true,
      checklistIds: createdChecklistIds,
    });
  } catch (err) {
    if (err instanceof Error && err.message === 'Unauthorized') {
      return errorResponse('Unauthorized', 401);
    }
    console.error('complete-onboarding error:', err);
    return errorResponse('Internal server error', 500);
  }
});
