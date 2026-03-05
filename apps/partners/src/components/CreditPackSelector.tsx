/**
 * @fileoverview CreditPackSelector — Sélection de packs de crédits
 *
 * Affiche 3 cartes de packs de crédits avec prix et recommandation.
 * Small (5 crédits / 40 EUR), Medium (10 / 70 EUR), Large (20 / 120 EUR).
 * Le pack Medium est mis en avant comme recommandé.
 */

import { Coins, Zap, Crown } from 'lucide-react';

import { Card, Grid, Stack, Text, Button, Badge } from '@donotdev/components';

export interface CreditPackSelectorProps {
  onSelect: (packId: 'small' | 'medium' | 'large') => void;
}

const packs = [
  {
    id: 'small' as const,
    name: 'Essentiel',
    credits: 5,
    price: 40,
    pricePerCredit: 8,
    icon: Coins,
    recommended: false,
    badge: null,
    buttonVariant: 'outline' as const,
  },
  {
    id: 'medium' as const,
    name: 'Populaire',
    credits: 10,
    price: 70,
    pricePerCredit: 7,
    icon: Zap,
    recommended: true,
    badge: 'Recommandé',
    buttonVariant: 'primary' as const,
  },
  {
    id: 'large' as const,
    name: 'Premium',
    credits: 20,
    price: 120,
    pricePerCredit: 6,
    icon: Crown,
    recommended: false,
    badge: 'Meilleur prix',
    buttonVariant: 'outline' as const,
  },
] as const;

export function CreditPackSelector({ onSelect }: CreditPackSelectorProps) {
  return (
    <Grid cols={[1, 1, 3, 3]}>
      {packs.map((pack) => {
        const Icon = pack.icon;
        return (
          <Card
            key={pack.id}
            elevated={pack.recommended}
            style={pack.recommended ? {
              border: '2px solid var(--primary)',
              position: 'relative',
            } : undefined}
          >
            <Stack align="center" gap="medium" style={{ padding: '0.5rem 0' }}>
              {pack.badge && (
                <Badge variant={pack.recommended ? 'default' : 'outline'}>
                  {pack.badge}
                </Badge>
              )}
              <Icon size={32} style={{ color: pack.recommended ? 'var(--primary)' : 'var(--muted-foreground)' }} />
              <Text level="h2" style={{ fontSize: '1.5rem' }}>
                {pack.credits} crédits
              </Text>
              <Stack align="center" gap="tight">
                <Text level="body" weight="bold" style={{ fontSize: '1.75rem' }}>
                  {pack.price} EUR
                </Text>
                <Text level="small" variant="muted">
                  {pack.pricePerCredit} EUR par crédit
                </Text>
              </Stack>
              <Button
                variant={pack.buttonVariant}
                fullWidth
                onClick={() => onSelect(pack.id)}
              >
                Acheter le pack {pack.name}
              </Button>
            </Stack>
          </Card>
        );
      })}
    </Grid>
  );
}
