/**
 * @fileoverview Quartiers Page — Grid of Madrid neighborhoods
 *
 * Uses EntityCardList — entity is the SSOT.
 */

import { MapPin } from 'lucide-react';

import { Section } from '@donotdev/components';
import type { PageMeta } from '@donotdev/core';
import { PageContainer } from '@donotdev/ui';
import { EntityCardList } from '@donotdev/ui';
import { neighborhoodEntity } from 'entities';

export const NAMESPACE = 'quartiers';

export const meta: PageMeta = {
  namespace: NAMESPACE,
  icon: <MapPin />,
  route: '/quartiers',
};

export default function QuartiersPage() {
  return (
    <PageContainer>
      <Section title="Explorez les quartiers">
        <EntityCardList
          entity={neighborhoodEntity}
          basePath="/quartiers"
          cols={[1, 2, 3, 3]}
        />
      </Section>
    </PageContainer>
  );
}
