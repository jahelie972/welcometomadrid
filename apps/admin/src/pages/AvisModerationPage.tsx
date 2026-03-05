/**
 * @fileoverview Avis Moderation Page — Reported Reviews Queue
 *
 * Card-based view of reviews needing attention: reported reviews.
 * Actions: "Garder" (keep visible, clear reports) / "Masquer" (set status to hidden).
 */

import { ShieldAlert } from 'lucide-react';

import { Section, Stack, Text, Badge, Button, Alert } from '@donotdev/components';
import type { PageMeta } from '@donotdev/core';
import { useCrud, useCrudList } from '@donotdev/crud';
import { PageContainer, Link } from '@donotdev/ui';

import { reviewEntity } from 'entities';

import ReviewModerationCard from '../components/ReviewModerationCard';
import type { ReviewData } from '../components/ReviewModerationCard';

export const NAMESPACE = 'reviews-moderation';

export const meta: PageMeta = {
  namespace: NAMESPACE,
  icon: <ShieldAlert />,
  route: '/avis/moderation',
  // auth: { required: true, role: 'admin' },
};

export default function AvisModerationPage() {
  const { items, loading } = useCrudList(reviewEntity);
  const crud = useCrud(reviewEntity);

  if (loading) {
    return (
      <PageContainer>
        <Section title="Modération des avis">
          <Text variant="muted">Chargement...</Text>
        </Section>
      </PageContainer>
    );
  }

  // Filter to reported reviews only
  const reportedReviews = (items as any[]).filter(
    (r) => Array.isArray(r.reportedBy) && r.reportedBy.length > 0
  ).map((r) => ({
    id: r.id,
    partnerName: r.partnerId || '-',
    partnerId: r.partnerId,
    authorName: r.authorName,
    rating: r.rating,
    comment: r.comment,
    reportCount: Array.isArray(r.reportedBy) ? r.reportedBy.length : 0,
    partnerResponse: r.partnerResponse,
    date: r.createdAt || '-',
  })) as ReviewData[];

  return (
    <PageContainer>
      <Section title="Modération des avis">
        <Stack direction="row" justify="between" align="center">
          <Stack direction="row" gap="tight" align="center">
            <Text variant="muted">
              Avis signalés en attente de modération
            </Text>
            <Badge variant="destructive">{reportedReviews.length} signalés</Badge>
          </Stack>
          <Link path="/avis">
            <Button variant="outline">Voir tous les avis</Button>
          </Link>
        </Stack>
      </Section>

      <Section>
        <Alert
          variant="warning"
          title="Modération requise"
          description="Ces avis ont été signalés par des utilisateurs. Examinez chaque avis et décidez de le garder visible ou de le masquer. Garder un avis efface les signalements. Masquer un avis recalcule la note moyenne du partenaire."
        />
      </Section>

      <Section>
        <Stack gap="large">
          {reportedReviews.map((review) => (
            <ReviewModerationCard
              key={review.id}
              review={review}
              onKeep={() => {
                crud.update(review.id, { reportedBy: [] } as any);
              }}
              onHide={() => {
                crud.update(review.id, { status: 'hidden', reportedBy: [] } as any);
              }}
            />
          ))}
        </Stack>
      </Section>
    </PageContainer>
  );
}
