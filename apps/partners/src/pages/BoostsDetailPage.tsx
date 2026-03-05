/**
 * @fileoverview BoostsDetailPage — Détail d'un boost ou campagne push
 *
 * Uses EntityDisplayRenderer — entity is the SSOT.
 */

import { BarChart3, Rocket } from 'lucide-react';

import { Section, Stack, Text, Button } from '@donotdev/components';
import type { PageMeta } from '@donotdev/core';
import { PageContainer, Link, useParams } from '@donotdev/ui';
import { EntityDisplayRenderer } from '@donotdev/ui';
import { pushCampaignEntity } from 'entities';

export const NAMESPACE = 'boost-detail';

export const meta: PageMeta = {
  namespace: NAMESPACE,
  icon: <BarChart3 />,
  route: '/boosts/:id',
  // auth: true,
  hideFromMenu: true,
};

export default function BoostsDetailPage() {
  const { id } = useParams<{ id: string }>();

  return (
    <PageContainer>
      <Section>
        <EntityDisplayRenderer
          entity={pushCampaignEntity}
          id={id!}
        />
      </Section>

      <Section>
        <Stack direction="row" gap="medium" justify="end">
          <Link path="/boosts/nouveau">
            <Button variant="primary">
              <Rocket size={14} />
              Créer un nouveau boost
            </Button>
          </Link>
        </Stack>
      </Section>
    </PageContainer>
  );
}
