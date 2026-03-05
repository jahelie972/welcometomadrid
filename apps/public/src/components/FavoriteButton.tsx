/**
 * @fileoverview FavoriteButton — Heart toggle button
 *
 * Props: targetType, targetId, isFavorited, onToggle.
 * Heart icon filled when favorited.
 */

import { Heart } from 'lucide-react';

import { Button } from '@donotdev/components';

interface FavoriteButtonProps {
  targetType: 'partner' | 'bon_plan';
  targetId: string;
  isFavorited: boolean;
  onToggle: () => void;
}

export function FavoriteButton({ targetType, targetId, isFavorited, onToggle }: FavoriteButtonProps) {
  return (
    <Button
      variant="ghost"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        onToggle();
      }}
      aria-label={isFavorited ? 'Retirer des favoris' : 'Ajouter aux favoris'}
      style={{
        color: isFavorited ? 'var(--destructive)' : 'var(--muted-foreground)',
        transition: 'color 0.2s ease, transform 0.2s ease',
      }}
    >
      <Heart
        size={20}
        fill={isFavorited ? 'var(--destructive)' : 'none'}
        strokeWidth={isFavorited ? 0 : 1.5}
      />
    </Button>
  );
}
