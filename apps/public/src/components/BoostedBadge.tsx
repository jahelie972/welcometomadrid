/**
 * @fileoverview BoostedBadge — Badge for boosted/sponsored content
 *
 * Props: type ('boost' | 'sponsored').
 * "En avant" for boost, "Sponsorisé" for sponsored.
 */

import { Sparkles, Megaphone } from 'lucide-react';

import { Badge, Stack } from '@donotdev/components';

interface BoostedBadgeProps {
  type: 'boost' | 'sponsored';
}

export function BoostedBadge({ type }: BoostedBadgeProps) {
  const label = type === 'boost' ? 'En avant' : 'Sponsorisé';
  const IconComponent = type === 'boost' ? Sparkles : Megaphone;

  return (
    <Badge
      variant="default"
      style={{
        backgroundColor: 'var(--accent)',
        color: 'var(--accent-foreground)',
        fontWeight: 600,
        gap: '4px',
        display: 'inline-flex',
        alignItems: 'center',
      }}
    >
      <IconComponent size={12} />
      {label}
    </Badge>
  );
}
