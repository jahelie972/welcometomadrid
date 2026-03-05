/**
 * @fileoverview Quartier Create Page — New Neighborhood Form
 *
 * Route: /quartiers/nouveau (hideFromMenu)
 * Create form using EntityFormRenderer — entity is the SSOT.
 */

import { MapPin } from 'lucide-react';

import { Section } from '@donotdev/components';
import type { PageMeta } from '@donotdev/core';
import { PageContainer } from '@donotdev/ui';
import { EntityFormRenderer } from '@donotdev/ui';

import { neighborhoodEntity } from 'entities';

export const NAMESPACE = 'neighborhood-create';

export const meta: PageMeta = {
  namespace: NAMESPACE,
  icon: <MapPin />,
  route: '/quartiers/nouveau',
  // auth: { required: true, role: 'admin' },
  hideFromMenu: true,
};

export default function QuartiersNewPage() {
  return (
    <PageContainer>
      <Section title="Nouveau quartier">
        <EntityFormRenderer
          entity={neighborhoodEntity}
          operation="create"
          cancelPath="/quartiers"
          successPath="/quartiers"
          submitText="Publier"
        />
      </Section>
    </PageContainer>
  );
}
