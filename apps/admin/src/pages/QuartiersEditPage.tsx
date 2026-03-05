/**
 * @fileoverview Quartier Edit Page — Edit Neighborhood Form
 *
 * Route: /quartiers/:id (hideFromMenu)
 * Edit form using EntityFormRenderer — entity is the SSOT.
 */

import { MapPin } from 'lucide-react';

import { Section, Text } from '@donotdev/components';
import type { PageMeta } from '@donotdev/core';
import { useCrud } from '@donotdev/crud';
import { PageContainer, useParams } from '@donotdev/ui';
import { EntityFormRenderer } from '@donotdev/ui';

import { neighborhoodEntity } from 'entities';

export const NAMESPACE = 'neighborhood-edit';

export const meta: PageMeta = {
  namespace: NAMESPACE,
  icon: <MapPin />,
  route: '/quartiers/:id',
  // auth: { required: true, role: 'admin' },
  hideFromMenu: true,
};

export default function QuartiersEditPage() {
  const { id } = useParams<{ id: string }>();
  const { data, loading } = useCrud(neighborhoodEntity, id);

  if (loading) {
    return (
      <PageContainer>
        <Section title="Modifier le quartier">
          <Text variant="muted">Chargement...</Text>
        </Section>
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      <Section title={`Modifier — ${(data as any)?.name || 'quartier'}`}>
        <EntityFormRenderer
          entity={neighborhoodEntity}
          operation="update"
          defaultValues={data}
          cancelPath="/quartiers"
          successPath="/quartiers"
          submitText="Enregistrer les modifications"
        />
      </Section>
    </PageContainer>
  );
}
