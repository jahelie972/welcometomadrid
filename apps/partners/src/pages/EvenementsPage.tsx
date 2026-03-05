/**
 * @fileoverview ÉvénementsPage — Liste des événements du partenaire
 *
 * Uses EntityCardList — entity is the SSOT.
 */

import { Calendar, Plus } from 'lucide-react';

import { Section, Stack, Text, Button } from '@donotdev/components';
import type { PageMeta } from '@donotdev/core';
import { PageContainer, Link } from '@donotdev/ui';
import { EntityCardList } from '@donotdev/ui';
import { eventEntity } from 'entities';

export const NAMESPACE = 'events';

export const meta: PageMeta = {
  namespace: NAMESPACE,
  icon: <Calendar />,
  route: '/événements',
  // auth: true,
};

export default function EvenementsPage() {
  return (
    <PageContainer>
      <Section>
        <Stack direction="row" gap="medium" align="center" justify="between">
          <Stack gap="tight">
            <Text level="h2">Mes événements</Text>
          </Stack>
          <Link path="/événements/nouveau">
            <Button variant="primary">
              <Plus size={16} />
              Créer un événement
            </Button>
          </Link>
        </Stack>
      </Section>

      <Section>
        <EntityCardList
          entity={eventEntity}
          basePath="/événements"
          cols={[1, 1, 2, 2]}
        />
      </Section>
    </PageContainer>
  );
}
