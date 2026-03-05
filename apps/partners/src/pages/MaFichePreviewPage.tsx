/**
 * @fileoverview MaFichePreviewPage — Aperçu de la fiche partenaire
 *
 * Uses EntityDisplayRenderer — entity is the SSOT.
 * Read-only view showing how clients see the partner profile.
 */

import { Eye } from 'lucide-react';

import { Section, Card, Stack, Text, Separator } from '@donotdev/components';
import type { PageMeta } from '@donotdev/core';
import { PageContainer } from '@donotdev/ui';
import { EntityDisplayRenderer, EntityList } from '@donotdev/ui';
import { partnerEntity, reviewEntity } from 'entities';

export const NAMESPACE = 'profile-preview';

export const meta: PageMeta = {
  namespace: NAMESPACE,
  icon: <Eye />,
  route: '/ma-fiche/preview',
  // auth: true,
  hideFromMenu: true,
};

export default function MaFichePreviewPage() {
  // TODO: Replace with useAuth('user')?.id when auth is wired up
  const partnerId = 'current-partner-id';

  return (
    <PageContainer>
      {/* Preview banner */}
      <Card variant="warning">
        <Stack direction="row" gap="tight" align="center">
          <Eye size={18} />
          <Text weight="semibold">
            Mode aperçu — Voici comment les clients voient votre fiche
          </Text>
        </Stack>
      </Card>

      {/* Partner data */}
      <Section>
        <EntityDisplayRenderer
          entity={partnerEntity}
          id={partnerId}
          viewerRole="public"
        />
      </Section>

      <Separator />

      {/* Reviews */}
      <Section title="Avis clients">
        <EntityList
          entity={reviewEntity}
          basePath="/avis"
          queryOptions={{ where: [{ field: 'partnerId', operator: '==', value: partnerId }] }}
          pageSize={5}
        />
      </Section>
    </PageContainer>
  );
}
