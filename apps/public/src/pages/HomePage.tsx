/**
 * @fileoverview Home Page — Landing page for Welcome to Madrid
 *
 * Main landing page with:
 * - Hero banner "Bienvenue à Madrid"
 * - 4 feature cards (Quartiers, Services, Bons Plans, Communauté)
 * - "Comment ça marche" 3-step section
 * - Stats / social proof
 * - Final CTA to sign up
 */

import {
  Home,
  MapPin,
  Briefcase,
  Tag,
  Users,
  UserPlus,
  Search,
  ClipboardCheck,
} from 'lucide-react';

import { HeroSection, Section, Card, Grid, Text, Stack, Button, Roadmap } from '@donotdev/components';
import type { RoadmapStep } from '@donotdev/components';
import type { PageMeta } from '@donotdev/core';
import { PageContainer, Link, FeatureCard } from '@donotdev/ui';

export const NAMESPACE = 'home';

export const meta: PageMeta = {
  namespace: NAMESPACE,
  icon: <Home />,
};

export default function HomePage() {
  return (
    <PageContainer>
      {/* ================================================================ */}
      {/* HERO SECTION                                                     */}
      {/* ================================================================ */}
      <HeroSection
        title="Bienvenue à Madrid"
        subtitle="La plateforme tout-en-un pour les francophones qui s'installent à Madrid. Quartiers, services, checklists, communauté."
        variant="primary"
      >
        <Stack direction="row" gap="medium">
          <Link path="/mon-plan">
            <Button variant="default">
              Commencer
            </Button>
          </Link>
          <Link path="/quartiers">
            <Button variant="outline">
              Découvrir les quartiers
            </Button>
          </Link>
        </Stack>
      </HeroSection>

      {/* ================================================================ */}
      {/* FEATURE CARDS — 4 value propositions                             */}
      {/* ================================================================ */}
      <Section title="Tout ce qu'il vous faut">
        <Grid cols={[1, 2, 2, 4]}>
          <FeatureCard
            icon={<MapPin />}
            title="Quartiers"
            subtitle="Trouvez votre quartier idéal"
            content="25 quartiers analysés : ambiance, loyers, scores, commodités."
            href="/quartiers"
            elevated
            clickable
          />
          <FeatureCard
            icon={<Briefcase />}
            title="Services"
            subtitle="Prestataires de confiance"
            content="Déménagement, logement, internet, santé... Des pros francophones vérifiés."
            href="/services"
            elevated
            clickable
          />
          <FeatureCard
            icon={<Tag />}
            title="Bons Plans"
            subtitle="Offres exclusives"
            content="Réductions et offres négociées pour faciliter votre installation."
            href="/bons-plans"
            elevated
            clickable
          />
          <FeatureCard
            icon={<Users />}
            title="Communauté"
            subtitle="Rencontrez des francophones"
            content="Apéros, networking, activités : rejoignez les francophones de Madrid."
            href="/evenements"
            elevated
            clickable
          />
        </Grid>
      </Section>

      {/* ================================================================ */}
      {/* COMMENT CA MARCHE — 3 steps                                      */}
      {/* ================================================================ */}
      <Section title="3 étapes pour s'installer sereinement" tone="muted">
        <Roadmap
          steps={[
            {
              phase: 'Étape 1',
              icon: UserPlus,
              title: 'Créez votre profil',
              subtitle: 'Inscrivez-vous en 30 secondes avec Google ou Apple. Indiquez votre situation et vos besoins.',
            },
            {
              phase: 'Étape 2',
              icon: Search,
              title: 'Explorez et planifiez',
              subtitle: 'Parcourez les quartiers, découvrez les services et trouvez les meilleurs bons plans.',
            },
            {
              phase: 'Étape 3',
              icon: ClipboardCheck,
              title: 'Suivez votre plan',
              subtitle: 'Votre checklist personnalisée vous guide étape par étape dans votre installation.',
            },
          ] satisfies RoadmapStep[]}
          layout="horizontal"
        />
      </Section>

      {/* ================================================================ */}
      {/* STATS / SOCIAL PROOF                                             */}
      {/* ================================================================ */}
      <Section title="Ils nous font confiance" align="center">
        <Grid cols={[2, 2, 4, 4]}>
          <Card>
            <Stack direction="column" align="center">
              <Text level="h2">25</Text>
              <Text variant="muted">Quartiers analysés</Text>
            </Stack>
          </Card>
          <Card>
            <Stack direction="column" align="center">
              <Text level="h2">50+</Text>
              <Text variant="muted">Partenaires vérifiés</Text>
            </Stack>
          </Card>
          <Card>
            <Stack direction="column" align="center">
              <Text level="h2">100+</Text>
              <Text variant="muted">Bons plans actifs</Text>
            </Stack>
          </Card>
          <Card>
            <Stack direction="column" align="center">
              <Text level="h2">500+</Text>
              <Text variant="muted">Francophones accompagnés</Text>
            </Stack>
          </Card>
        </Grid>
      </Section>

      {/* ================================================================ */}
      {/* FINAL CTA                                                        */}
      {/* ================================================================ */}
      <Section title="Prêt à vous installer à Madrid ?" align="center" tone="muted">
        <Stack direction="column" align="center" gap="large">
          <Text>Rejoignez la communauté et simplifiez votre installation avec un plan personnalisé.</Text>
          <Link path="/mon-plan">
            <Button variant="default">
              Créer mon compte gratuitement
            </Button>
          </Link>
        </Stack>
      </Section>
    </PageContainer>
  );
}
