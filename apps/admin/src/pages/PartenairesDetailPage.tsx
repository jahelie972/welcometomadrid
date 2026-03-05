/**
 * @fileoverview Partenaire Detail Page — Full Partner Profile + Admin Actions
 *
 * Route: /partenaires/:id (hideFromMenu)
 * Uses EntityDisplayRenderer for partner data + EntityList for related collections.
 */

import { Building2 } from 'lucide-react';

import { Section, Stack, Text, Button, Tabs } from '@donotdev/components';
import type { PageMeta } from '@donotdev/core';
import { useCrud } from '@donotdev/crud';
import { PageContainer, Link, useParams } from '@donotdev/ui';
import { EntityDisplayRenderer, EntityList } from '@donotdev/ui';

import { partnerEntity, reviewEntity, pushCampaignEntity, creditTransactionEntity } from 'entities';

import ValidationActionBar from '../components/ValidationActionBar';

export const NAMESPACE = 'partner-detail';

export const meta: PageMeta = {
  namespace: NAMESPACE,
  icon: <Building2 />,
  route: '/partenaires/:id',
  // auth: { required: true, role: 'admin' },
  hideFromMenu: true,
};

export default function PartenairesDetailPage() {
  const { id } = useParams<{ id: string }>();
  const crud = useCrud(partnerEntity);
  const { data: partner, loading } = useCrud(partnerEntity, id);

  if (loading || !partner) {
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
        <Stack direction="row" justify="end" align="center">
          <Link path="/partenaires/validation">
            <Button variant="outline">File de validation</Button>
          </Link>
        </Stack>
      </Section>

      {/* ADMIN ACTION BAR */}
      {(partner as any).status === 'draft' && (
        <Section>
          <ValidationActionBar
            onApprove={() => {
              crud.update(id!, { status: 'available' } as any);
            }}
            onReject={() => {
              crud.update(id!, { status: 'deleted' } as any);
            }}
            entityType="le partenaire"
            entityName={(partner as any).companyName}
          />
        </Section>
      )}

      {/* TABS */}
      <Section>
        <Tabs
          items={[
            {
              value: 'info',
              label: 'Informations',
              content: (
                <EntityDisplayRenderer
                  entity={partnerEntity}
                  id={id!}
                />
              ),
            },
            {
              value: 'reviews',
              label: 'Avis',
              content: (
                <EntityList
                  entity={reviewEntity}
                  basePath="/avis"
                  queryOptions={{ where: [{ field: 'partnerId', operator: '==', value: id || '' }] }}
                  pageSize={10}
                />
              ),
            },
            {
              value: 'credits',
              label: 'Crédits',
              content: (
                <EntityList
                  entity={creditTransactionEntity}
                  basePath="/credits"
                  queryOptions={{ where: [{ field: 'partnerId', operator: '==', value: id || '' }] }}
                  pageSize={10}
                />
              ),
            },
            {
              value: 'campaigns',
              label: 'Campagnes',
              content: (
                <EntityList
                  entity={pushCampaignEntity}
                  basePath="/campagnes"
                  queryOptions={{ where: [{ field: 'partnerId', operator: '==', value: id || '' }] }}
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
