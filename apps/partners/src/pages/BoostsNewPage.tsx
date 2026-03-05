/**
 * @fileoverview BoostsNewPage — Création d'un nouveau boost ou campagne push
 *
 * Create form using EntityFormRenderer — entity is the SSOT.
 */

import { Plus } from 'lucide-react';

import { Section, Stack, Text, Separator } from '@donotdev/components';
import type { PageMeta } from '@donotdev/core';
import { PageContainer, Link } from '@donotdev/ui';
import { EntityFormRenderer } from '@donotdev/ui';
import { pushCampaignEntity } from 'entities';

import { CreditBalance } from '../components/CreditBalance';

export const NAMESPACE = 'create-boost';

export const meta: PageMeta = {
  namespace: NAMESPACE,
  icon: <Plus />,
  route: '/boosts/nouveau',
  // auth: true,
  hideFromMenu: true,
};

export default function BoostsNewPage() {
  return (
    <PageContainer>
      <Section>
        <Stack direction="row" gap="medium" align="center" justify="between">
          <Stack gap="tight">
            <Text level="h2">Nouveau boost</Text>
          </Stack>
          <CreditBalance balance={0} />
        </Stack>
      </Section>

      <Separator />

      <Section>
        <EntityFormRenderer
          entity={pushCampaignEntity}
          operation="create"
          cancelPath="/boosts"
          successPath="/boosts"
          submitText="Soumettre le boost"
        />
      </Section>
    </PageContainer>
  );
}
