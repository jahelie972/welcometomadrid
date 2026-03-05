/**
 * @fileoverview Utilisateurs List Page — All Registered Users
 *
 * List of all registered public app users (clients).
 * Uses EntityList — entity is the SSOT.
 */

import { Users } from 'lucide-react';

import { Section } from '@donotdev/components';
import type { PageMeta } from '@donotdev/core';
import { PageContainer } from '@donotdev/ui';
import { EntityList } from '@donotdev/ui';

import { userEntity } from 'entities';

export const NAMESPACE = 'users';

export const meta: PageMeta = {
  namespace: NAMESPACE,
  icon: <Users />,
  route: '/utilisateurs',
  // auth: { required: true, role: 'admin' },
};

export default function UtilisateursPage() {
  return (
    <PageContainer>
      <Section title="Utilisateurs">
        <EntityList
          entity={userEntity}
          basePath="/utilisateurs"
          exportable
          pageSize={10}
        />
      </Section>
    </PageContainer>
  );
}
