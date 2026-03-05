/**
 * @fileoverview StarRating — 1-5 star rating widget
 *
 * Props: value, onChange (interactive), readOnly, size (sm/md/lg).
 * Uses Star icon from lucide-react. Filled stars for rating, empty for remainder.
 */

import { useState } from 'react';

import { Star } from 'lucide-react';

import { Stack } from '@donotdev/components';

interface StarRatingProps {
  value: number;
  onChange?: (value: number) => void;
  readOnly?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

const SIZE_MAP = {
  sm: 14,
  md: 20,
  lg: 28,
} as const;

export function StarRating({ value, onChange, readOnly = false, size = 'md' }: StarRatingProps) {
  const [hoverValue, setHoverValue] = useState(0);
  const iconSize = SIZE_MAP[size];
  const displayValue = hoverValue || value;

  return (
    <Stack direction="row" gap="tight" width="fit">
      {[1, 2, 3, 4, 5].map((star) => {
        const filled = star <= displayValue;
        return (
          <button
            key={star}
            type="button"
            disabled={readOnly}
            onClick={() => {
              if (!readOnly && onChange) {
                onChange(star);
              }
            }}
            onMouseEnter={() => {
              if (!readOnly) setHoverValue(star);
            }}
            onMouseLeave={() => {
              if (!readOnly) setHoverValue(0);
            }}
            style={{
              background: 'none',
              border: 'none',
              cursor: readOnly ? 'default' : 'pointer',
              padding: '1px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: filled ? 'var(--accent)' : 'var(--border)',
              transition: 'color 0.15s ease, transform 0.15s ease',
              transform: !readOnly && hoverValue === star ? 'scale(1.15)' : 'scale(1)',
            }}
            aria-label={`${star} étoile${star > 1 ? 's' : ''}`}
          >
            <Star
              size={iconSize}
              fill={filled ? 'var(--accent)' : 'none'}
              strokeWidth={filled ? 0 : 1.5}
            />
          </button>
        );
      })}
    </Stack>
  );
}
