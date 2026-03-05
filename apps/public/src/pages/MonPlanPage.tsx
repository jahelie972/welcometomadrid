/**
 * @fileoverview Mon Plan Page — Personal dashboard with checklist progress
 *
 * Route: /mon-plan (auth required, visible in menu)
 *
 * Displays:
 * - Welcome message + overall progress
 * - Card grid of user's checklists with progress bars
 * - Cards link to /mon-plan/:checklistId
 * - Quick links: Quartiers, Services, Bons Plans
 */

import { useMemo } from 'react';

import { ClipboardCheck, MapPin, Briefcase, Tag, ArrowRight, CheckCircle } from 'lucide-react';

import { Section, Card, Grid, Text, Badge, Stack, Button, Progress, Separator } from '@donotdev/components';
import type { PageMeta } from '@donotdev/core';
import { useCrudList } from '@donotdev/crud';
import { PageContainer, Link } from '@donotdev/ui';

import { userChecklistEntity } from 'entities';

export const NAMESPACE = 'mon-plan';

export const meta: PageMeta = {
  namespace: NAMESPACE,
  icon: <ClipboardCheck />,
  // auth: { required: true }, // TODO: re-enable after flow review
};

const QUICK_LINKS = [
  { path: '/quartiers', icon: MapPin, title: 'Quartiers', description: 'Découvrir les quartiers de Madrid' },
  { path: '/services', icon: Briefcase, title: 'Services', description: 'Trouver un prestataire' },
  { path: '/bons-plans', icon: Tag, title: 'Bons Plans', description: 'Voir les offres du moment' },
];

export default function MonPlanPage() {
  const { processed: checklists, loading } = useCrudList(userChecklistEntity);

  const { totalCompleted, totalSteps, overallProgress } = useMemo(() => {
    let completed = 0;
    let total = 0;
    for (const c of checklists as any[]) {
      const steps = c.steps ?? [];
      completed += steps.filter((s: any) => s.completed).length;
      total += steps.length;
    }
    return {
      totalCompleted: completed,
      totalSteps: total,
      overallProgress: total > 0 ? Math.round((completed / total) * 100) : 0,
    };
  }, [checklists]);

  if (loading) {
    return (
      <PageContainer>
        <Section title="Mon plan d'installation">
          <Text variant="muted">Chargement...</Text>
        </Section>
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      {/* Welcome + Overall Progress */}
      <Section title="Mon plan d'installation">
        <Card>
          <Stack direction="column" gap="medium">
            <Stack direction="row" gap="large" align="center" wrap="wrap">
              {/* Progress circle-like display */}
              <div
                style={{
                  width: '80px',
                  height: '80px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--secondary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <Text level="h2" style={{ fontSize: '24px', color: 'var(--primary)' }}>
                  {overallProgress}%
                </Text>
              </div>
              <Stack direction="column" gap="tight" style={{ flex: 1 }}>
                <Text level="h2" style={{ fontSize: '18px' }}>Progression globale</Text>
                <Text variant="muted">
                  {totalCompleted} / {totalSteps} étapes complétées
                </Text>
                <Progress value={overallProgress} />
              </Stack>
            </Stack>
          </Stack>
        </Card>
      </Section>

      {/* Checklists */}
      <Section title="Mes checklists">
        {checklists.length === 0 ? (
          <Text variant="muted">Aucune checklist pour le moment.</Text>
        ) : (
          <Grid cols={[1, 1, 2, 3]}>
            {checklists.map((checklist: any) => {
              const steps = checklist.steps ?? [];
              const completedCount = steps.filter((s: any) => s.completed).length;
              const totalCount = steps.length;
              const progress = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
              return (
                <Link
                  key={checklist.id}
                  path={`/mon-plan/${checklist.id}`}
                  style={{ display: 'block', textDecoration: 'none' }}
                >
                  <Card clickable style={{ height: '100%' }}>
                    <Stack direction="column" gap="medium">
                      <Stack direction="row" gap="tight" align="center" justify="between">
                        <Badge>{checklist.title}</Badge>
                        {progress === 100 && (
                          <CheckCircle size={18} style={{ color: 'var(--success)' }} />
                        )}
                      </Stack>

                      <Stack direction="column" gap="tight">
                        <Text weight="semibold" style={{ fontSize: '15px' }}>{checklist.title}</Text>
                      </Stack>

                      <Stack direction="column" gap="tight">
                        <Stack direction="row" justify="between">
                          <Text variant="muted" style={{ fontSize: '13px' }}>
                            {completedCount} / {totalCount} étapes
                          </Text>
                          <Text weight="semibold" style={{ fontSize: '13px', color: 'var(--primary)' }}>
                            {progress}%
                          </Text>
                        </Stack>
                        <Progress value={progress} />
                      </Stack>
                    </Stack>
                  </Card>
                </Link>
              );
            })}
          </Grid>
        )}
      </Section>

      <Separator />

      {/* Quick links */}
      <Section title="Explorer">
        <Grid cols={[1, 3, 3, 3]}>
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
    </PageContainer>
  );
}
