/**
 * @fileoverview ReviewResponseForm — Formulaire inline de reponse a un avis
 *
 * Permet au partenaire de repondre a un avis client.
 * Affiche un textarea avec compteur de caracteres et bouton de sauvegarde.
 * Si une reponse existante est fournie, elle est affichee en mode lecture.
 */

import { useState } from 'react';

import { Send, Edit, Check } from 'lucide-react';

import { Stack, Text, Button, Textarea, Separator } from '@donotdev/components';

export interface ReviewResponseFormProps {
  reviewId: string;
  existingResponse?: string;
  onSubmit: (reviewId: string, response: string) => void;
}

const MAX_CHARS = 500;

export function ReviewResponseForm({ reviewId, existingResponse, onSubmit }: ReviewResponseFormProps) {
  const [isEditing, setIsEditing] = useState(!existingResponse);
  const [response, setResponse] = useState(existingResponse || '');

  const charCount = response.length;
  const isOverLimit = charCount > MAX_CHARS;
  const isEmpty = response.trim().length === 0;

  if (existingResponse && !isEditing) {
    return (
      <Stack gap="tight">
        <Separator />
        <Stack direction="row" gap="tight" align="center" justify="between">
          <Text level="small" variant="muted" weight="semibold">
            Votre reponse :
          </Text>
          <Button
            variant="ghost"

            onClick={() => setIsEditing(true)}
          >
            <Edit size={14} />
            Modifier
          </Button>
        </Stack>
        <Text level="body" variant="muted" style={{ fontStyle: 'italic' }}>
          {existingResponse}
        </Text>
      </Stack>
    );
  }

  return (
    <Stack gap="tight">
      <Separator />
      <Text level="small" variant="muted" weight="semibold">
        {existingResponse ? 'Modifier votre reponse :' : 'Repondre a cet avis :'}
      </Text>
      <Textarea
        value={response}
        onChange={(e) => setResponse(e.target.value)}
        placeholder="Ecrivez votre reponse ici..."
        rows={3}
        style={{
          resize: 'vertical',
          borderColor: isOverLimit ? 'var(--destructive)' : undefined,
        }}
      />
      <Stack direction="row" gap="tight" align="center" justify="between">
        <Text
          level="small"
          style={{
            color: isOverLimit ? 'var(--destructive)' : 'var(--muted-foreground)',
          }}
        >
          {charCount}/{MAX_CHARS} caracteres
        </Text>
        <Stack direction="row" gap="tight">
          {existingResponse && (
            <Button
              variant="ghost"
  
              onClick={() => {
                setResponse(existingResponse);
                setIsEditing(false);
              }}
            >
              Annuler
            </Button>
          )}
          <Button
            variant="primary"

            disabled={isEmpty || isOverLimit}
            onClick={() => {
              onSubmit(reviewId, response);
              setIsEditing(false);
            }}
          >
            {existingResponse ? <Check size={14} /> : <Send size={14} />}
            {existingResponse ? 'Enregistrer' : 'Repondre'}
          </Button>
        </Stack>
      </Stack>
    </Stack>
  );
}
