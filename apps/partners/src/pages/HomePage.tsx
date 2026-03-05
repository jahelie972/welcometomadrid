/**
 * @fileoverview Home Page — Partners landing page
 *
 * Public landing for partner businesses. Auth is handled by the framework header.
 * Authenticated users are redirected to /dashboard.
 */

import {
  Home,
  Users,
  TrendingUp,
  Star,
  CreditCard,
  BarChart3,
  Megaphone,
  Check,
  Shield,
  Zap,
  Eye,
} from 'lucide-react';

import {
  HeroSection,
  Section,
  Card,
  Grid,
  Stack,
  Text,
  Button,
  Separator,
  Badge,
} from '@donotdev/components';
import type { PageMeta } from '@donotdev/core';
import { PageContainer, useNavigate, useAuthSafe } from '@donotdev/ui';

export const NAMESPACE = 'home';

export const meta: PageMeta = {
  namespace: NAMESPACE,
  icon: <Home />,
};

export default function HomePage() {
  const user = useAuthSafe('user');
  const navigate = useNavigate();

  if (user) { navigate('/dashboard'); return null; }

  return (
    <PageContainer>
      {/* HERO */}
      <HeroSection
        title="Touchez les francophones de Madrid"
        subtitle="Rendez votre activité visible auprès de milliers de francophones qui s'installent à Madrid chaque année. Inscription gratuite jusqu'au 1er janvier 2027."
        variant="primary"
      />

      {/* AVANTAGES */}
      <Section title="Pourquoi rejoindre Welcome to Madrid ?">
        <Text variant="muted">Une plateforme pensée pour connecter les professionnels avec la communauté francophone de Madrid</Text>
        <Grid cols={[1, 2, 3, 3]}>
          <Card>
            <Stack direction="column" align="center" gap="medium" style={{ padding: '1rem 0' }}>
              <span style={{
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                width: 56, height: 56, borderRadius: '50%',
                background: 'var(--primary)', color: 'var(--primary-foreground)',
              }}>
                <Users size={28} />
              </span>
              <Text level="h2" align="center" style={{ fontSize: '1.1rem' }}>Visibilité ciblée</Text>
              <Text align="center" variant="muted">
                Votre fiche visible par des milliers de francophones qui cherchent des services de confiance à Madrid.
              </Text>
            </Stack>
          </Card>

          <Card>
            <Stack direction="column" align="center" gap="medium" style={{ padding: '1rem 0' }}>
              <span style={{
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                width: 56, height: 56, borderRadius: '50%',
                background: 'var(--primary)', color: 'var(--primary-foreground)',
              }}>
                <Star size={28} />
              </span>
              <Text level="h2" align="center" style={{ fontSize: '1.1rem' }}>Avis vérifiés</Text>
              <Text align="center" variant="muted">
                Collectez des avis de vrais clients francophones. Bâtissez votre réputation dans la communauté.
              </Text>
            </Stack>
          </Card>

          <Card>
            <Stack direction="column" align="center" gap="medium" style={{ padding: '1rem 0' }}>
              <span style={{
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                width: 56, height: 56, borderRadius: '50%',
                background: 'var(--primary)', color: 'var(--primary-foreground)',
              }}>
                <BarChart3 size={28} />
              </span>
              <Text level="h2" align="center" style={{ fontSize: '1.1rem' }}>Statistiques détaillées</Text>
              <Text align="center" variant="muted">
                Suivez vos vues, clics contact, et performances en temps réel depuis votre tableau de bord.
              </Text>
            </Stack>
          </Card>

          <Card>
            <Stack direction="column" align="center" gap="medium" style={{ padding: '1rem 0' }}>
              <span style={{
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                width: 56, height: 56, borderRadius: '50%',
                background: 'var(--primary)', color: 'var(--primary-foreground)',
              }}>
                <Megaphone size={28} />
              </span>
              <Text level="h2" align="center" style={{ fontSize: '1.1rem' }}>Bons plans et événements</Text>
              <Text align="center" variant="muted">
                Publiez des offres et des événements pour attirer de nouveaux clients directement depuis votre espace.
              </Text>
            </Stack>
          </Card>

          <Card>
            <Stack direction="column" align="center" gap="medium" style={{ padding: '1rem 0' }}>
              <span style={{
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                width: 56, height: 56, borderRadius: '50%',
                background: 'var(--primary)', color: 'var(--primary-foreground)',
              }}>
                <TrendingUp size={28} />
              </span>
              <Text level="h2" align="center" style={{ fontSize: '1.1rem' }}>Boosts de visibilité</Text>
              <Text align="center" variant="muted">
                Boostez votre position dans votre catégorie ou lancez des campagnes push ciblées.
              </Text>
            </Stack>
          </Card>

          <Card>
            <Stack direction="column" align="center" gap="medium" style={{ padding: '1rem 0' }}>
              <span style={{
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                width: 56, height: 56, borderRadius: '50%',
                background: 'var(--primary)', color: 'var(--primary-foreground)',
              }}>
                <CreditCard size={28} />
              </span>
              <Text level="h2" align="center" style={{ fontSize: '1.1rem' }}>Tarifs transparents</Text>
              <Text align="center" variant="muted">
                Inscription gratuite jusqu'au 1er janvier 2027. Vous ne payez que les boosts que vous choisissez.
              </Text>
            </Stack>
          </Card>
        </Grid>
      </Section>

      {/* COMMENT CA MARCHE */}
      <Section title="Comment ça marche" tone="muted">
        <Text variant="muted">3 étapes simples pour être visible auprès de la communauté</Text>
        <Grid cols={[1, 1, 3, 3]}>
          <Card>
            <Stack direction="column" align="center" gap="medium" style={{ padding: '1rem 0' }}>
              <span style={{
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                width: 48, height: 48, borderRadius: '50%',
                background: 'var(--primary)', color: 'var(--primary-foreground)',
                fontSize: '1.25rem', fontWeight: 700,
              }}>
                1
              </span>
              <Text level="h2" align="center" style={{ fontSize: '1.1rem' }}>Créez votre compte</Text>
              <Text align="center" variant="muted">
                Inscrivez-vous gratuitement et complétez votre profil en quelques minutes. Aucune carte bancaire requise.
              </Text>
            </Stack>
          </Card>

          <Card>
            <Stack direction="column" align="center" gap="medium" style={{ padding: '1rem 0' }}>
              <span style={{
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                width: 48, height: 48, borderRadius: '50%',
                background: 'var(--primary)', color: 'var(--primary-foreground)',
                fontSize: '1.25rem', fontWeight: 700,
              }}>
                2
              </span>
              <Text level="h2" align="center" style={{ fontSize: '1.1rem' }}>Construisez votre fiche</Text>
              <Text align="center" variant="muted">
                Ajoutez vos informations, photos, zones d'intervention et services. Notre équipe valide votre fiche sous 48h.
              </Text>
            </Stack>
          </Card>

          <Card>
            <Stack direction="column" align="center" gap="medium" style={{ padding: '1rem 0' }}>
              <span style={{
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                width: 48, height: 48, borderRadius: '50%',
                background: 'var(--primary)', color: 'var(--primary-foreground)',
                fontSize: '1.25rem', fontWeight: 700,
              }}>
                3
              </span>
              <Text level="h2" align="center" style={{ fontSize: '1.1rem' }}>Recevez des contacts</Text>
              <Text align="center" variant="muted">
                Les francophones vous trouvent, consultent vos avis, et vous contactent directement par WhatsApp ou email.
              </Text>
            </Stack>
          </Card>
        </Grid>
      </Section>

      {/* TARIFS */}
      <Section title="Tarifs" align="center">
        <Text variant="muted">Gratuit pour commencer, évolutif selon vos besoins</Text>
        <Grid cols={[1, 1, 2, 2]}>
          <Card style={{ border: '1px solid var(--border)' }}>
            <Stack gap="medium" style={{ padding: '0.5rem 0' }}>
              <Badge variant="outline">Starter</Badge>
              <Text level="h2" weight="bold" style={{ fontSize: '2rem' }}>
                39 EUR<Text level="small" variant="muted"> / mois</Text>
              </Text>
              <Text level="small" variant="muted">À partir du 1er janvier 2027</Text>
              <Separator />
              <Stack gap="tight">
                <Stack direction="row" gap="tight" align="center">
                  <Check size={16} style={{ color: 'var(--success)' }} />
                  <Text level="body">Fiche partenaire complète</Text>
                </Stack>
                <Stack direction="row" gap="tight" align="center">
                  <Check size={16} style={{ color: 'var(--success)' }} />
                  <Text level="body">Statistiques de base</Text>
                </Stack>
                <Stack direction="row" gap="tight" align="center">
                  <Check size={16} style={{ color: 'var(--success)' }} />
                  <Text level="body">Publication de bons plans</Text>
                </Stack>
                <Stack direction="row" gap="tight" align="center">
                  <Check size={16} style={{ color: 'var(--success)' }} />
                  <Text level="body">Publication d'événements</Text>
                </Stack>
                <Stack direction="row" gap="tight" align="center">
                  <Check size={16} style={{ color: 'var(--success)' }} />
                  <Text level="body">2 crédits / mois inclus</Text>
                </Stack>
              </Stack>
              <Button variant="outline" fullWidth>Bientôt disponible</Button>
            </Stack>
          </Card>

          <Card style={{ border: '2px solid var(--primary)' }} elevated>
            <Stack gap="medium" style={{ padding: '0.5rem 0' }}>
              <Badge variant="default">Pro</Badge>
              <Text level="h2" weight="bold" style={{ fontSize: '2rem' }}>
                89 EUR<Text level="small" variant="muted"> / mois</Text>
              </Text>
              <Text level="small" variant="muted">À partir du 1er janvier 2027</Text>
              <Separator />
              <Stack gap="tight">
                <Stack direction="row" gap="tight" align="center">
                  <Check size={16} style={{ color: 'var(--success)' }} />
                  <Text level="body">Tout Starter +</Text>
                </Stack>
                <Stack direction="row" gap="tight" align="center">
                  <Check size={16} style={{ color: 'var(--success)' }} />
                  <Text level="body">Statistiques avancées</Text>
                </Stack>
                <Stack direction="row" gap="tight" align="center">
                  <Check size={16} style={{ color: 'var(--success)' }} />
                  <Text level="body">Priorité dans les résultats</Text>
                </Stack>
                <Stack direction="row" gap="tight" align="center">
                  <Check size={16} style={{ color: 'var(--success)' }} />
                  <Text level="body">Badge "Partenaire Pro"</Text>
                </Stack>
                <Stack direction="row" gap="tight" align="center">
                  <Check size={16} style={{ color: 'var(--success)' }} />
                  <Text level="body">Support prioritaire</Text>
                </Stack>
                <Stack direction="row" gap="tight" align="center">
                  <Check size={16} style={{ color: 'var(--success)' }} />
                  <Text level="body">5 crédits / mois inclus</Text>
                </Stack>
              </Stack>
              <Button variant="primary" fullWidth>Bientôt disponible</Button>
            </Stack>
          </Card>
        </Grid>

        <Card variant="primary" style={{ marginTop: '1.5rem', textAlign: 'center' }}>
          <Stack align="center" gap="tight" style={{ padding: '0.5rem 0' }}>
            <Stack direction="row" gap="tight" align="center" justify="center">
              <Zap size={20} />
              <Text level="h2" style={{ color: 'var(--primary-foreground)' }}>Gratuit jusqu'au 1er janvier 2027</Text>
            </Stack>
            <Text style={{ color: 'var(--primary-foreground)', opacity: 0.9 }}>
              Toutes les fonctionnalités incluses. Aucune carte bancaire requise.
            </Text>
          </Stack>
        </Card>
      </Section>

      {/* CONFIANCE */}
      <Section tone="muted">
        <Stack align="center" gap="medium" style={{ padding: '1rem 0' }}>
          <Stack direction="row" gap="medium" align="center" justify="center">
            <Shield size={24} style={{ color: 'var(--primary)' }} />
            <Eye size={24} style={{ color: 'var(--primary)' }} />
          </Stack>
          <Text level="h2" align="center">Sécurité et transparence</Text>
          <Text variant="muted" align="center" style={{ maxWidth: 600 }}>
            Vos données sont protégées et conformes au RGPD. Aucun frais caché. Vous gardez le contrôle de votre fiche à tout moment.
          </Text>
        </Stack>
      </Section>
    </PageContainer>
  );
}
