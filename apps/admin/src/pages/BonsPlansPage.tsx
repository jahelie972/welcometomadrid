/**
 * @fileoverview Bons Plans List Page — All Deals
 *
 * All bons plans across the platform, both partner-created and admin editorial.
 * Uses EntityList — entity is the SSOT.
 */

import { Tag } from 'lucide-react';

import { Section, Stack, Text, Button } from '@donotdev/components';
import type { PageMeta } from '@donotdev/core';
import { PageContainer, Link } from '@donotdev/ui';
import { EntityList } from '@donotdev/ui';

import { bonPlanEntity } from 'entities';

export const NAMESPACE = 'bons-plans';

export const meta: PageMeta = {
  namespace: NAMESPACE,
  icon: <Tag />,
  route: '/bons-plans',
  // auth: { required: true, role: 'admin' },
};

export default function BonsPlansPage() {
  return (
    <PageContainer>
      <Section title="Bons Plans">
        <Stack direction="row" justify="between" align="center">
          <Link path="/bons-plans/nouveau">
            <Button variant="default">+ Nouveau bon plan</Button>
          </Link>
        </Stack>
      </Section>

      <Section>
        <EntityList
          entity={bonPlanEntity}
          basePath="/bons-plans"
          exportable
          pageSize={10}
        />
      </Section>
    </PageContainer>
  );
}
