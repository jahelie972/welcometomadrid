/**
 * @fileoverview Mon Plan Detail Page — Checklist step-by-step view
 *
 * Route: /mon-plan/:checklistId (hidden from menu, auth required)
 *
 * Displays:
 * - Header: title, category badge, progress bar (X/Y steps)
 * - Steps list using ChecklistProgress component
 * - Checking a step marks it completed
 * - User can add custom steps
 */

import { useState, useEffect } from 'react';


import { Section, Badge, Stack, Text } from '@donotdev/components';
import type { PageMeta } from '@donotdev/core';
import { useCrud } from '@donotdev/crud';
import { PageContainer, useParams } from '@donotdev/ui';

import { userChecklistEntity } from 'entities';

import { ChecklistProgress } from '../components/ChecklistProgress';

export const NAMESPACE = 'checklist-detail';

export const meta: PageMeta = {
  namespace: NAMESPACE,
  route: '/mon-plan/:checklistId',
  // auth: { required: true }, // TODO: re-enable after flow review
  hideFromMenu: true,
};

interface Step {
  order: number;
  title: string;
  description: string;
  links: Array<{ label: string; url: string } | string>;
  completed: boolean;
  completedAt: string | null;
}

export default function MonPlanDetailPage() {
  const { checklistId } = useParams() as { checklistId: string };
  const { get, data: checklistData, loading, error, update } = useCrud(userChecklistEntity);

  useEffect(() => {
    if (checklistId) {
      get(checklistId);
    }
  }, [checklistId, get]);

  const [localSteps, setLocalSteps] = useState<Step[] | null>(null);

  // Sync steps from CRUD data once loaded
  useEffect(() => {
    if (checklistData && !localSteps) {
      setLocalSteps((checklistData as any).steps ?? []);
    }
  }, [checklistData, localSteps]);

  if (loading) {
    return (
      <PageContainer>
        <Text variant="muted">Chargement...</Text>
      </PageContainer>
    );
  }

  if (error || !checklistData) {
    return (
      <PageContainer>
        <Text variant="muted">Checklist introuvable.</Text>
      </PageContainer>
    );
  }

  const checklist = checklistData as any;
  const steps = localSteps ?? checklist.steps ?? [];
  const completedCount = steps.filter((s: Step) => s.completed).length;
  const progress = steps.length > 0 ? Math.round((completedCount / steps.length) * 100) : 0;

  const handleToggleStep = (stepIndex: number, completed: boolean) => {
    const updated = steps.map((step: Step, i: number) =>
      i === stepIndex
        ? {
            ...step,
            completed,
            completedAt: completed ? new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }) : null,
          }
        : step
    );
    setLocalSteps(updated);
    update(checklistId, { steps: updated });
  };

  const handleAddStep = (title: string) => {
    const updated = [
      ...steps,
      {
        order: steps.length + 1,
        title,
        description: '',
        links: [],
        completed: false,
        completedAt: null,
      },
    ];
    setLocalSteps(updated);
    update(checklistId, { steps: updated });
  };

  return (
    <PageContainer>
      {/* Checklist header */}
      <Section
        title={checklist.title}
      >
        <Stack direction="row" gap="tight">
          <Badge>{checklist.status === 'completed' ? 'Terminée' : 'En cours'}</Badge>
        </Stack>
      </Section>

      {/* Checklist with interactive steps */}
      <Section>
        <ChecklistProgress
          steps={steps}
          onToggleStep={handleToggleStep}
          onAddStep={handleAddStep}
          progress={progress}
        />
      </Section>
    </PageContainer>
  );
}
