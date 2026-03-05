/**
 * @fileoverview Dashboard Page — Platform KPIs & Quick Actions
 *
 * Main admin dashboard showing key platform metrics:
 * - Utilisateurs inscrits, partenaires actifs, clics contact (jour/semaine/mois)
 * - Revenus push (crédits vendus), avis en attente de modération
 * Quick action cards linking to validation queues (partners, campaigns, reviews).
 * Charts: contact clicks per day (30 days), new registrations per week (12 weeks).
 */

import { LayoutDashboard, Users, Building2, MousePointerClick, CreditCard, MessageSquare, TrendingUp, Calendar } from 'lucide-react';

import { Section, Card, Grid, Stack, Text, Badge, Button } from '@donotdev/components';
import type { PageMeta } from '@donotdev/core';
import { useCrudList } from '@donotdev/crud';
import { PageContainer, Link } from '@donotdev/ui';

import { userEntity, partnerEntity, reviewEntity, contactClickEntity, creditTransactionEntity, pushCampaignEntity } from 'entities';

import DashboardChart from '../components/DashboardChart';
import KPIPlatformCard from '../components/KPIPlatformCard';

export const NAMESPACE = 'dashboard';

export const meta: PageMeta = {
  namespace: NAMESPACE,
  icon: <LayoutDashboard />,
  route: '/dashboard',
  // auth: { required: true, role: 'admin' },
};

/* Sample chart data */
const clicksData = [
  { label: '26/01', value: 42 }, { label: '27/01', value: 38 }, { label: '28/01', value: 55 },
  { label: '29/01', value: 48 }, { label: '30/01', value: 61 }, { label: '31/01', value: 52 },
  { label: '01/02', value: 68 }, { label: '02/02', value: 45 }, { label: '03/02', value: 72 },
  { label: '04/02', value: 58 }, { label: '05/02', value: 63 }, { label: '06/02', value: 79 },
  { label: '07/02', value: 85 }, { label: '08/02', value: 71 }, { label: '09/02', value: 55 },
  { label: '10/02', value: 92 }, { label: '11/02', value: 88 }, { label: '12/02', value: 76 },
  { label: '13/02', value: 95 }, { label: '14/02', value: 82 }, { label: '15/02', value: 78 },
  { label: '16/02', value: 105 }, { label: '17/02', value: 98 }, { label: '18/02', value: 112 },
  { label: '19/02', value: 95 }, { label: '20/02', value: 108 }, { label: '21/02', value: 115 },
  { label: '22/02', value: 102 }, { label: '23/02', value: 125 }, { label: '24/02', value: 118 },
];

const registrationsData = [
  { label: 'S49', value: 12 }, { label: 'S50', value: 18 }, { label: 'S51', value: 15 },
  { label: 'S52', value: 8 }, { label: 'S1', value: 22 }, { label: 'S2', value: 28 },
  { label: 'S3', value: 25 }, { label: 'S4', value: 31 }, { label: 'S5', value: 35 },
  { label: 'S6', value: 29 }, { label: 'S7', value: 38 }, { label: 'S8', value: 42 },
];

