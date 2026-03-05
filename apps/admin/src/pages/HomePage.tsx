/**
 * @fileoverview Home Page — Morphing SaaS pattern
 *
 * Not authenticated: shows admin login form.
 * Authenticated: redirects to /dashboard.
 * No separate LoginPage — this IS the login (framework SaaS pattern).
 */

import { useState } from 'react';
import { Home } from 'lucide-react';

import { Card, Stack, Text, Button, Input, PasswordInput, Alert } from '@donotdev/components';
import type { PageMeta } from '@donotdev/core';
import { PageContainer, useNavigate, useAuthSafe } from '@donotdev/ui';

export const NAMESPACE = 'home';

export const meta: PageMeta = {
  namespace: NAMESPACE,
  icon: <Home />,
  // No auth — this is the public entry point
};

export default function HomePage() {
  const user = useAuthSafe('user');
  const navigate = useNavigate();

  // Redirect authenticated users to dashboard
  if (user) { navigate('/dashboard'); return null; }

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error] = useState('');

  return (
    <PageContainer variant="narrow" centered>
      <Stack align="center" justify="center" style={{ minHeight: '80vh' }} gap="large">
        {/* Branding */}
        <Stack align="center" gap="tight">
          <div
            style={{
              width: '64px',
              height: '64px',
              borderRadius: '16px',
              background: 'var(--primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--primary-foreground)',
              fontWeight: 800,
              fontSize: '1.5rem',
              letterSpacing: '-0.05em',
            }}
          >
            W2M
          </div>
          <Text as="h1" level="h2" align="center" weight="bold">
            W2M Admin
          </Text>
          <Text variant="muted" align="center">
            Plateforme d'administration Welcome to Madrid
          </Text>
        </Stack>

        {/* Login card */}
        <Card
          style={{
            width: '100%',
            maxWidth: '420px',
            padding: '2rem',
          }}
        >
          <Stack gap="large">
            <Text level="h3" align="center" weight="semibold">
              Connexion
            </Text>

            {error && (
              <Alert
                variant="error"
                description={error}
              />
            )}

            <Stack gap="medium">
              <Input
                label="Adresse email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@w2m.com"
                required
              />

              <PasswordInput
                label="Mot de passe"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Votre mot de passe"
                required
              />
            </Stack>

            <Button variant="default" fullWidth>
              Se connecter
            </Button>

            <Text level="small" variant="muted" align="center">
              Accès réservé aux administrateurs. Contactez un super admin si vous n'avez pas de compte.
            </Text>
          </Stack>
        </Card>
      </Stack>
    </PageContainer>
  );
}
