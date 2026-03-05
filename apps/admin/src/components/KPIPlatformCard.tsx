/**
 * @fileoverview KPIPlatformCard — Carte KPI plateforme
 * @description Affiche une valeur avec indicateur de tendance
 */

import type { ReactNode } from 'react';

import { Card, Stack, Text } from '@donotdev/components';

interface KPIPlatformCardProps {
  label: string;
  value: string | number;
  previousValue?: string | number;
  icon?: ReactNode;
  trend?: 'up' | 'down' | 'stable';
}

export default function KPIPlatformCard({
  label,
  value,
  previousValue,
  icon,
  trend,
}: KPIPlatformCardProps) {
  const trendColor =
    trend === 'up'
      ? 'var(--success)'
      : trend === 'down'
        ? 'var(--destructive)'
        : 'var(--muted-foreground)';

  const trendSymbol =
    trend === 'up' ? '+' : trend === 'down' ? '-' : '';

  const trendArrow =
    trend === 'up' ? '\u2191' : trend === 'down' ? '\u2193' : '\u2192';

  let percentChange = '';
  if (previousValue !== undefined && Number(previousValue) > 0) {
    const diff = ((Number(value) - Number(previousValue)) / Number(previousValue)) * 100;
    percentChange = `${trendSymbol}${Math.abs(diff).toFixed(1)}%`;
  }

  return (
    <Card variant="outline">
      <Stack gap="tight">
        <Stack direction="row" justify="between" align="center">
          <Text level="small" variant="muted">
            {label}
          </Text>
          {icon && (
            <span style={{ color: 'var(--primary)', opacity: 0.7 }}>
              {icon}
            </span>
          )}
        </Stack>
        <Text level="h2" weight="bold" style={{ fontSize: '1.75rem', lineHeight: 1.2 }}>
          {value}
        </Text>
        {(trend || previousValue !== undefined) && (
          <Stack direction="row" gap="tight" align="center">
            <Text
              level="small"
              weight="semibold"
              style={{ color: trendColor }}
            >
              {trendArrow} {percentChange}
            </Text>
            {previousValue !== undefined && (
              <Text level="small" variant="muted">
                vs {previousValue} précédent
              </Text>
            )}
          </Stack>
        )}
      </Stack>
    </Card>
  );
}
