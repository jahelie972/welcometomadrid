/**
 * @fileoverview Checklists List Page — Checklist Templates CRUD List
 *
 * CRUD table of all checklist templates.
 * Uses EntityList — entity is the SSOT.
 */

import { ClipboardList } from 'lucide-react';

import { Section, Stack, Text, Button } from '@donotdev/components';
import type { PageMeta } from '@donotdev/core';
import { PageContainer, Link } from '@donotdev/ui';
import { EntityList } from '@donotdev/ui';

import { checklistTemplateEntity } from 'entities';

export const NAMESPACE = 'checklists';

export const meta: PageMeta = {
  namespace: NAMESPACE,
  icon: <ClipboardList />,
  route: '/checklists',
  // auth: { required: true, role: 'admin' },
};

export default function ChecklistsPage() {
  return (
    <PageContainer>
      <Section title="Checklists">
        <Stack direction="row" justify="between" align="center">
          <Link path="/checklists/nouveau">
            <Button variant="default">+ Nouveau template</Button>
          </Link>
        </Stack>
      </Section>

      <Section>
        <EntityList
          entity={checklistTemplateEntity}
          basePath="/checklists"
          exportable
          pageSize={10}
        />
      </Section>
    </PageContainer>
  );
}
