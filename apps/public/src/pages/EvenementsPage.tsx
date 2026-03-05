/**
 * @fileoverview Evenements Page — List of upcoming events
 *
 * Uses EntityCardList — entity is the SSOT.
 */

import { Calendar } from 'lucide-react';

import { Section } from '@donotdev/components';
import type { PageMeta } from '@donotdev/core';
import { PageContainer } from '@donotdev/ui';
import { EntityCardList } from '@donotdev/ui';
import { eventEntity } from 'entities';

export const NAMESPACE = 'evenements';

export const meta: PageMeta = {
  namespace: NAMESPACE,
  icon: <Calendar />,
  route: '/evenements',
};

export default function EvenementsPage() {
  return (
    <PageContainer>
      <Section title="Événements à venir">
        <EntityCardList
          entity={eventEntity}
          basePath="/evenements"
          cols={[1, 2, 3, 3]}
        />
      </Section>
    </PageContainer>
  );
}
