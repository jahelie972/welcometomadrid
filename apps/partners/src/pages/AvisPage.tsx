/**
 * @fileoverview AvisPage — Liste des avis reçus
 *
 * Avis avec notes étoiles, statut de réponse, formulaire inline ReviewResponseForm, filtres.
 */

import { useState } from 'react';

import {
  MessageSquare,
  Star,
} from 'lucide-react';

import {
  Section,
  Card,
  Grid,
  Stack,
  Text,
  Button,
  Badge,
  Separator,
  Select,
  Avatar,
} from '@donotdev/components';
import type { PageMeta } from '@donotdev/core';
import { useCrudList } from '@donotdev/crud';
import { PageContainer } from '@donotdev/ui';
import { reviewEntity } from 'entities';

import { ReviewResponseForm } from '../components/ReviewResponseForm';

export const NAMESPACE = 'reviews';

export const meta: PageMeta = {
  namespace: NAMESPACE,
  icon: <MessageSquare />,
  route: '/avis',
  // auth: true,
};

function StarDisplay({ rating }: { rating: number }) {
  return (
    <span style={{ color: 'var(--warning)', fontSize: '1rem', letterSpacing: '0.05em' }}>
      {'★'.repeat(rating)}{'☆'.repeat(5 - rating)}
    </span>
  );
}

const sortOptions = [
  { value: 'recent', label: 'Plus récent' },
  { value: 'oldest', label: 'Plus ancien' },
  { value: 'highest', label: 'Meilleure note' },
  { value: 'lowest', label: 'Plus basse note' },
];

