/**
 * @fileoverview ReviewForm — Review submission using EntityFormRenderer
 *
 * Uses EntityFormRenderer — entity is the SSOT.
 * The review entity has `rating` (number) and `comment` (textarea) fields.
 */

import { Text } from '@donotdev/components';
import { EntityFormRenderer } from '@donotdev/ui';
import { reviewEntity } from 'entities';

interface ReviewFormProps {
  partnerId: string;
  userId: string;
  authorName: string;
  onSuccess?: () => void;
}

export function ReviewForm({ partnerId, userId, authorName }: ReviewFormProps) {
  return (
    <>
      <Text variant="muted">Partagez votre expérience avec la communauté.</Text>
      <EntityFormRenderer
        entity={reviewEntity}
        operation="create"
        defaultValues={{ partnerId, userId, authorName }}
        submitText="Publier mon avis"
      />
    </>
  );
}
