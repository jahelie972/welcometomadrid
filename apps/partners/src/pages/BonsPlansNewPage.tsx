/**
 * @fileoverview BonsPlansNewPage — Création d'un nouveau bon plan
 *
 * Create form using EntityFormRenderer — entity is the SSOT.
 */

import { Plus } from 'lucide-react';

import { Section } from '@donotdev/components';
import type { PageMeta } from '@donotdev/core';
import { PageContainer } from '@donotdev/ui';
import { EntityFormRenderer } from '@donotdev/ui';
import { bonPlanEntity } from 'entities';

export const NAMESPACE = 'create-bon-plan';

export const meta: PageMeta = {
  namespace: NAMESPACE,
  icon: <Plus />,
  route: '/bons-plans/nouveau',
  // auth: true,
  hideFromMenu: true,
};

export default function BonsPlansNewPage() {
  return (
    <PageContainer>
      <Section title="Nouveau bon plan">
        <EntityFormRenderer
          entity={bonPlanEntity}
          operation="create"
          cancelPath="/bons-plans"
          successPath="/bons-plans"
          submitText="Publier le bon plan"
        />
      </Section>
    </PageContainer>
  );
}
