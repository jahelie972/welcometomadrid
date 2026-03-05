// supabase/functions/get-recommended-checklists/index.ts
// Supabase Edge Function — Get Recommended Checklists
// Deploy: supabase functions deploy get-recommended-checklists
//
// Receives user profile data, returns filtered ChecklistTemplate list
// matching targetProfiles. Used during onboarding wizard Step 2.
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
    const { situation, professionalStatus, hasChildren, hasPets } = body;

    // Authenticate user
    const userClient = createUserClient(req);
    await getAuthUser(userClient);

    const adminClient = createAdminClient();

    // Build profile tags for matching against targetProfiles
    const profileTags: string[] = [];

    if (situation) {
      profileTags.push(situation); // 'solo', 'couple', 'famille'
    }
    if (professionalStatus) {
      profileTags.push(professionalStatus); // 'salarie', 'freelance', 'etudiant', 'retraite', 'digital_nomad'
    }

    // Fetch all published checklist templates
    const { data: templates, error: templatesError } = await adminClient
      .from('checklist_templates')
      .select('id, title, description, category, targetProfiles, steps, sortOrder')
      .eq('status', 'published')
      .order('sortOrder', { ascending: true });

    if (templatesError) {
      console.error('Failed to fetch templates:', templatesError);
      return errorResponse('Failed to fetch checklist templates', 500);
    }

    if (!templates || templates.length === 0) {
      return jsonResponse({ templates: [] });
    }

    // Filter templates: include if any of the user's profile tags match
    // any of the template's targetProfiles. If the user has no profile tags,
    // return all templates (generous default for onboarding).
    let filtered = templates;

    if (profileTags.length > 0) {
      filtered = templates.filter((template) => {
        const targets: string[] = template.targetProfiles || [];
        // Include the template if there is overlap between user profile tags
        // and the template's target profiles
        return targets.some((target: string) => profileTags.includes(target));
      });

      // If filtering removed everything, fall back to all templates
      // (better to recommend too many than nothing)
      if (filtered.length === 0) {
        filtered = templates;
      }
    }

    return jsonResponse({
      templates: filtered.map((t) => ({
        id: t.id,
        title: t.title,
        description: t.description,
        category: t.category,
        stepCount: (t.steps || []).length,
      })),
    });
  } catch (err) {
    if (err instanceof Error && err.message === 'Unauthorized') {
      return errorResponse('Unauthorized', 401);
    }
    console.error('get-recommended-checklists error:', err);
    return errorResponse('Internal server error', 500);
  }
});
