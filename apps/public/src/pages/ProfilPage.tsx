/**
 * @fileoverview Profil Page — User profile display and edit
 *
 * Route: /profil (hidden from menu, auth required)
 *
 * Displays:
 * - Avatar, displayName, email (read-only from auth)
 * - Editable fields: situation, arrivalDate, budget, workArea, children, pets, status
 * - Quick links to favorites, events, plan
 * - Sign out button
 */

import { User, Heart, CalendarCheck, ClipboardCheck, LogOut, ArrowRight, Mail } from 'lucide-react';

import { Section, Card, Grid, Text, Badge, Stack, Button, Avatar, Separator, DescriptionList } from '@donotdev/components';
import type { PageMeta } from '@donotdev/core';
import { PageContainer, Link } from '@donotdev/ui';

export const NAMESPACE = 'profil';

export const meta: PageMeta = {
  namespace: NAMESPACE,
  icon: <User />,
  // auth: { required: true }, // TODO: re-enable after flow review
  hideFromMenu: true,
};

const PROFILE = {
  displayName: 'Marie Dupont',
  email: 'marie.dupont@gmail.com',
  avatarFallback: 'MD',
  situation: 'Couple',
  arrivalDate: '15 mars 2026',
  budgetMin: '800 EUR',
  budgetMax: '1 500 EUR',
  workArea: 'Salamanca',
  hasChildren: false,
  childrenAges: '',
  hasPets: true,
  petDetail: '1 chat',
  status: 'Salarié',
};

const QUICK_LINKS = [
  { path: '/mon-plan', icon: ClipboardCheck, title: 'Mon plan', description: 'Voir mes checklists' },
  { path: '/mes-favoris', icon: Heart, title: 'Mes favoris', description: 'Partenaires et bons plans sauvegardés' },
  { path: '/mes-evenements', icon: CalendarCheck, title: 'Mes événements', description: 'Événements auxquels je participe' },
];

export default function ProfilPage() {
  return (
    <PageContainer>
      {/* Profile header */}
      <Section>
        <Card>
          <Stack direction="row" gap="large" align="center" wrap="wrap">
            <Avatar fallback={PROFILE.avatarFallback} />
            <Stack direction="column" gap="tight" style={{ flex: 1 }}>
              <Text level="h2" style={{ fontSize: '22px' }}>{PROFILE.displayName}</Text>
              <Stack direction="row" gap="tight" align="center">
                <Mail size={14} style={{ color: 'var(--muted-foreground)' }} />
                <Text variant="muted" style={{ fontSize: '14px' }}>{PROFILE.email}</Text>
              </Stack>
              <Badge style={{ alignSelf: 'flex-start' }}>Compte actif</Badge>
            </Stack>
          </Stack>
        </Card>
      </Section>

      {/* Profile info */}
      <Section title="Informations personnelles">
        <Card>
          <DescriptionList
            items={[
              { label: 'Situation', value: PROFILE.situation },
              { label: 'Date d\'arrivée', value: PROFILE.arrivalDate },
              { label: 'Budget logement', value: `${PROFILE.budgetMin} - ${PROFILE.budgetMax} / mois` },
              { label: 'Zone de travail', value: PROFILE.workArea },
              { label: 'Enfants', value: PROFILE.hasChildren ? `Oui (${PROFILE.childrenAges})` : 'Non' },
              { label: 'Animaux', value: PROFILE.hasPets ? `Oui (${PROFILE.petDetail})` : 'Non' },
              { label: 'Statut professionnel', value: PROFILE.status },
            ]}
          />
        </Card>

        <Button variant="default" style={{ alignSelf: 'flex-start' }}>
          Modifier mes informations
        </Button>
      </Section>

      <Separator />

      {/* Quick links */}
      <Section title="Mon espace">
        <Grid cols={[1, 1, 3, 3]}>
          {QUICK_LINKS.map((link) => {
            const IconComponent = link.icon;
            return (
              <Link key={link.path} path={link.path} style={{ display: 'block', textDecoration: 'none' }}>
                <Card clickable style={{ height: '100%' }}>
                  <Stack direction="row" gap="medium" align="center">
                    <div
                      style={{
                        width: '44px',
                        height: '44px',
                        borderRadius: '50%',
                        backgroundColor: 'var(--secondary)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      <IconComponent size={20} style={{ color: 'var(--primary)' }} />
                    </div>
                    <Stack direction="column" style={{ flex: 1 }}>
                      <Text weight="semibold">{link.title}</Text>
                      <Text variant="muted" style={{ fontSize: '13px' }}>{link.description}</Text>
                    </Stack>
                    <ArrowRight size={16} style={{ color: 'var(--muted-foreground)' }} />
                  </Stack>
                </Card>
              </Link>
            );
          })}
        </Grid>
      </Section>

      <Separator />

      {/* Sign out */}
      <Section>
        <Button
          variant="outline"
          style={{ color: 'var(--destructive)', borderColor: 'var(--destructive)' }}
        >
          <LogOut size={16} />
          Se déconnecter
        </Button>
      </Section>
    </PageContainer>
  );
}
