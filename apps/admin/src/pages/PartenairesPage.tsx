/**
 * @fileoverview Partenaires List Page — All Partners
 *
 * Full list of all partners across all statuses.
 * Uses EntityList — entity is the SSOT.
 */

import { Building2 } from 'lucide-react';

import { Section, Stack, Text, Button } from '@donotdev/components';
import type { PageMeta } from '@donotdev/core';
import { PageContainer, Link } from '@donotdev/ui';
import { EntityList } from '@donotdev/ui';

import { partnerEntity } from 'entities';

export const NAMESPACE = 'partners';

export const meta: PageMeta = {
  namespace: NAMESPACE,
  icon: <Building2 />,
  route: '/partenaires',
  // auth: { required: true, role: 'admin' },
};

export default function PartenairesPage() {
  return (
    <PageContainer>
      <Section title="Partenaires">
        <Stack direction="row" justify="between" align="center">
          <Link path="/partenaires/validation">
            <Button variant="outline">
              Voir les validations en attente
            </Button>
          </Link>
        </Stack>
      </Section>

      <Section>
        <EntityList
          entity={partnerEntity}
          basePath="/partenaires"
          exportable
          pageSize={10}
        />
      </Section>
    </PageContainer>
  );
}
