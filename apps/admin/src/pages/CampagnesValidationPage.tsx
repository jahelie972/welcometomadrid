/**
 * @fileoverview Campagnes Validation Page — Pending Campaign Approvals
 *
 * Pending push campaigns awaiting admin approval.
 * CampaignApprovalCard list for pending campaigns.
 */

import { CheckCircle } from 'lucide-react';

import { Section, Stack, Text, Badge, Button, Alert } from '@donotdev/components';
import type { PageMeta } from '@donotdev/core';
import { useCrud, useCrudList } from '@donotdev/crud';
import { PageContainer, Link } from '@donotdev/ui';

import { pushCampaignEntity } from 'entities';

import CampaignApprovalCard from '../components/CampaignApprovalCard';
import type { CampaignData } from '../components/CampaignApprovalCard';

export const NAMESPACE = 'campaigns-validation';

export const meta: PageMeta = {
  namespace: NAMESPACE,
  icon: <CheckCircle />,
  route: '/campagnes/validation',
  // auth: { required: true, role: 'admin' },
};

export default function CampagnesValidationPage() {
  const { items, loading } = useCrudList(pushCampaignEntity, {
    queryOptions: { where: [{ field: 'status', operator: '==', value: 'pending' }] },
  });
  const crud = useCrud(pushCampaignEntity);

  if (loading) {
    return (
      <PageContainer>
        <Section title="Validation des campagnes">
          <Text variant="muted">Chargement...</Text>
        </Section>
      </PageContainer>
    );
  }

  const pendingCampaigns: CampaignData[] = (items as any[]).map((c) => ({
    id: c.id,
    partnerName: c.partnerId || '-',
    partnerId: c.partnerId,
    type: c.type || 'push_notification',
    message: c.message || '-',
    targetZone: Array.isArray(c.targetFilters) ? c.targetFilters.find((f: any) => f.field === 'zone')?.value : undefined,
    targetCategory: Array.isArray(c.targetFilters) ? c.targetFilters.find((f: any) => f.field === 'category')?.value : undefined,
    targetProfile: Array.isArray(c.targetFilters) ? c.targetFilters.find((f: any) => f.field === 'profile')?.value : undefined,
    estimatedAudience: 0,
    credits: c.creditCost || 0,
    date: c.createdAt || '-',
  }));

  return (
    <PageContainer>
      <Section title="Validation des campagnes">
        <Stack direction="row" justify="between" align="center">
          <Stack direction="row" gap="tight" align="center">
            <Text variant="muted">
              Campagnes push en attente d'approbation
            </Text>
            <Badge variant="warning">{pendingCampaigns.length} en attente</Badge>
          </Stack>
          <Link path="/campagnes">
            <Button variant="outline">Voir toutes les campagnes</Button>
          </Link>
        </Stack>
      </Section>

      <Section>
        <Alert
          variant="info"
          title="File d'approbation"
          description="Examinez le contenu et le ciblage de chaque campagne push. Approuvez pour envoyer la notification ou rejetez avec un motif."
        />
      </Section>

      <Section>
        <Stack gap="large">
          {pendingCampaigns.map((campaign) => (
            <CampaignApprovalCard
              key={campaign.id}
              campaign={campaign}
              onApprove={() => {
                crud.update(campaign.id, { status: 'approved' } as any);
              }}
              onReject={() => {
                crud.update(campaign.id, { status: 'rejected' } as any);
              }}
            />
          ))}
        </Stack>
      </Section>
    </PageContainer>
  );
}