export default function AvisPage() {
  // TODO: Replace with useAuth('user')?.id when auth is wired up
  const partnerId = 'current-partner-id';
  const { processed: reviews, loading } = useCrudList(reviewEntity, {
    queryOptions: {
      where: [{ field: 'partnerId', operator: '==', value: partnerId }],
      orderBy: [{ field: 'createdAt', direction: 'desc' }],
    },
  });

  const [activeTab, setActiveTab] = useState('all');

  if (loading) {
    return <PageContainer><Text>Chargement...</Text></PageContainer>;
  }

  const totalReviews = reviews.length;
  const avgRating = totalReviews > 0
    ? (reviews.reduce((sum: number, r: Record<string, unknown>) => sum + ((r.rating as number) ?? 0), 0) / totalReviews).toFixed(1)
    : '0.0';
  const pendingResponses = reviews.filter((r: Record<string, unknown>) => !r.partnerResponse).length;

  const ratingDistribution = [5, 4, 3, 2, 1].map((star) => ({
    star,
    count: reviews.filter((r: Record<string, unknown>) => (r.rating as number) === star).length,
    percent: totalReviews > 0
      ? Math.round((reviews.filter((r: Record<string, unknown>) => (r.rating as number) === star).length / totalReviews) * 100)
      : 0,
  }));

  const handleResponseSubmit = (reviewId: string, response: string) => {
    console.log('Response submitted:', reviewId, response);
  };

  const filteredReviews = activeTab === 'pending'
    ? reviews.filter((r: Record<string, unknown>) => !r.partnerResponse)
    : activeTab === 'responded'
      ? reviews.filter((r: Record<string, unknown>) => !!r.partnerResponse)
      : reviews;

  return (
    <PageContainer>
      {/* Résumé des avis */}
      <Section>
        <Stack gap="tight">
          <Text level="h2" style={{ fontSize: '1.5rem' }}>Avis reçus</Text>
        </Stack>
      </Section>

      <Section>
        <Grid cols={[1, 1, 2, 2]}>
          {/* Note moyenne */}
          <Card>
            <Stack direction="row" gap="large" align="center">
              <Stack align="center" gap="tight">
                <Text level="h2" weight="bold" variant="primary" style={{ fontSize: '3rem' }}>
                  {avgRating}
                </Text>
                <StarDisplay rating={Math.round(Number(avgRating))} />
                <Text level="small" variant="muted">{totalReviews} avis au total</Text>
              </Stack>
              <Separator orientation="vertical" style={{ height: '100px' }} />
              <Stack gap="tight" flex={1}>
                {ratingDistribution.map((dist) => (
                  <Stack key={dist.star} direction="row" gap="tight" align="center">
                    <Text level="small" style={{ width: 20, textAlign: 'end' }}>{dist.star}</Text>
                    <Star size={12} style={{ color: 'var(--warning)' }} />
                    <div style={{
                      flex: 1, height: 8, borderRadius: 4,
                      background: 'var(--muted)', overflow: 'hidden',
                    }}>
                      <div style={{
                        width: `${dist.percent}%`, height: '100%',
                        background: 'var(--warning)', borderRadius: 4,
                      }} />
                    </div>
                    <Text level="small" variant="muted" style={{ width: 30 }}>{dist.count}</Text>
                  </Stack>
                ))}
              </Stack>
            </Stack>
          </Card>

          {/* Actions rapides */}
          <Grid cols={[1, 3, 3, 3]}>
            <Card>
              <Stack align="center" gap="tight">
                <Text level="h2" weight="bold" variant="warning" style={{ fontSize: '1.5rem' }}>
                  {pendingResponses}
                </Text>
                <Text level="small" variant="muted" align="center">En attente de réponse</Text>
              </Stack>
            </Card>
            <Card>
              <Stack align="center" gap="tight">
                <Text level="h2" weight="bold" variant="success" style={{ fontSize: '1.5rem' }}>
                  {totalReviews - pendingResponses}
                </Text>
                <Text level="small" variant="muted" align="center">Avis répondus</Text>
              </Stack>
            </Card>
            <Card>
              <Stack align="center" gap="tight">
                <Text level="h2" weight="bold" style={{ fontSize: '1.5rem' }}>
                  {totalReviews > 0 ? Math.round(((totalReviews - pendingResponses) / totalReviews) * 100) : 0}%
                </Text>
                <Text level="small" variant="muted" align="center">Taux de réponse</Text>
              </Stack>
            </Card>
          </Grid>
        </Grid>
      </Section>

      <Separator />

      {/* Filtres et tri */}
      <Section>
        <Stack direction="row" gap="medium" align="center" justify="between">
          <Stack direction="row" gap="tight">
            <Button
              variant={activeTab === 'all' ? 'primary' : 'outline'}

              onClick={() => setActiveTab('all')}
            >
              Tous ({totalReviews})
            </Button>
            <Button
              variant={activeTab === 'pending' ? 'primary' : 'outline'}

              onClick={() => setActiveTab('pending')}
            >
              En attente ({pendingResponses})
            </Button>
            <Button
              variant={activeTab === 'responded' ? 'primary' : 'outline'}

              onClick={() => setActiveTab('responded')}
            >
              Répondus ({totalReviews - pendingResponses})
            </Button>
          </Stack>
          <Select
            placeholder="Trier par"
            options={sortOptions}
            onValueChange={() => {}}
          />
        </Stack>
      </Section>

      {/* Liste des avis */}
      <Section>
        <Stack gap="medium">
          {filteredReviews.length === 0 && (
            <Text level="small" variant="muted">Aucun avis pour le moment.</Text>
          )}
          {filteredReviews.map((review: Record<string, unknown>) => (
            <Card key={review.id as string}>
              <Stack gap="tight">
                {/* En-tête de l'avis */}
                <Stack direction="row" gap="tight" align="center" justify="between">
                  <Stack direction="row" gap="tight" align="center">
                    <Avatar fallback={((review.authorName as string) ?? '?').charAt(0)} alt={(review.authorName as string) ?? ''} />
                    <Stack gap="tight">
                      <Text level="body" weight="semibold">{review.authorName as string}</Text>
                      <StarDisplay rating={(review.rating as number) ?? 0} />
                    </Stack>
                  </Stack>
                  <Stack direction="row" gap="tight" align="center">
                    {review.partnerResponse ? (
                      <Badge variant="success">Répondu</Badge>
                    ) : (
                      <Badge variant="warning">En attente</Badge>
                    )}
                    <Text level="small" variant="muted">{review.createdAt ? new Date(review.createdAt as string).toLocaleString('fr-FR') : ''}</Text>
                  </Stack>
                </Stack>

                {/* Contenu de l'avis */}
                <Text level="body" style={{ lineHeight: 1.6 }}>
                  {review.comment as string}
                </Text>

                {/* Formulaire de réponse */}
                <ReviewResponseForm
                  reviewId={review.id as string}
                  existingResponse={review.partnerResponse as string | undefined}
                  onSubmit={handleResponseSubmit}
                />
              </Stack>
            </Card>
          ))}
        </Stack>
      </Section>
    </PageContainer>
  );
}
