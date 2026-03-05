/**
 * @fileoverview Campagne Detail Page — Campaign Details + Admin Actions
 *
 * Route: /campagnes/:id (hideFromMenu)
 * Uses EntityDisplayRenderer for campaign data + admin action bar for pending campaigns.
 */

import { Megaphone } from 'lucide-react';

import { Section, Stack, Text, Button } from '@donotdev/components';
import type { PageMeta } from '@donotdev/core';
import { useCrud } from '@donotdev/crud';
import { PageContainer, Link, useParams } from '@donotdev/ui';
import { EntityDisplayRenderer } from '@donotdev/ui';

import { pushCampaignEntity } from 'entities';

import ValidationActionBar from '../components/ValidationActionBar';

export const NAMESPACE = 'campaign-detail';

export const meta: PageMeta = {
  namespace: NAMESPACE,
  icon: <Megaphone />,
  route: '/campagnes/:id',
  // auth: { required: true, role: 'admin' },
  hideFromMenu: true,
};

export default function CampagnesDetailPage() {
  const { id } = useParams<{ id: string }>();
  const crud = useCrud(pushCampaignEntity);
  const { data: campaign, loading } = useCrud(pushCampaignEntity, id);

  if (loading || !campaign) {
    return (
      <PageContainer>
        <Section>
          <Text variant="muted">Chargement...</Text>
        </Section>
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      {/* HEADER */}
      <Section>
        <Stack direction="row" justify="between" align="center">
          <Link path={`/partenaires/${(campaign as any).partnerId}`}>
            <Button variant="outline">Voir le profil du partenaire</Button>
          </Link>
          <Link path="/campagnes/validation">
            <Button variant="outline">File de validation</Button>
          </Link>
        </Stack>
      </Section>

      {/* ADMIN ACTION BAR (pending only) */}
      {(campaign as any).status === 'pending' && (
        <Section>
          <ValidationActionBar
            onApprove={() => {
              crud.update(id!, { status: 'approved' } as any);
            }}
            onReject={() => {
              crud.update(id!, { status: 'rejected' } as any);
            }}
            entityType="la campagne"
            entityName={(campaign as any).partnerId}
          />
        </Section>
      )}

      {/* ENTITY DATA */}
      <Section>
        <EntityDisplayRenderer
          entity={pushCampaignEntity}
          id={id!}
        />
      </Section>
    </PageContainer>
  );
}
