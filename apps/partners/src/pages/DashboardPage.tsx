/**
 * @fileoverview DashboardPage — Tableau de bord partenaire
 *
 * Vue d'ensemble des performances du partenaire :
 * - Bannière de statut (via PartnerStatusBanner)
 * - 4 KPI cards (vues, clics contact, note moyenne, solde crédits)
 * - Activité récente
 * - Actions rapides
 */

import {
  LayoutDashboard,
  Eye,
  MousePointerClick,
  Star,
  Coins,
  FileEdit,
  Tag,
  Rocket,
  Calendar,
  MessageSquare,
  ArrowRight,
  Phone,
  Mail,
  MessageCircle,
} from 'lucide-react';

import { Section, Card, Grid, Stack, Text, Button, Badge, Separator } from '@donotdev/components';
import type { PageMeta } from '@donotdev/core';
import { useCrud, useCrudList } from '@donotdev/crud';
import { PageContainer, Link } from '@donotdev/ui';
import { partnerEntity, reviewEntity, contactClickEntity } from 'entities';

import { PartnerStatusBanner, type PartnerValidationStatus } from '../components/PartnerStatusBanner';
import { PartnerKPICard } from '../components/PartnerKPICard';

export const NAMESPACE = 'dashboard';

export const meta: PageMeta = {
  namespace: NAMESPACE,
  icon: <LayoutDashboard />,
  route: '/dashboard',
  // auth: true,
};

const contactTypeIcons: Record<string, React.ReactNode> = {
  whatsapp: <MessageCircle size={16} />,
  email: <Mail size={16} />,
  phone: <Phone size={16} />,
  website: <Eye size={16} />,
};

const contactTypeLabels: Record<string, string> = {
  whatsapp: 'WhatsApp',
  email: 'Email',
  phone: 'Téléphone',
  website: 'Site web',
};

