/**
 * @fileoverview Checklist Create Page — New Checklist Template Form
 *
 * Route: /checklists/nouveau (hideFromMenu)
 * Create form using EntityFormRenderer — entity is the SSOT.
 */

import { ClipboardList } from 'lucide-react';

import { Section } from '@donotdev/components';
import type { PageMeta } from '@donotdev/core';
import { PageContainer } from '@donotdev/ui';
import { EntityFormRenderer } from '@donotdev/ui';

import { checklistTemplateEntity } from 'entities';

export const NAMESPACE = 'checklist-create';

export const meta: PageMeta = {
  namespace: NAMESPACE,
  icon: <ClipboardList />,
  route: '/checklists/nouveau',
  // auth: { required: true, role: 'admin' },
  hideFromMenu: true,
};

export default function ChecklistsNewPage() {
  return (
    <PageContainer>
      <Section title="Nouvelle checklist">
        <EntityFormRenderer
          entity={checklistTemplateEntity}
          operation="create"
          cancelPath="/checklists"
          successPath="/checklists"
          submitText="Publier"
        />
      </Section>
    </PageContainer>
  );
}
