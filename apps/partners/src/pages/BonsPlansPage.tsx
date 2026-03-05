/**
 * @fileoverview BonsPlansPage — Liste des bons plans du partenaire
 *
 * Uses EntityCardList — entity is the SSOT.
 */

import { Tag, Plus } from 'lucide-react';

import { Section, Stack, Text, Button } from '@donotdev/components';
import type { PageMeta } from '@donotdev/core';
import { PageContainer, Link } from '@donotdev/ui';
import { EntityCardList } from '@donotdev/ui';
import { bonPlanEntity } from 'entities';

export const NAMESPACE = 'bons-plans';

export const meta: PageMeta = {
  namespace: NAMESPACE,
  icon: <Tag />,
  route: '/bons-plans',
  // auth: true,
};

export default function BonsPlansPage() {
  return (
    <PageContainer>
      <Section>
        <Stack direction="row" gap="medium" align="center" justify="between">
          <Stack gap="tight">
            <Text level="h2">Mes bons plans</Text>
          </Stack>
          <Link path="/bons-plans/nouveau">
            <Button variant="primary">
              <Plus size={16} />
              Créer un bon plan
            </Button>
          </Link>
        </Stack>
      </Section>

      <Section>
        <EntityCardList
          entity={bonPlanEntity}
          basePath="/bons-plans"
          cols={[1, 1, 2, 2]}
        />
      </Section>
    </PageContainer>
  );
}