export default function DashboardPage() {
  const { items: users, loading: loadingUsers } = useCrudList(userEntity);
  const { items: partners, loading: loadingPartners } = useCrudList(partnerEntity);
  const { items: reviews, loading: loadingReviews } = useCrudList(reviewEntity);
  const { items: contactClicks, loading: loadingClicks } = useCrudList(contactClickEntity);
  const { items: creditTxs, loading: loadingCredits } = useCrudList(creditTransactionEntity);
  const { items: pendingPartnersList, loading: loadingPendingPartners } = useCrudList(partnerEntity, {
    queryOptions: { where: [{ field: 'status', operator: '==', value: 'draft' }] },
  });
  const { items: pendingCampaignsList, loading: loadingPendingCampaigns } = useCrudList(pushCampaignEntity, {
    queryOptions: { where: [{ field: 'status', operator: '==', value: 'draft' }] },
  });
  const { items: reportedReviewsList, loading: loadingReportedReviews } = useCrudList(reviewEntity);

  const loading = loadingUsers || loadingPartners || loadingReviews || loadingClicks || loadingCredits || loadingPendingPartners || loadingPendingCampaigns || loadingReportedReviews;

  if (loading) {
    return (
      <PageContainer>
        <Section title="Tableau de bord">
          <Text variant="muted">Chargement...</Text>
        </Section>
      </PageContainer>
    );
  }

  const activePartners = partners.filter((p: any) => p.status === 'available');
  const reportedReviews = reportedReviewsList.filter((r: any) => Array.isArray(r.reportedBy) && r.reportedBy.length > 0);
  const totalCredits = creditTxs.reduce((sum: number, tx: any) => sum + (tx.type === 'purchase' ? (tx.amount || 0) : 0), 0);

  return (
    <PageContainer>
      <Section title="Tableau de bord">
      </Section>

      {/* KPI CARDS */}
      <Section title="Indicateurs clés">
        <Grid cols={[1, 2, 3, 4]}>
          <KPIPlatformCard
            label="Utilisateurs inscrits"
            value={String(users.length.toLocaleString('fr-FR'))}
            previousValue={0}
            icon={<Users size={20} />}
            trend="up"
          />
          <KPIPlatformCard
            label="Partenaires actifs"
            value={String(activePartners.length)}
            previousValue={0}
            icon={<Building2 size={20} />}
            trend="up"
          />
          <KPIPlatformCard
            label="Clics contact aujourd'hui"
            value={String(contactClicks.length)}
            previousValue={0}
            icon={<MousePointerClick size={20} />}
            trend="up"
          />
          <KPIPlatformCard
            label="Clics contact cette semaine"
            value={String(contactClicks.length)}
            previousValue={0}
            icon={<TrendingUp size={20} />}
            trend="up"
          />
          <KPIPlatformCard
            label="Clics contact ce mois"
            value={String(contactClicks.length)}
            previousValue={0}
            icon={<Calendar size={20} />}
            trend="up"
          />
          <KPIPlatformCard
            label="Revenus push (crédits)"
            value={String(totalCredits.toLocaleString('fr-FR'))}
            previousValue={0}
            icon={<CreditCard size={20} />}
            trend="up"
          />
          <KPIPlatformCard
            label="Avis en attente"
            value={String(reportedReviews.length)}
            previousValue={0}
            icon={<MessageSquare size={20} />}
            trend="down"
          />
        </Grid>
      </Section>

      {/* CHARTS */}
      <Section title="Tendances">
        <Grid cols={[1, 1, 2, 2]}>
          <DashboardChart
            type="line"
            title="Clics contact — 30 derniers jours"
            data={clicksData}
          />
          <DashboardChart
            type="bar"
            title="Nouvelles inscriptions — 12 dernières semaines"
            data={registrationsData}
          />
        </Grid>
      </Section>

      {/* QUICK ACTIONS */}
      <Section title="Actions rapides">
        <Grid cols={[1, 1, 3, 3]}>
          <Card variant="outline">
            <Stack gap="medium">
              <Stack direction="row" justify="between" align="center">
                <Text weight="semibold">Partenaires en attente</Text>
                <Badge variant="warning">{pendingPartnersList.length} en attente</Badge>
              </Stack>
              <Link path="/partenaires/validation">
                <Button variant="outline" fullWidth>
                  Voir les validations
                </Button>
              </Link>
            </Stack>
          </Card>

          <Card variant="outline">
            <Stack gap="medium">
              <Stack direction="row" justify="between" align="center">
                <Text weight="semibold">Campagnes en attente</Text>
                <Badge variant="warning">{pendingCampaignsList.length} en attente</Badge>
              </Stack>
              <Link path="/campagnes/validation">
                <Button variant="outline" fullWidth>
                  Voir les campagnes
                </Button>
              </Link>
            </Stack>
          </Card>

          <Card variant="outline">
            <Stack gap="medium">
              <Stack direction="row" justify="between" align="center">
                <Text weight="semibold">Avis signalés</Text>
                <Badge variant="destructive">{reportedReviews.length} signalés</Badge>
              </Stack>
              <Link path="/avis/moderation">
                <Button variant="outline" fullWidth>
                  Modérer les avis
                </Button>
              </Link>
            </Stack>
          </Card>
        </Grid>
      </Section>
    </PageContainer>
  );
}
