/**
 * @fileoverview MaFichePage — Édition de la fiche partenaire
 *
 * Edit form using EntityFormRenderer — entity is the SSOT.
 * viewerRole="partner" ensures only partner-editable fields are shown.
 */

import { Building2, Eye } from 'lucide-react';

import { Section, Stack, Text, Button } from '@donotdev/components';
import type { PageMeta } from '@donotdev/core';
import { useCrud } from '@donotdev/crud';
import { PageContainer, Link } from '@donotdev/ui';
import { EntityFormRenderer } from '@donotdev/ui';
import { partnerEntity } from 'entities';

import { PartnerStatusBanner, type PartnerValidationStatus } from '../components/PartnerStatusBanner';

export const NAMESPACE = 'my-profile';

export const meta: PageMeta = {
  namespace: NAMESPACE,
  icon: <Building2 />,
  route: '/ma-fiche',
  // auth: true,
};

export default function MaFichePage() {
  // TODO: Replace with useAuth('user')?.id when auth is wired up
  const partnerId = 'current-partner-id';
  const { data, loading } = useCrud(partnerEntity, partnerId);

  if (loading) {
    return (
      <PageContainer>
        <Text>Chargement...</Text>
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      {/* Status banner */}
      <PartnerStatusBanner status={((data as any)?.status as PartnerValidationStatus) ?? 'draft'} />

      {/* Header */}
      <Section>
        <Stack direction="row" gap="medium" align="center" justify="between">
          <Stack gap="tight">
            <Text level="h2">Ma fiche partenaire</Text>
          </Stack>
          <Link path="/ma-fiche/preview">
            <Button variant="outline">
              <Eye size={16} />
              Aperçu
            </Button>
          </Link>
        </Stack>
      </Section>

      {/* Entity form */}
      <Section>
        <EntityFormRenderer
          entity={partnerEntity}
          operation="update"
          defaultValues={data}
          viewerRole="partner"
          successPath="/ma-fiche"
          submitText="Enregistrer les modifications"
        />
      </Section>
    </PageContainer>
  );
}
