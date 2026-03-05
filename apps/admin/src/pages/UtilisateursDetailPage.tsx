/**
 * @fileoverview Utilisateur Detail Page — User Profile + Activity
 *
 * Route: /utilisateurs/:id (hideFromMenu)
 * Uses EntityDisplayRenderer for user data + EntityList for related collections.
 */

import { User } from 'lucide-react';

import { Section, Text, Tabs } from '@donotdev/components';
import type { PageMeta } from '@donotdev/core';
import { PageContainer, useParams } from '@donotdev/ui';
import { EntityDisplayRenderer, EntityList } from '@donotdev/ui';

import { userEntity, userChecklistEntity, reviewEntity, userFavoriteEntity } from 'entities';

export const NAMESPACE = 'user-detail';

export const meta: PageMeta = {
  namespace: NAMESPACE,
  icon: <User />,
  route: '/utilisateurs/:id',
  // auth: { required: true, role: 'admin' },
  hideFromMenu: true,
};

export default function UtilisateursDetailPage() {
  const { id } = useParams<{ id: string }>();

  if (!id) {
    return (
      <PageContainer>
        <Section>
          <Text variant="muted">Utilisateur non trouvé.</Text>
        </Section>
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      {/* TABS */}
      <Section>
        <Tabs
          items={[
            {
              value: 'profile',
              label: 'Profil',
              content: (
                <EntityDisplayRenderer
                  entity={userEntity}
                  id={id}
                />
              ),
            },
            {
              value: 'checklists',
              label: 'Checklists',
              content: (
                <EntityList
                  entity={userChecklistEntity}
                  basePath="/checklists"
                  queryOptions={{ where: [{ field: 'userId', operator: '==', value: id }] }}
                  pageSize={10}
                />
              ),
            },
            {
              value: 'reviews',
              label: 'Avis postés',
              content: (
                <EntityList
                  entity={reviewEntity}
                  basePath="/avis"
                  queryOptions={{ where: [{ field: 'userId', operator: '==', value: id }] }}
                  pageSize={10}
                />
              ),
            },
            {
              value: 'favorites',
              label: 'Favoris',
              content: (
                <EntityList
                  entity={userFavoriteEntity}
                  basePath="/favoris"
                  queryOptions={{ where: [{ field: 'userId', operator: '==', value: id }] }}
                  pageSize={10}
                />
              ),
            },
          ]}
        />
      </Section>
    </PageContainer>
  );
}
