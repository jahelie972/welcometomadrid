/**
 * @fileoverview Quartiers List Page — Neighborhoods CRUD List
 *
 * CRUD table of all neighborhoods (25 quartiers of Madrid).
 * Uses EntityList — entity is the SSOT.
 */

import { MapPin } from 'lucide-react';

import { Section, Stack, Text, Button } from '@donotdev/components';
import type { PageMeta } from '@donotdev/core';
import { PageContainer, Link } from '@donotdev/ui';
import { EntityList } from '@donotdev/ui';

import { neighborhoodEntity } from 'entities';

export const NAMESPACE = 'neighborhoods';

export const meta: PageMeta = {
  namespace: NAMESPACE,
  icon: <MapPin />,
  route: '/quartiers',
  // auth: { required: true, role: 'admin' },
};

export default function QuartiersPage() {
  return (
    <PageContainer>
      <Section title="Quartiers">
        <Stack direction="row" justify="between" align="center">
          <Link path="/quartiers/nouveau">
            <Button variant="default">+ Nouveau quartier</Button>
          </Link>
        </Stack>
      </Section>

      <Section>
        <EntityList
          entity={neighborhoodEntity}
          basePath="/quartiers"
          exportable
          pageSize={15}
        />
      </Section>
    </PageContainer>
  );
}
