/**
 * @fileoverview Avis List Page — All Reviews
 *
 * Complete list of all reviews on the platform.
 * Uses EntityList — entity is the SSOT.
 */

import { MessageSquare } from 'lucide-react';

import { Section, Stack, Text, Button } from '@donotdev/components';
import type { PageMeta } from '@donotdev/core';
import { PageContainer, Link } from '@donotdev/ui';
import { EntityList } from '@donotdev/ui';

import { reviewEntity } from 'entities';

export const NAMESPACE = 'reviews';

export const meta: PageMeta = {
  namespace: NAMESPACE,
  icon: <MessageSquare />,
  route: '/avis',
  // auth: { required: true, role: 'admin' },
};

export default function AvisPage() {
  return (
    <PageContainer>
      <Section title="Avis">
        <Stack direction="row" justify="between" align="center">
          <Link path="/avis/moderation">
            <Button variant="outline">
              Modération des avis signalés
            </Button>
          </Link>
        </Stack>
      </Section>

      <Section>
        <EntityList
          entity={reviewEntity}
          basePath="/avis"
          exportable
          pageSize={10}
        />
      </Section>
    </PageContainer>
  );
}
