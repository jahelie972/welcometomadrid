/**
 * @fileoverview ParametresPage — Paramètres du compte partenaire
 *
 * Sections : compte, notifications, abonnement, zone de danger.
 */

import {
  Settings,
  Bell,
  CreditCard,
  Lock,
  Mail,
  Check,
  LogOut,
  Trash2,
  Shield,
} from 'lucide-react';

import {
  Section,
  Card,
  Grid,
  Stack,
  Text,
  Button,
  Alert,
  Badge,
  Separator,
  Input,
  Select,
  Checkbox,
} from '@donotdev/components';
import type { PageMeta } from '@donotdev/core';
import { PageContainer, Link } from '@donotdev/ui';

export const NAMESPACE = 'settings';

export const meta: PageMeta = {
  namespace: NAMESPACE,
  icon: <Settings />,
  route: '/parametres',
  // auth: true,
};

export default function ParametresPage() {
  return (
    <PageContainer>
      {/* En-tête */}
      <Section>
        <Stack gap="tight">
          <Text level="h2" style={{ fontSize: '1.5rem' }}>Paramètres</Text>
        </Stack>
      </Section>

      <Separator />

      {/* Section Compte */}
      <Section title="Compte">
        <Grid cols={[1, 1, 2, 2]}>
          <Card title="Adresse email" icon={<Mail size={18} />}>
            <Stack gap="medium">
              <Input
                label="Email"
                value="partenaire@exemple.com"
                disabled
                icon={<Mail size={16} />}
              />
              <Stack direction="row" gap="tight" align="center">
                <Badge variant="success">
                  <Check size={12} />
                  Vérifié
                </Badge>
                <Text level="small" variant="muted">
                  L'email est lié à votre compte et ne peut pas être modifié ici.
                </Text>
              </Stack>
            </Stack>
          </Card>

          <Card title="Mot de passe" icon={<Lock size={18} />}>
            <Stack gap="medium">
              <Input
                label="Mot de passe actuel"
                type="password"
                placeholder="Votre mot de passe actuel"
                icon={<Lock size={16} />}
              />
              <Input
                label="Nouveau mot de passe"
                type="password"
                placeholder="Minimum 8 caractères"
                icon={<Lock size={16} />}
              />
              <Input
                label="Confirmer le nouveau mot de passe"
                type="password"
                placeholder="Confirmez votre nouveau mot de passe"
                icon={<Lock size={16} />}
              />
              <Button variant="primary">
                <Lock size={14} />
                Changer le mot de passe
              </Button>
            </Stack>
          </Card>
        </Grid>
      </Section>

      <Separator />

      {/* Section Notifications */}
      <Section title="Notifications">
        <Card>
          <Stack gap="medium">
            <Stack direction="row" gap="medium" align="center" justify="between">
              <Stack gap="tight">
                <Text level="body" weight="semibold">Nouveaux avis</Text>
                <Text level="small" variant="muted">Recevoir un email pour chaque nouvel avis publié sur votre fiche.</Text>
              </Stack>
              <Checkbox checked onCheckedChange={() => {}} />
            </Stack>

            <Separator />

            <Stack direction="row" gap="medium" align="center" justify="between">
              <Stack gap="tight">
                <Text level="body" weight="semibold">Statut des campagnes</Text>
                <Text level="small" variant="muted">Recevoir un email lors d'un changement de statut de vos boosts et campagnes push.</Text>
              </Stack>
              <Checkbox checked onCheckedChange={() => {}} />
            </Stack>

            <Separator />

            <Stack direction="row" gap="medium" align="center" justify="between">
              <Stack gap="tight">
                <Text level="body" weight="semibold">Rapport hebdomadaire</Text>
                <Text level="small" variant="muted">Recevoir un résumé hebdomadaire de vos performances (vues, clics, avis).</Text>
              </Stack>
              <Checkbox onCheckedChange={() => {}} />
            </Stack>

            <Separator />

            <Stack direction="row" gap="medium" align="center" justify="between">
              <Stack gap="tight">
                <Text level="body" weight="semibold">Nouvelles fonctionnalités</Text>
                <Text level="small" variant="muted">Être informé des nouvelles fonctionnalités et mises à jour de la plateforme.</Text>
              </Stack>
              <Checkbox checked onCheckedChange={() => {}} />
            </Stack>
          </Stack>
        </Card>
      </Section>

      <Separator />

      {/* Section Langue */}
      <Section title="Langue">
        <Card>
          <Stack gap="medium">
            <Select
              label="Langue"
              value="fr"
              options={[
                { value: 'fr', label: 'Français' },
                { value: 'en', label: 'English' },
                { value: 'es', label: 'Español' },
              ]}
              onValueChange={() => {}}
            />
            <Text level="small" variant="muted">
              Le changement de langue sera appliqué immédiatement sur l'ensemble de l'interface.
            </Text>
          </Stack>
        </Card>
      </Section>

      <Separator />

      {/* Section Abonnement */}
      <Section title="Abonnement">
        <Card>
          <Stack gap="medium">
            <Stack direction="row" gap="medium" align="center" justify="between">
              <Stack direction="row" gap="tight" align="center">
                <CreditCard size={24} style={{ color: 'var(--primary)' }} />
                <Stack gap="tight">
                  <Text level="h2" style={{ fontSize: '1.2rem' }}>Plan Gratuit</Text>
                  <Text level="small" variant="muted">Toutes les fonctionnalités incluses</Text>
                </Stack>
              </Stack>
              <Badge variant="success">Actif</Badge>
            </Stack>

            <Separator />

            <Alert
              variant="info"
              title="Abonnements payants bientôt disponibles"
              description="Les plans Starter (39 EUR/mois) et Pro (89 EUR/mois) seront disponibles à partir de janvier 2027. Ils incluront des crédits mensuels supplémentaires, des statistiques avancées et un support prioritaire."
            />

            <Grid cols={[1, 1, 3, 3]}>
              <Card>
                <Stack align="center" gap="tight">
                  <Shield size={20} style={{ color: 'var(--success)' }} />
                  <Text level="small" weight="semibold">Fiche complète</Text>
                  <Check size={16} style={{ color: 'var(--success)' }} />
                </Stack>
              </Card>
              <Card>
                <Stack align="center" gap="tight">
                  <Bell size={20} style={{ color: 'var(--success)' }} />
                  <Text level="small" weight="semibold">Notifications</Text>
                  <Check size={16} style={{ color: 'var(--success)' }} />
                </Stack>
              </Card>
              <Card>
                <Stack align="center" gap="tight">
                  <CreditCard size={20} style={{ color: 'var(--success)' }} />
                  <Text level="small" weight="semibold">2 crédits/mois</Text>
                  <Check size={16} style={{ color: 'var(--success)' }} />
                </Stack>
              </Card>
            </Grid>
          </Stack>
        </Card>
      </Section>

      <Separator />

      {/* Zone de danger */}
      <Section title="Zone de danger">
        <Card style={{ borderColor: 'var(--destructive)' }}>
          <Stack gap="large">
            {/* Déconnexion */}
            <Stack direction="row" gap="medium" align="center" justify="between">
              <Stack gap="tight">
                <Text level="body" weight="semibold">Se déconnecter</Text>
                <Text level="small" variant="muted">Vous serez redirigé vers la page de connexion.</Text>
              </Stack>
              <Button variant="outline">
                <LogOut size={14} />
                Déconnexion
              </Button>
            </Stack>

            <Separator />

            {/* Suppression du compte */}
            <Stack direction="row" gap="medium" align="center" justify="between">
              <Stack gap="tight">
                <Text level="body" weight="semibold" variant="destructive">
                  Supprimer mon compte
                </Text>
                <Text level="small" variant="muted">
                  Cette action est irréversible. Toutes vos données, bons plans, événements et avis seront supprimés définitivement.
                </Text>
              </Stack>
              <Button variant="destructive">
                <Trash2 size={14} />
                Supprimer
              </Button>
            </Stack>

            <Alert
              variant="error"
              title="Attention"
              description="La suppression du compte entraînera la perte de toutes vos données : fiche partenaire, bons plans, événements, avis, crédits, et statistiques. Votre fiche ne sera plus visible sur l'application publique. Une double confirmation sera demandée."
            />
          </Stack>
        </Card>
      </Section>
    </PageContainer>
  );
}
