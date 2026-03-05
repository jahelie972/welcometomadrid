/**
 * @fileoverview Checklist Edit Page — Edit Checklist Template Form
 *
 * Route: /checklists/:id (hideFromMenu)
 * Edit form using EntityFormRenderer — entity is the SSOT.
 */

import { ClipboardList } from 'lucide-react';

import { Section, Text } from '@donotdev/components';
import type { PageMeta } from '@donotdev/core';
import { useCrud } from '@donotdev/crud';
import { PageContainer, useParams } from '@donotdev/ui';
import { EntityFormRenderer } from '@donotdev/ui';

import { checklistTemplateEntity } from 'entities';

export const NAMESPACE = 'checklist-edit';

export const meta: PageMeta = {
  namespace: NAMESPACE,
  icon: <ClipboardList />,
  route: '/checklists/:id',
  // auth: { required: true, role: 'admin' },
  hideFromMenu: true,
};

export default function ChecklistsEditPage() {
  const { id } = useParams<{ id: string }>();
  const { data, loading } = useCrud(checklistTemplateEntity, id);

  if (loading) {
    return (
      <PageContainer>
        <Section title="Modifier le template de checklist">
          <Text variant="muted">Chargement...</Text>
        </Section>
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      <Section title={`Modifier — ${(data as any)?.title || 'checklist'}`}>
        <EntityFormRenderer
          entity={checklistTemplateEntity}
          operation="update"
          defaultValues={data}
          cancelPath="/checklists"
          successPath="/checklists"
          submitText="Enregistrer les modifications"
        />
      </Section>
    </PageContainer>
  );
}
