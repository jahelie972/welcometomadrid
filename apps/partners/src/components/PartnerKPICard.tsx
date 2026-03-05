/**
 * @fileoverview PartnerKPICard — Carte KPI avec métrique, label et tendance
 *
 * Affiche un indicateur clé de performance avec une valeur principale,
 * un label descriptif, une tendance (hausse/baisse/stable) et une icône.
 */

import type { ReactNode } from 'react';

import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

import { Card, Stack, Text } from '@donotdev/components';

export interface PartnerKPICardProps {
  label: string;
  value: string | number;
  trend: 'up' | 'down' | 'flat';
  trendValue: string;
  icon: ReactNode;
}

const trendConfig = {
  up: {
    icon: TrendingUp,
    color: 'var(--success)',
    prefix: '+',
  },
  down: {
    icon: TrendingDown,
    color: 'var(--destructive)',
    prefix: '',
  },
  flat: {
    icon: Minus,
    color: 'var(--muted-foreground)',
    prefix: '',
  },
};

export function PartnerKPICard({ label, value, trend, trendValue, icon }: PartnerKPICardProps) {
  const trendInfo = trendConfig[trend];
  const TrendIcon = trendInfo.icon;

  return (
    <Card>
      <Stack gap="tight">
        <Stack direction="row" gap="tight" align="center" justify="between">
          <Text level="small" variant="muted" weight="medium" style={{ textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            {label}
          </Text>
          <span style={{ color: 'var(--muted-foreground)', opacity: 0.6 }}>
            {icon}
          </span>
        </Stack>
        <Text level="h2" weight="bold" style={{ fontSize: '1.75rem', lineHeight: 1.2 }}>
          {typeof value === 'number' ? value.toLocaleString('fr-FR') : value}
        </Text>
        <Stack direction="row" gap="none" align="center">
          <TrendIcon size={14} style={{ color: trendInfo.color }} />
          <Text level="small" weight="medium" style={{ color: trendInfo.color }}>
            {trendInfo.prefix}{trendValue}
          </Text>
          <Text level="small" variant="muted">
            vs mois précédent
          </Text>
        </Stack>
      </Stack>
    </Card>
  );
}
