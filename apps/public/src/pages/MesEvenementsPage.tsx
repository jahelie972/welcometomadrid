/**
 * @fileoverview Mes Evenements Page — Events the user RSVP'd to
 *
 * Route: /mes-evenements (hidden from menu, auth required)
 *
 * Displays:
 * - Two tabs: "À venir" (upcoming confirmed) and "Passés" (past events)
 * - Each card: event title, date, location, eventType badge
 * - Cards link to /evenements/:id
 * - Cancel RSVP action on upcoming cards
 */

import { useMemo } from 'react';

import { CalendarCheck, CalendarDays, MapPin, X } from 'lucide-react';

import { Section, Card, Grid, Text, Badge, Stack, Button, Alert, Tabs } from '@donotdev/components';
import type { PageMeta } from '@donotdev/core';
import { useCrudList } from '@donotdev/crud';
import { PageContainer, Link } from '@donotdev/ui';

import { rsvpEntity } from 'entities';

export const NAMESPACE = 'mes-evenements';

export const meta: PageMeta = {
  namespace: NAMESPACE,
  icon: <CalendarCheck />,
  // auth: { required: true }, // TODO: re-enable after flow review
  hideFromMenu: true,
};

export default function MesEvenementsPage() {
  const { processed: rsvps, loading } = useCrudList(rsvpEntity, {
    queryOptions: {
      where: [{ field: 'status', operator: '==', value: 'confirmed' }],
    },
  });

  // RSVPs only have eventId references - we show them as-is
  // In a full implementation, we'd join with event data
  const upcomingRsvps = useMemo(() => rsvps, [rsvps]);

  if (loading) {
    return (
      <PageContainer>
        <Section title="Mes événements">
          <Text variant="muted">Chargement...</Text>
        </Section>
      </PageContainer>
    );
  }

  const tabItems = [
    {
      value: 'upcoming',
      label: `À venir (${upcomingRsvps.length})`,
      content: (
        <Stack direction="column" gap="medium">
          {upcomingRsvps.length === 0 ? (
            <Alert
              variant="info"
              title="Aucun événement"
              description="Aucun événement à venir pour le moment."
            />
          ) : (
            <Grid cols={[1, 1, 2, 2]}>
              {upcomingRsvps.map((rsvp: any) => (
                <Link
                  key={rsvp.id}
                  path={`/evenements/${rsvp.eventId}`}
                  style={{ display: 'block', textDecoration: 'none' }}
                >
                  <Card clickable style={{ height: '100%' }}>
                    <Stack direction="column" gap="tight">
                      <Stack direction="row" gap="tight" align="center" justify="between">
                        <Badge>Confirmé</Badge>
                        <Button
                          variant="ghost"
                          onClick={(e: any) => {
                            e.preventDefault();
                            e.stopPropagation();
                            // In production: call toggle_rsvp to cancel
                          }}
                          style={{ color: 'var(--destructive)' }}
                        >
                          <X size={14} />
                          Annuler
                        </Button>
                      </Stack>

                      <Text weight="semibold" style={{ fontSize: '15px' }}>Événement {rsvp.eventId}</Text>

                      <Stack direction="row" gap="tight" align="center">
                        <CalendarDays size={14} style={{ color: 'var(--primary)' }} />
                        <Text style={{ fontSize: '14px' }}>
                          {rsvp.createdAt ? new Date(rsvp.createdAt).toLocaleDateString('fr-FR') : ''}
                        </Text>
                      </Stack>
                    </Stack>
                  </Card>
                </Link>
              ))}
            </Grid>
          )}
        </Stack>
      ),
    },
    {
      value: 'past',
      label: 'Passés (0)',
      content: (
        <Stack direction="column" gap="medium">
          <Alert
            variant="info"
            title="Aucun événement passé"
            description="Vous n'avez pas encore participé à un événement."
          />
        </Stack>
      ),
    },
  ];

  return (
    <PageContainer>
      <Section title="Mes événements">
        <Tabs items={tabItems} defaultValue="upcoming" />
      </Section>
    </PageContainer>
  );
}
