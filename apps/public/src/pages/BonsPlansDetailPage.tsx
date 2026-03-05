/**
 * @fileoverview Bon Plan Detail Page — Full deal detail
 *
 * Uses EntityDisplayRenderer — entity is the SSOT.
 */

import { Tag } from 'lucide-react';

import { Section } from '@donotdev/components';
import type { PageMeta } from '@donotdev/core';
import { PageContainer, useParams } from '@donotdev/ui';
import { EntityDisplayRenderer } from '@donotdev/ui';
import { bonPlanEntity } from 'entities';

export const NAMESPACE = 'bon-plan-detail';

export const meta: PageMeta = {
  namespace: NAMESPACE,
  icon: <Tag />,
  route: '/bons-plans/:id',
  hideFromMenu: true,
};

export default function BonsPlansDetailPage() {
  const { id } = useParams<{ id: string }>();

  return (
    <PageContainer>
      <Section>
        <EntityDisplayRenderer
          entity={bonPlanEntity}
          id={id!}
        />
      </Section>
    </PageContainer>
  );
}
