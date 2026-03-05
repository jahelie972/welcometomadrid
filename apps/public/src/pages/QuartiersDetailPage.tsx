/**
 * @fileoverview Quartier Detail Page — Full neighborhood fiche
 *
 * Uses EntityDisplayRenderer for neighborhood data + EntityCardList for linked partners.
 */

import { MapPin } from 'lucide-react';

import { Section, Separator } from '@donotdev/components';
import type { PageMeta } from '@donotdev/core';
import { PageContainer, useParams } from '@donotdev/ui';
import { EntityDisplayRenderer, EntityCardList } from '@donotdev/ui';
import { neighborhoodEntity, partnerEntity } from 'entities';

export const NAMESPACE = 'quartier-detail';

export const meta: PageMeta = {
  namespace: NAMESPACE,
  icon: <MapPin />,
  route: '/quartiers/:id',
  hideFromMenu: true,
};

export default function QuartiersDetailPage() {
  const { id } = useParams<{ id: string }>();

  return (
    <PageContainer>
      {/* Neighborhood data */}
      <Section>
        <EntityDisplayRenderer
          entity={neighborhoodEntity}
          id={id!}
        />
      </Section>

      <Separator />

      {/* Partners in this neighborhood */}
      <Section title="Partenaires du quartier">
        <EntityCardList
          entity={partnerEntity}
          basePath="/services"
          cols={[1, 2, 3, 3]}
        />
      </Section>
    </PageContainer>
  );
}
