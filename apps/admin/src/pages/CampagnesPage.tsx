/**
 * @fileoverview Campagnes List Page — All Push Campaigns
 *
 * All push campaigns and boosts on the platform.
 * Uses EntityList — entity is the SSOT.
 */

import { Megaphone } from 'lucide-react';

import { Section, Stack, Text, Button } from '@donotdev/components';
import type { PageMeta } from '@donotdev/core';
import { PageContainer, Link } from '@donotdev/ui';
import { EntityList } from '@donotdev/ui';

import { pushCampaignEntity } from 'entities';

export const NAMESPACE = 'campaigns';

export const meta: PageMeta = {
  namespace: NAMESPACE,
  icon: <Megaphone />,
  route: '/campagnes',
  // auth: { required: true, role: 'admin' },
};

export default function CampagnesPage() {
  return (
    <PageContainer>
      <Section title="Campagnes">
        <Stack direction="row" justify="between" align="center">
          <Text variant="muted">
            Toutes les campagnes push et boosts de la plateforme
          </Text>
          <Link path="/campagnes/validation">
            <Button variant="outline">
              Campagnes en attente d'approbation
            </Button>
          </Link>
        </Stack>
      </Section>

      <Section>
        <EntityList
          entity={pushCampaignEntity}
          basePath="/campagnes"
          exportable
          pageSize={10}
        />
      </Section>
    </PageContainer>
  );
}