export default function DashboardPage() {
  // TODO: Replace with useAuth('user')?.id when auth is wired up
  const partnerId = 'current-partner-id';

  const { data: partnerData, loading: partnerLoading } = useCrud(partnerEntity);
  const { processed: recentClicks, loading: clicksLoading } = useCrudList(contactClickEntity, {
    queryOptions: {
      where: [{ field: 'partnerId', operator: '==', value: partnerId }],
      orderBy: [{ field: 'createdAt', direction: 'desc' }],
      limit: 5,
    },
  });
  const { processed: recentReviews, loading: reviewsLoading } = useCrudList(reviewEntity, {
    queryOptions: {
      where: [{ field: 'partnerId', operator: '==', value: partnerId }],
      orderBy: [{ field: 'createdAt', direction: 'desc' }],
      limit: 3,
    },
  });

  if (partnerLoading || clicksLoading || reviewsLoading) {
    return <PageContainer><Text>Chargement...</Text></PageContainer>;
  }

  const partner = partnerData as Record<string, unknown> | null;

  return (
    <PageContainer>
      {/* Bannière de statut */}
      <PartnerStatusBanner status={(partner?.status as PartnerValidationStatus) ?? 'draft'} />

      {/* KPI Cards */}
      <Section title="Performances — 30 jours">
        <Grid cols={[1, 2, 2, 4]}>
          <PartnerKPICard
            label="Vues de fiche"
            value={(partner?.totalViews as number) ?? 0}
            trend="flat"
            trendValue="—"
            icon={<Eye size={20} />}
          />
          <PartnerKPICard
            label="Clics contact"
            value={(partner?.totalClicks as number) ?? 0}
            trend="flat"
            trendValue="—"
            icon={<MousePointerClick size={20} />}
          />
          <PartnerKPICard
            label="Note moyenne"
            value={`${(partner?.averageRating as number) ?? 0}/5`}
            trend="flat"
            trendValue="—"
            icon={<Star size={20} />}
          />
          <PartnerKPICard
            label="Solde crédits"
            value={(partner?.creditBalance as number) ?? 0}
            trend="flat"
            trendValue="—"
            icon={<Coins size={20} />}
          />
        </Grid>
      </Section>

      {/* Activité récente */}
      <Grid cols={[1, 1, 2, 2]}>
        {/* Derniers clics contact */}
        <Section title="Derniers clics contact">
          <Card>
            <Stack gap="tight">
              {recentClicks.length === 0 && (
                <Text level="small" variant="muted">Aucun clic contact pour le moment.</Text>
              )}
              {recentClicks.map((click: Record<string, unknown>, idx: number) => (
                <div key={click.id as string}>
                  <Stack direction="row" gap="tight" align="center" justify="between" style={{ padding: '0.5rem 0' }}>
                    <Stack direction="row" gap="tight" align="center">
                      <span style={{ color: 'var(--primary)' }}>{contactTypeIcons[click.contactType as string] ?? <Eye size={16} />}</span>
                      <Text level="body" weight="medium">{contactTypeLabels[click.contactType as string] ?? (click.contactType as string)}</Text>
                    </Stack>
                    <Text level="small" variant="muted">{click.createdAt ? new Date(click.createdAt as string).toLocaleString('fr-FR') : ''}</Text>
                  </Stack>
                  {idx < recentClicks.length - 1 && <Separator />}
                </div>
              ))}
            </Stack>
          </Card>
        </Section>

        {/* Derniers avis */}
        <Section title="Derniers avis reçus">
          <Card>
            <Stack gap="tight">
              {recentReviews.length === 0 && (
                <Text level="small" variant="muted">Aucun avis pour le moment.</Text>
              )}
              {recentReviews.map((review: Record<string, unknown>, idx: number) => (
                <div key={review.id as string}>
                  <Stack gap="tight" style={{ padding: '0.5rem 0' }}>
                    <Stack direction="row" gap="tight" align="center" justify="between">
                      <Stack direction="row" gap="tight" align="center">
                        <Text level="body" weight="semibold">{review.authorName as string}</Text>
                        <Badge variant={(review.rating as number) >= 4 ? 'default' : 'warning'}>
                          {'★'.repeat(review.rating as number)}{'☆'.repeat(5 - (review.rating as number))}
                        </Badge>
                      </Stack>
                      <Text level="small" variant="muted">{review.createdAt ? new Date(review.createdAt as string).toLocaleString('fr-FR') : ''}</Text>
                    </Stack>
                    <Text level="small" variant="muted" style={{ lineHeight: 1.4 }}>{review.comment as string}</Text>
                    {review.partnerResponse ? (
                      <Badge variant="outline">Répondu</Badge>
                    ) : (
                      <Badge variant="warning">En attente de réponse</Badge>
                    )}
                  </Stack>
                  {idx < recentReviews.length - 1 && <Separator />}
                </div>
              ))}
              <Link path="/avis">
                <Button variant="ghost" fullWidth>
                  Voir tous les avis <ArrowRight size={14} />
                </Button>
              </Link>
            </Stack>
          </Card>
        </Section>
      </Grid>

      <Separator />

      {/* Actions rapides */}
      <Section title="Actions rapides">
        <Grid cols={[1, 2, 3, 5]}>
          <Link path="/ma-fiche">
            <Card clickable>
              <Stack direction="column" align="center" gap="tight" style={{ padding: '0.75rem 0' }}>
                <FileEdit size={24} style={{ color: 'var(--primary)' }} />
                <Text level="body" align="center" weight="semibold">Modifier ma fiche</Text>
              </Stack>
            </Card>
          </Link>
          <Link path="/bons-plans/nouveau">
            <Card clickable>
              <Stack direction="column" align="center" gap="tight" style={{ padding: '0.75rem 0' }}>
                <Tag size={24} style={{ color: 'var(--primary)' }} />
                <Text level="body" align="center" weight="semibold">Nouveau bon plan</Text>
              </Stack>
            </Card>
          </Link>
          <Link path="/boosts/nouveau">
            <Card clickable>
              <Stack direction="column" align="center" gap="tight" style={{ padding: '0.75rem 0' }}>
                <Rocket size={24} style={{ color: 'var(--primary)' }} />
                <Text level="body" align="center" weight="semibold">Lancer un boost</Text>
              </Stack>
            </Card>
          </Link>
          <Link path="/evenements/nouveau">
            <Card clickable>
              <Stack direction="column" align="center" gap="tight" style={{ padding: '0.75rem 0' }}>
                <Calendar size={24} style={{ color: 'var(--primary)' }} />
                <Text level="body" align="center" weight="semibold">Créer un événement</Text>
              </Stack>
            </Card>
          </Link>
          <Link path="/avis">
            <Card clickable>
              <Stack direction="column" align="center" gap="tight" style={{ padding: '0.75rem 0' }}>
                <MessageSquare size={24} style={{ color: 'var(--primary)' }} />
                <Text level="body" align="center" weight="semibold">Gérer les avis</Text>
              </Stack>
            </Card>
          </Link>
        </Grid>
      </Section>
    </PageContainer>
  );
}
