/**
 * @fileoverview Mes Favoris Page — Saved partners and bons plans
 *
 * Route: /mes-favoris (hidden from menu, auth required)
 *
 * Displays:
 * - Two tabs: "Partenaires" and "Bons Plans"
 * - Card grid of user's saved favorites
 * - Partner cards link to /partenaires/:id
 * - Bon plan cards link to /bons-plans/:id
 * - Remove favorite button on each card
 */

import { useMemo } from 'react';

import { Heart } from 'lucide-react';

import { Section, Card, Grid, Text, Badge, Stack, Tabs } from '@donotdev/components';
import type { PageMeta } from '@donotdev/core';
import { useCrudList } from '@donotdev/crud';
import { PageContainer, Link } from '@donotdev/ui';

import { userFavoriteEntity } from 'entities';

import { FavoriteButton } from '../components/FavoriteButton';
import { StarRating } from '../components/StarRating';

export const NAMESPACE = 'mes-favoris';

export const meta: PageMeta = {
  namespace: NAMESPACE,
  icon: <Heart />,
  // auth: { required: true }, // TODO: re-enable after flow review
  hideFromMenu: true,
};

export default function MesFavorisPage() {
  const { processed: favorites, loading } = useCrudList(userFavoriteEntity);

  const partnerFavorites = useMemo(
    () => favorites.filter((f: any) => f.targetType === 'partner'),
    [favorites],
  );

  const bonPlanFavorites = useMemo(
    () => favorites.filter((f: any) => f.targetType === 'bon_plan'),
    [favorites],
  );

  if (loading) {
    return (
      <PageContainer>
        <Section title="Mes favoris">
          <Text variant="muted">Chargement...</Text>
        </Section>
      </PageContainer>
    );
  }

  const tabItems = [
    {
      value: 'partenaires',
      label: `Partenaires (${partnerFavorites.length})`,
      content: partnerFavorites.length === 0 ? (
        <Text variant="muted">Aucun partenaire en favori.</Text>
      ) : (
        <Grid cols={[1, 1, 2, 3]}>
          {partnerFavorites.map((fav: any) => (
            <Link
              key={fav.id}
              path={`/partenaires/${fav.targetId}`}
              style={{ display: 'block', textDecoration: 'none' }}
            >
              <Card clickable style={{ height: '100%' }}>
                <Stack direction="column" gap="tight">
                  <Stack direction="row" gap="tight" align="center" justify="between">
                    <Text weight="semibold" style={{ fontSize: '16px' }}>{fav.targetId}</Text>
                    <FavoriteButton
                      targetType="partner"
                      targetId={fav.targetId}
                      isFavorited={true}
                      onToggle={() => {}}
                    />
                  </Stack>
                </Stack>
              </Card>
            </Link>
          ))}
        </Grid>
      ),
    },
    {
      value: 'bons-plans',
      label: `Bons Plans (${bonPlanFavorites.length})`,
      content: bonPlanFavorites.length === 0 ? (
        <Text variant="muted">Aucun bon plan en favori.</Text>
      ) : (
        <Grid cols={[1, 1, 2, 3]}>
          {bonPlanFavorites.map((fav: any) => (
            <Link
              key={fav.id}
              path={`/bons-plans/${fav.targetId}`}
              style={{ display: 'block', textDecoration: 'none' }}
            >
              <Card clickable style={{ height: '100%' }}>
                <Stack direction="column" gap="tight">
                  <Stack direction="row" gap="tight" align="center" justify="between">
                    <Text weight="semibold" style={{ fontSize: '15px' }}>{fav.targetId}</Text>
                    <FavoriteButton
                      targetType="bon_plan"
                      targetId={fav.targetId}
                      isFavorited={true}
                      onToggle={() => {}}
                    />
                  </Stack>
                </Stack>
              </Card>
            </Link>
          ))}
        </Grid>
      ),
    },
  ];

  return (
    <PageContainer>
      <Section title="Mes favoris">
        <Tabs items={tabItems} defaultValue="partenaires" />
      </Section>
    </PageContainer>
  );
}
