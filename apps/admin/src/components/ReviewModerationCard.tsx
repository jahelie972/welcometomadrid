/**
 * @fileoverview ReviewModerationCard — Carte de modération d'avis
 * @description Affiche les détails d'un avis signalé avec actions garder/masquer
 */

import { Card, Stack, Text, Badge, Button, Separator } from '@donotdev/components';
import { Link } from '@donotdev/ui';

interface ReviewData {
  id: string;
  partnerName: string;
  partnerId: string;
  authorName: string;
  rating: number;
  comment: string;
  reportCount: number;
  partnerResponse?: string;
  date: string;
}

interface ReviewModerationCardProps {
  review: ReviewData;
  onKeep: (id: string) => void;
  onHide: (id: string) => void;
}

function StarRating({ rating }: { rating: number }) {
  return (
    <Stack direction="row" gap="tight">
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          style={{
            color: star <= rating ? '#f59e0b' : 'var(--border)',
            fontSize: '1.1rem',
          }}
        >
          {'\u2605'}
        </span>
      ))}
    </Stack>
  );
}

export default function ReviewModerationCard({
  review,
  onKeep,
  onHide,
}: ReviewModerationCardProps) {
  const ratingVariant =
    review.rating >= 4
      ? 'success'
      : review.rating >= 3
        ? 'warning'
        : 'destructive';

  return (
    <Card>
      <Stack gap="medium">
        {/* Header */}
        <Stack direction="row" justify="between" align="center">
          <Stack direction="row" gap="medium" align="center">
            <Text weight="semibold">Avis pour : {review.partnerName}</Text>
            <Link path={`/partenaires/${review.partnerId}`}>
              <Button variant="outline">
                Voir le partenaire
              </Button>
            </Link>
          </Stack>
          <Badge variant="destructive">
            {review.reportCount} signalement{review.reportCount > 1 ? 's' : ''}
          </Badge>
        </Stack>

        <Separator />

        {/* Author and rating */}
        <Stack direction="row" gap="large" align="center">
          <Stack gap="tight">
            <Text level="small" variant="muted">Auteur</Text>
            <Text weight="semibold">{review.authorName}</Text>
          </Stack>
          <Stack gap="tight">
            <Text level="small" variant="muted">Note</Text>
            <Stack direction="row" gap="tight" align="center">
              <StarRating rating={review.rating} />
              <Badge variant={ratingVariant as 'success' | 'warning' | 'destructive'}>
                {review.rating}/5
              </Badge>
            </Stack>
          </Stack>
          <Stack gap="tight">
            <Text level="small" variant="muted">Date</Text>
            <Text>{review.date}</Text>
          </Stack>
        </Stack>

        {/* Comment */}
        <Stack gap="tight">
          <Text level="small" variant="muted">Commentaire</Text>
          <Card variant="outline">
            <Text>{review.comment}</Text>
          </Card>
        </Stack>

        {/* Partner response */}
        {review.partnerResponse && (
          <Stack gap="tight">
            <Text level="small" variant="muted">Réponse du partenaire</Text>
            <Card variant="outline">
              <Text variant="muted">{review.partnerResponse}</Text>
            </Card>
          </Stack>
        )}

        <Separator />

        {/* Actions */}
        <Stack direction="row" gap="medium" justify="end">
          <Button variant="default" onClick={() => onKeep(review.id)}>
            Garder
          </Button>
          <Button variant="destructive" onClick={() => onHide(review.id)}>
            Masquer
          </Button>
        </Stack>
      </Stack>
    </Card>
  );
}

export type { ReviewData, ReviewModerationCardProps };
