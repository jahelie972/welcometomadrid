/**
 * @fileoverview Bons Plans Page — Chronological list of active deals
 *
 * Uses EntityCardList — entity is the SSOT.
 */

import { Tag } from 'lucide-react';

import { Section } from '@donotdev/components';
import type { PageMeta } from '@donotdev/core';
import { PageContainer } from '@donotdev/ui';
import { EntityCardList } from '@donotdev/ui';
import { bonPlanEntity } from 'entities';

export const NAMESPACE = 'bons-plans';

export const meta: PageMeta = {
  namespace: NAMESPACE,
  icon: <Tag />,
  route: '/bons-plans',
};

export default function BonsPlansPage() {
  return (
    <PageContainer>
      <Section title="Bons plans du moment">
        <EntityCardList
          entity={bonPlanEntity}
          basePath="/bons-plans"
          cols={[1, 2, 3, 3]}
        />
      </Section>
    </PageContainer>
  );
}
