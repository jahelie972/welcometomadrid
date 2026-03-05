/**
 * @fileoverview Partenaire Detail Page — Full partner fiche
 *
 * Uses EntityDisplayRenderer for partner data + EntityList for reviews + EntityFormRenderer for review form.
 */

import { Building2 } from 'lucide-react';

import { Section, Separator } from '@donotdev/components';
import type { PageMeta } from '@donotdev/core';
import { useAuth } from '@donotdev/auth';
import { PageContainer, useParams } from '@donotdev/ui';
import { EntityDisplayRenderer, EntityList, EntityFormRenderer } from '@donotdev/ui';
import { partnerEntity, reviewEntity } from 'entities';

export const NAMESPACE = 'partenaire-detail';

export const meta: PageMeta = {
  namespace: NAMESPACE,
  icon: <Building2 />,
  route: '/services/partenaire/:id',
  hideFromMenu: true,
};

export default function PartenairesDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth('user');

  return (
    <PageContainer>
      {/* Partner data */}
      <Section>
        <EntityDisplayRenderer
          entity={partnerEntity}
          id={id!}
          viewerRole="public"
        />
      </Section>

      <Separator />

      {/* Reviews */}
      <Section title="Avis clients">
        <EntityList
          entity={reviewEntity}
          basePath="/avis"
          queryOptions={{ where: [{ field: 'partnerId', operator: '==', value: id || '' }] }}
          pageSize={10}
        />
      </Section>

      {/* Review form (only for logged-in users) */}
      {user && (
        <>
          <Separator />
          <Section title="Laisser un avis">
            <EntityFormRenderer
              entity={reviewEntity}
              operation="create"
              defaultValues={{ partnerId: id, userId: user.uid, authorName: user.displayName || '' }}
              submitText="Publier mon avis"
            />
          </Section>
        </>
      )}
    </PageContainer>
  );
}
