/**
 * @fileoverview Evenement Create Page — New Admin Community Event
 *
 * Route: /evenements/nouveau (hideFromMenu)
 * Create form using EntityFormRenderer — entity is the SSOT.
 */

import { Calendar } from 'lucide-react';

import { Section } from '@donotdev/components';
import type { PageMeta } from '@donotdev/core';
import { PageContainer } from '@donotdev/ui';
import { EntityFormRenderer } from '@donotdev/ui';

import { eventEntity } from 'entities';

export const NAMESPACE = 'event-create';

export const meta: PageMeta = {
  namespace: NAMESPACE,
  icon: <Calendar />,
  route: '/evenements/nouveau',
  // auth: { required: true, role: 'admin' },
  hideFromMenu: true,
};

export default function EvenementsNewPage() {
  return (
    <PageContainer>
      <Section title="Nouvel événement">
        <EntityFormRenderer
          entity={eventEntity}
          operation="create"
          cancelPath="/evenements"
          successPath="/evenements"
          submitText="Publier l'événement"
        />
      </Section>
    </PageContainer>
  );
}
