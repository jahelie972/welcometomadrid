/**
 * @fileoverview Paramètres Page — Platform Settings
 *
 * Platform settings and admin user management.
 * Sections: Mon compte, Gestion des admins (super only), Configuration plateforme.
 */

import { useState } from 'react';
import { Settings } from 'lucide-react';

import { Section, Card, Grid, Stack, Text, Badge, Button, Input, PasswordInput, Alert, Switch, Separator, Tabs } from '@donotdev/components';
import type { PageMeta } from '@donotdev/core';
import { PageContainer } from '@donotdev/ui';

export const NAMESPACE = 'settings';

export const meta: PageMeta = {
  namespace: NAMESPACE,
  icon: <Settings />,
  route: '/parametres',
  // auth: { required: true, role: 'admin' },
};

const serviceCategories = [
  'Déménagement', 'Immobilier', 'Télécom', 'Banque', 'Assurance',
  'Juridique', 'Santé', 'Formation', 'Loisirs', 'Divers',
];

const adminAccounts = [
  { email: 'admin@w2m.com', role: 'super', createdAt: '01/01/2026' },
  { email: 'moderateur@w2m.com', role: 'admin', createdAt: '15/01/2026' },
  { email: 'support@w2m.com', role: 'admin', createdAt: '01/02/2026' },
];

export default function ParametresPage() {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  return (
    <PageContainer>
      <Section title="Paramètres">
      </Section>

      <Section>
        <Tabs
          items={[
            {
              value: 'account',
              label: 'Mon compte',
              content: (
                <Stack gap="large">
                  <Card title="Informations du compte">
                    <Grid cols={[1, 1, 2, 2]}>
                      <Stack gap="tight">
                        <Text level="small" variant="muted">Email</Text>
                        <Text weight="semibold">admin@w2m.com</Text>
                      </Stack>
                      <Stack gap="tight">
                        <Text level="small" variant="muted">Rôle</Text>
                        <Badge variant="accent">Super admin</Badge>
                      </Stack>
                    </Grid>
                  </Card>

                  <Card title="Changer le mot de passe">
                    <Stack gap="medium">
                      <PasswordInput
                        label="Mot de passe actuel"
                        value={currentPassword}
                        onChange={(e) => setCurrentPassword(e.target.value)}
                        placeholder="Votre mot de passe actuel"
                        required
                      />
                      <PasswordInput
                        label="Nouveau mot de passe"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        placeholder="Nouveau mot de passe"
                        required
                      />
                      <PasswordInput
                        label="Confirmer le nouveau mot de passe"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="Confirmez le nouveau mot de passe"
                        required
                      />
                      <Stack direction="row" justify="end">
                        <Button variant="default">Mettre à jour le mot de passe</Button>
                      </Stack>
                    </Stack>
                  </Card>
                </Stack>
              ),
            },
            {
              value: 'admins',
              label: 'Gestion des admins',
              content: (
                <Stack gap="large">
                  <Alert
                    variant="warning"
                    title="Accès super admin requis"
                    description="Cette section est réservée aux super administrateurs. Elle permet de gérer les comptes admin de la plateforme."
                  />

                  <Card>
                    <Stack gap="large">
                      <Stack direction="row" justify="between" align="center">
                        <Text weight="semibold">Comptes administrateur</Text>
                        <Button variant="default">+ Ajouter un admin</Button>
                      </Stack>

                      <Separator />

                      {adminAccounts.map((admin, idx) => (
                        <Stack key={idx}>
                          <Stack direction="row" justify="between" align="center">
                            <Stack direction="row" gap="medium" align="center">
                              <div
                                style={{
                                  width: '36px',
                                  height: '36px',
                                  borderRadius: '50%',
                                  background: admin.role === 'super' ? 'var(--accent)' : 'var(--primary)',
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  color: 'white',
                                  fontWeight: 600,
                                  fontSize: '0.8rem',
                                }}
                              >
                                {admin.email.charAt(0).toUpperCase()}
                              </div>
                              <Stack gap="tight">
                                <Text weight="semibold">{admin.email}</Text>
                                <Text level="small" variant="muted">Créé le : {admin.createdAt}</Text>
                              </Stack>
                              <Badge variant={admin.role === 'super' ? 'accent' : 'primary'}>
                                {admin.role === 'super' ? 'Super admin' : 'Admin'}
                              </Badge>
                            </Stack>
                            {admin.role !== 'super' && (
                              <Stack direction="row" gap="tight">
                                <Button variant="outline">Promouvoir</Button>
                                <Button variant="destructive">Révoquer</Button>
                              </Stack>
                            )}
                          </Stack>
                          {idx < adminAccounts.length - 1 && <Separator />}
                        </Stack>
                      ))}
                    </Stack>
                  </Card>
                </Stack>
              ),
            },
            {
              value: 'platform',
              label: 'Plateforme',
              content: (
                <Stack gap="large">
                  <Grid cols={[1, 1, 2, 2]}>
                    <Card title="Catégories de services">
                      <Stack gap="tight">
                        <Text level="small" variant="muted">
                          10 catégories de service (lecture seule pour le MVP)
                        </Text>
                        <Stack direction="row" gap="tight" wrap="wrap">
                          {serviceCategories.map((cat) => (
                            <Badge key={cat} variant="muted">{cat}</Badge>
                          ))}
                        </Stack>
                      </Stack>
                    </Card>

                    <Card title="Notifications">
                      <Stack gap="large">
                        <Stack gap="tight">
                          <Text weight="semibold">Notifications partenaire</Text>
                          <Stack direction="row" justify="between" align="center">
                            <Text level="small">Approbation / rejet / suspension</Text>
                            <Switch defaultChecked />
                          </Stack>
                        </Stack>

                        <Separator />

                        <Stack gap="tight">
                          <Text weight="semibold">Notifications campagne</Text>
                          <Stack direction="row" justify="between" align="center">
                            <Text level="small">Approbation / rejet</Text>
                            <Switch defaultChecked />
                          </Stack>
                        </Stack>

                        <Separator />

                        <Stack gap="tight">
                          <Text weight="semibold">Notifications modération</Text>
                          <Stack direction="row" justify="between" align="center">
                            <Text level="small">Avis masqué</Text>
                            <Switch defaultChecked />
                          </Stack>
                        </Stack>
                      </Stack>
                    </Card>
                  </Grid>
                </Stack>
              ),
            },
          ]}
        />
      </Section>
    </PageContainer>
  );
}
