/**
 * @fileoverview Bon Plan Create Page — New Admin Editorial Deal
 *
 * Route: /bons-plans/nouveau (hideFromMenu)
 * Create form using EntityFormRenderer — entity is the SSOT.
 */

import { Tag } from 'lucide-react';

import { Section } from '@donotdev/components';
import type { PageMeta } from '@donotdev/core';
import { PageContainer } from '@donotdev/ui';
import { EntityFormRenderer } from '@donotdev/ui';

import { bonPlanEntity } from 'entities';

export const NAMESPACE = 'bon-plan-create';

export const meta: PageMeta = {
  namespace: NAMESPACE,
  icon: <Tag />,
  route: '/bons-plans/nouveau',
  // auth: { required: true, role: 'admin' },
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
