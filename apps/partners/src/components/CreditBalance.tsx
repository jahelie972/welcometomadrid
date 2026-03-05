/**
 * @fileoverview CreditBalance — Affichage du solde de crédits
 *
 * Composant compact affichant le solde de crédits avec une icône pièce.
 * Prévu pour s'intégrer dans le pied du sidebar ou dans les cartes KPI.
 */

import { Coins } from 'lucide-react';

import { Stack, Text } from '@donotdev/components';

export interface CreditBalanceProps {
  balance: number;
}

export function CreditBalance({ balance }: CreditBalanceProps) {
  return (
    <Stack direction="row" gap="tight" align="center">
      <Coins size={18} style={{ color: 'var(--warning)', flexShrink: 0 }} />
      <Text level="body" weight="semibold" style={{ fontSize: '1rem' }}>
        {balance.toLocaleString('fr-FR')}
      </Text>
      <Text level="small" variant="muted">
        crédits
      </Text>
    </Stack>
  );
}
