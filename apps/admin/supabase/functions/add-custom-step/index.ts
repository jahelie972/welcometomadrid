// supabase/functions/add-custom-step/index.ts
// Supabase Edge Function — Add Custom Step
// Deploy: supabase functions deploy add-custom-step
//
// Appends a new step to UserChecklist.steps array.
// Recalculates progress.
// Auth: Yes (user).

import { handleCors } from '../_shared/cors.ts';
import { createUserClient, createAdminClient, getAuthUser } from '../_shared/supabase.ts';
import { jsonResponse, errorResponse } from '../_shared/response.ts';

interface ChecklistStep {
  order: number;
  title: string;
  description?: string;
  links?: string[];
  completed: boolean;
  completedAt?: string | null;
}

Deno.serve(async (req: Request) => {
  const corsResponse = handleCors(req);
  if (corsResponse) return corsResponse;

  if (req.method !== 'POST') {
    return errorResponse('Method not allowed', 405);
  }

  try {
    const body = await req.json();
    const { checklistId, title, description, links } = body;

    // --- Validation ---
    if (!checklistId || typeof checklistId !== 'string') {
      return errorResponse('checklistId is required');
    }
    if (!title || typeof title !== 'string') {
      return errorResponse('title is required');
    }

    // Authenticate user
    const userClient = createUserClient(req);
    const user = await getAuthUser(userClient);
    const userId = user.id;

    const adminClient = createAdminClient();

    // Get the checklist and verify ownership
    const { data: checklist, error: checklistError } = await adminClient
      .from('user_checklists')
      .select('id, userId, steps')
      .eq('id', checklistId)
      .single();

    if (checklistError || !checklist) {
      return errorResponse('Checklist not found', 404);
    }

    if (checklist.userId !== userId) {
      return errorResponse('Not authorized to update this checklist', 403);
    }

    // Build new step
    const steps: ChecklistStep[] = checklist.steps || [];
    const maxOrder = steps.length > 0
      ? Math.max(...steps.map((s) => s.order))
      : 0;

    const newStep: ChecklistStep = {
      order: maxOrder + 1,
      title,
      description: description || undefined,
      links: links || undefined,
      completed: false,
      completedAt: null,
    };

    steps.push(newStep);

    // Recalculate progress
    const totalSteps = steps.length;
    const completedSteps = steps.filter((s) => s.completed).length;
    const progress =
      totalSteps > 0 ? Math.round((completedSteps / totalSteps) * 100) : 0;

    // Determine checklist status (adding a step might revert from completed)
    const newStatus = progress === 100 ? 'completed' : 'in_progress';

    // Update checklist
    const { error: updateError } = await adminClient
      .from('user_checklists')
      .update({
        steps,
        progress,
        status: newStatus,
      })
      .eq('id', checklistId);

    if (updateError) {
      console.error('Failed to update checklist:', updateError);
      return errorResponse('Failed to add custom step', 500);
    }

    return jsonResponse({
      success: true,
      step: newStep,
      progress,
      status: newStatus,
    });
  } catch (err) {
    if (err instanceof Error && err.message === 'Unauthorized') {
      return errorResponse('Unauthorized', 401);
    }
    console.error('add-custom-step error:', err);
    return errorResponse('Internal server error', 500);
  }
});
