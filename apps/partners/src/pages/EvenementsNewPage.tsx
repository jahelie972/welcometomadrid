/**
 * @fileoverview EvenementsNewPage — Création d'un nouvel événement
 *
 * Create form using EntityFormRenderer — entity is the SSOT.
 */

import { Plus } from 'lucide-react';

import { Section } from '@donotdev/components';
import type { PageMeta } from '@donotdev/core';
import { PageContainer } from '@donotdev/ui';
import { EntityFormRenderer } from '@donotdev/ui';
import { eventEntity } from 'entities';

export const NAMESPACE = 'create-event';

export const meta: PageMeta = {
  namespace: NAMESPACE,
  icon: <Plus />,
  route: '/événements/nouveau',
  // auth: true,
  hideFromMenu: true,
};

export default function EvenementsNewPage() {
  return (
    <PageContainer>
      <Section title="Nouvel événement">
        <EntityFormRenderer
          entity={eventEntity}
          operation="create"
          cancelPath="/événements"
          successPath="/événements"
          submitText="Publier l'événement"
        />
      </Section>
    </PageContainer>
  );
}
