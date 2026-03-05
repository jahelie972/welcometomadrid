/**
 * @fileoverview BonsPlansEditPage — Édition d'un bon plan existant
 *
 * Edit form using EntityFormRenderer — entity is the SSOT.
 */

import { Edit } from 'lucide-react';

import { Section, Text } from '@donotdev/components';
import type { PageMeta } from '@donotdev/core';
import { useCrud } from '@donotdev/crud';
import { PageContainer, useParams } from '@donotdev/ui';
import { EntityFormRenderer } from '@donotdev/ui';
import { bonPlanEntity } from 'entities';

export const NAMESPACE = 'edit-bon-plan';

export const meta: PageMeta = {
  namespace: NAMESPACE,
  icon: <Edit />,
  route: '/bons-plans/:id',
  // auth: true,
  hideFromMenu: true,
};

export default function BonsPlansEditPage() {
  const { id } = useParams<{ id: string }>();
  const { data, loading } = useCrud(bonPlanEntity, id);

  if (loading) {
    return (
      <PageContainer>
        <Section title="Modifier le bon plan">
          <Text variant="muted">Chargement...</Text>
        </Section>
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      <Section title="Modifier le bon plan">
        <EntityFormRenderer
          entity={bonPlanEntity}
          operation="update"
          defaultValues={data}
          cancelPath="/bons-plans"
          successPath="/bons-plans"
          submitText="Enregistrer les modifications"
        />
      </Section>
    </PageContainer>
  );
}
