// supabase/functions/update-checklist-step/index.ts
// Supabase Edge Function — Update Checklist Step
// Deploy: supabase functions deploy update-checklist-step
//
// Updates a specific step's completed/completedAt fields.
// Recalculates UserChecklist.progress.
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
    const { checklistId, stepOrder, completed } = body;

    // --- Validation ---
    if (!checklistId || typeof checklistId !== 'string') {
      return errorResponse('checklistId is required');
    }
    if (typeof stepOrder !== 'number') {
      return errorResponse('stepOrder is required and must be a number');
    }
    if (typeof completed !== 'boolean') {
      return errorResponse('completed is required and must be a boolean');
    }

    // Authenticate user
    const userClient = createUserClient(req);
    const user = await getAuthUser(userClient);
    const userId = user.id;

    const adminClient = createAdminClient();

    // Get the checklist and verify ownership
    const { data: checklist, error: checklistError } = await adminClient
      .from('user_checklists')
      .select('id, userId, steps, status')
      .eq('id', checklistId)
      .single();

    if (checklistError || !checklist) {
      return errorResponse('Checklist not found', 404);
    }

    if (checklist.userId !== userId) {
      return errorResponse('Not authorized to update this checklist', 403);
    }

    // Find and update the step
    const steps: ChecklistStep[] = checklist.steps || [];
    const stepIndex = steps.findIndex((s) => s.order === stepOrder);

    if (stepIndex === -1) {
      return errorResponse('Step not found', 404);
    }

    // Update step completed status
    steps[stepIndex] = {
      ...steps[stepIndex],
      completed,
      completedAt: completed ? new Date().toISOString() : null,
    };

    // Recalculate progress
    const totalSteps = steps.length;
    const completedSteps = steps.filter((s) => s.completed).length;
    const progress =
      totalSteps > 0 ? Math.round((completedSteps / totalSteps) * 100) : 0;

    // Determine checklist status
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
      return errorResponse('Failed to update checklist step', 500);
    }

    return jsonResponse({
      success: true,
      progress,
      status: newStatus,
    });
  } catch (err) {
    if (err instanceof Error && err.message === 'Unauthorized') {
      return errorResponse('Unauthorized', 401);
    }
    console.error('update-checklist-step error:', err);
    return errorResponse('Internal server error', 500);
  }
});
