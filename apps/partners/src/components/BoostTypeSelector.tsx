/**
 * @fileoverview BoostTypeSelector — Sélection du type de boost
 *
 * Affiche deux cartes : Boost de catégorie (3 crédits) et Campagne push (5 crédits).
 * Les cartes sont désactivées si le solde de crédits est insuffisant.
 */

import { ArrowUpCircle, Bell } from 'lucide-react';

import { Card, Grid, Stack, Text, Button, Badge } from '@donotdev/components';

export type BoostType = 'category_boost' | 'push_campaign';

export interface BoostTypeSelectorProps {
  onSelect: (type: BoostType) => void;
  creditBalance: number;
}

const boostTypes = [
  {
    type: 'category_boost' as const,
    name: 'Boost de catégorie',
    description: 'Votre fiche remonte en tête de votre catégorie pendant 7 jours. Activation immédiate après achat.',
    cost: 3,
    icon: ArrowUpCircle,
    badge: 'Instantané',
    badgeVariant: 'default' as const,
    details: [
      'Durée : 7 jours',
      'Activation : immédiate',
      'Visible dans la liste de votre catégorie',
    ],
  },
  {
    type: 'push_campaign' as const,
    name: 'Campagne push',
    description: "Envoyez une notification ciblée aux francophones correspondant à vos critères. Validée par l'équipe avant envoi.",
    cost: 5,
    icon: Bell,
    badge: 'Validation requise',
    badgeVariant: 'warning' as const,
    details: [
      'Ciblage : zones, catégories, profils',
      "Validation par l'équipe W2M",
      'Envoi sous 24h après approbation',
    ],
  },
] as const;

export function BoostTypeSelector({ onSelect, creditBalance }: BoostTypeSelectorProps) {
  return (
    <Grid cols={[1, 1, 2, 2]}>
      {boostTypes.map((boost) => {
        const Icon = boost.icon;
        const insufficientCredits = creditBalance < boost.cost;

        return (
          <Card
            key={boost.type}
            style={{
              opacity: insufficientCredits ? 0.55 : 1,
              position: 'relative',
            }}
          >
            <Stack gap="medium" style={{ padding: '0.25rem 0' }}>
              <Stack direction="row" gap="tight" align="center" justify="between">
                <Icon size={28} style={{ color: insufficientCredits ? 'var(--muted-foreground)' : 'var(--primary)' }} />
                <Badge variant={boost.badgeVariant}>{boost.badge}</Badge>
              </Stack>

              <Text level="h2" style={{ fontSize: '1.1rem' }}>
                {boost.name}
              </Text>

              <Text level="body" variant="muted">
                {boost.description}
              </Text>

              <Stack gap="tight">
                {boost.details.map((detail, idx) => (
                  <Text key={idx} level="small" variant="muted">
                    {detail}
                  </Text>
                ))}
              </Stack>

              <Stack direction="row" gap="tight" align="center" justify="between">
                <Text level="body" weight="bold">
                  {boost.cost} crédits
                </Text>
                {insufficientCredits ? (
                  <Badge variant="destructive">Crédits insuffisants</Badge>
                ) : (
                  <Button
                    variant="primary"
                    onClick={() => onSelect(boost.type)}
                  >
                    Sélectionner
                  </Button>
                )}
              </Stack>
            </Stack>
          </Card>
        );
      })}
    </Grid>
  );
}
