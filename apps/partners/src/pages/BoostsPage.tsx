/**
 * @fileoverview BoostsPage — Liste des boosts et campagnes push
 *
 * Uses EntityCardList — entity is the SSOT.
 */

import { Rocket, Plus } from 'lucide-react';

import { Section, Stack, Text, Button } from '@donotdev/components';
import type { PageMeta } from '@donotdev/core';
import { PageContainer, Link } from '@donotdev/ui';
import { EntityCardList } from '@donotdev/ui';
import { pushCampaignEntity } from 'entities';

import { CreditBalance } from '../components/CreditBalance';

export const NAMESPACE = 'boosts';

export const meta: PageMeta = {
  namespace: NAMESPACE,
  icon: <Rocket />,
  route: '/boosts',
  // auth: true,
};

export default function BoostsPage() {
  return (
    <PageContainer>
      <Section>
        <Stack direction="row" gap="medium" align="center" justify="between">
          <Stack gap="tight">
            <Text level="h2">Mes boosts</Text>
          </Stack>
          <Stack direction="row" gap="tight" align="center">
            <CreditBalance balance={0} />
            <Link path="/boosts/nouveau">
              <Button variant="primary">
                <Plus size={16} />
                Nouveau boost
              </Button>
            </Link>
          </Stack>
        </Stack>
      </Section>

      <Section>
        <EntityCardList
          entity={pushCampaignEntity}
          basePath="/boosts"
          cols={[1, 1, 2, 2]}
        />
      </Section>
    </PageContainer>
  );
}
