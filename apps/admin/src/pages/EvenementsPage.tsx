/**
 * @fileoverview Événements List Page — All Events
 *
 * All events on the platform (partner + admin community events).
 * Uses EntityList — entity is the SSOT.
 */

import { Calendar } from 'lucide-react';

import { Section, Stack, Text, Button } from '@donotdev/components';
import type { PageMeta } from '@donotdev/core';
import { PageContainer, Link } from '@donotdev/ui';
import { EntityList } from '@donotdev/ui';

import { eventEntity } from 'entities';

export const NAMESPACE = 'events';

export const meta: PageMeta = {
  namespace: NAMESPACE,
  icon: <Calendar />,
  route: '/evenements',
  // auth: { required: true, role: 'admin' },
};

export default function EvenementsPage() {
  return (
    <PageContainer>
      <Section title="Événements">
        <Stack direction="row" justify="between" align="center">
          <Link path="/evenements/nouveau">
            <Button variant="default">+ Nouvel événement</Button>
          </Link>
        </Stack>
      </Section>

      <Section>
        <EntityList
          entity={eventEntity}
          basePath="/evenements"
          exportable
          pageSize={10}
        />
      </Section>
    </PageContainer>
  );
}
