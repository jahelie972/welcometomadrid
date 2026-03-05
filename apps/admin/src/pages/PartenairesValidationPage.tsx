/**
 * @fileoverview Partenaires Validation Page — Pending Partners Queue
 *
 * Filtered list showing only partners with status = 'draft' (pending validation).
 * Each card has quick approve/reject actions.
 */

import { UserCheck } from 'lucide-react';

import { Section, Card, Stack, Text, Badge, Button, Alert, Separator } from '@donotdev/components';
import type { PageMeta } from '@donotdev/core';
import { useCrud, useCrudList } from '@donotdev/crud';
import { PageContainer, Link } from '@donotdev/ui';

import { partnerEntity } from 'entities';

import ValidationActionBar from '../components/ValidationActionBar';

export const NAMESPACE = 'partners-validation';

export const meta: PageMeta = {
  namespace: NAMESPACE,
  icon: <UserCheck />,
  route: '/partenaires/validation',
  // auth: { required: true, role: 'admin' },
};

export default function PartenairesValidationPage() {
  const { items, loading } = useCrudList(partnerEntity, {
    queryOptions: { where: [{ field: 'status', operator: '==', value: 'draft' }] },
  });
  const crud = useCrud(partnerEntity);

  if (loading) {
    return (
      <PageContainer>
        <Section title="Validation des partenaires">
          <Text variant="muted">Chargement...</Text>
        </Section>
      </PageContainer>
    );
  }

  const pendingPartners = items as any[];

  return (
    <PageContainer>
      <Section title="Validation des partenaires">
        <Stack direction="row" justify="between" align="center">
          <Stack direction="row" gap="tight" align="center">
              <Badge variant="warning">{pendingPartners.length} en attente</Badge>
          </Stack>
          <Link path="/partenaires">
            <Button variant="outline">Voir tous les partenaires</Button>
          </Link>
        </Stack>
      </Section>

      <Section>
        <Alert
          variant="info"
          title="File de validation"
          description="Examinez chaque demande de partenaire et approuvez ou rejetez avec un motif. Les notifications sont envoyées automatiquement au partenaire."
        />
      </Section>

      <Section>
        <Stack gap="large">
          {pendingPartners.map((partner) => (
            <Card key={partner.id}>
              <Stack gap="medium">
                {/* Header */}
                <Stack direction="row" justify="between" align="center">
                  <Stack gap="tight">
                    <Stack direction="row" gap="medium" align="center">
                      <Text level="h4" weight="semibold">{partner.companyName}</Text>
                      <Link path={`/partenaires/${partner.id}`}>
                        <Button variant="outline">Voir le détail</Button>
                      </Link>
                    </Stack>
                    <Text level="small" variant="muted">
                      {partner.email} — NIF : {partner.nif || '-'}
                    </Text>
                  </Stack>
                  <Badge variant="warning">En attente</Badge>
                </Stack>

                {/* Categories */}
                <Stack direction="row" gap="tight" wrap="wrap">
                  {(partner.categories || []).map((cat: string) => (
                    <Badge key={cat} variant="muted">{cat}</Badge>
                  ))}
                </Stack>

                {/* Description */}
                <Text variant="muted">{partner.description || '-'}</Text>

                <Text level="small" variant="muted">
                  Soumis le : {partner.createdAt || '-'}
                </Text>

                <Separator />

                {/* Action bar */}
                <ValidationActionBar
                  onApprove={() => {
                    crud.update(partner.id, { status: 'available' } as any);
                  }}
                  onReject={() => {
                    crud.update(partner.id, { status: 'deleted' } as any);
                  }}
                  entityType="le partenaire"
                  entityName={partner.companyName}
                />
              </Stack>
            </Card>
          ))}
        </Stack>
      </Section>
    </PageContainer>
  );
}
