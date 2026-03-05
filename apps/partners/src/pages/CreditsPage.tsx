/**
 * @fileoverview CreditsPage — Portefeuille de crédits
 *
 * Solde actuel, achat de packs, historique des transactions avec DataTable.
 */

import { useEffect } from 'react';

import { Coins, ArrowUpRight, ArrowDownRight, RotateCcw, Gift } from 'lucide-react';

import {
  Section,
  Card,
  Grid,
  Stack,
  Text,
  Button,
  Badge,
  Separator,
  DataTable,
} from '@donotdev/components';
import type { PageMeta } from '@donotdev/core';
import { useCrud, useCrudList } from '@donotdev/crud';
import { PageContainer, Link } from '@donotdev/ui';
import { partnerEntity, creditTransactionEntity } from 'entities';

import { CreditBalance } from '../components/CreditBalance';
import { CreditPackSelector } from '../components/CreditPackSelector';

export const NAMESPACE = 'credits';

export const meta: PageMeta = {
  namespace: NAMESPACE,
  icon: <Coins />,
  route: '/credits',
  // auth: true,
};

const typeVariant: Record<string, 'success' | 'destructive' | 'default' | 'warning'> = {
  purchase: 'success',
  spend: 'destructive',
  refund: 'warning',
  monthly_grant: 'default',
};

const typeLabel: Record<string, string> = {
  purchase: 'Achat',
  spend: 'Dépense',
  refund: 'Remboursement',
  monthly_grant: 'Crédit mensuel',
};

const columns = [
  {
    key: 'createdAt',
    title: 'Date',
    render: (_value: unknown, record: Record<string, unknown>) => record.createdAt ? new Date(record.createdAt as string).toLocaleDateString('fr-FR') : '',
  },
  {
    key: 'type',
    title: 'Type',
    render: (_value: unknown, record: Record<string, unknown>) => (
      <Badge variant={typeVariant[(record.type as string) ?? 'spend'] ?? 'default'}>
        {typeLabel[(record.type as string) ?? ''] ?? (record.type as string)}
      </Badge>
    ),
  },
  {
    key: 'description',
    title: 'Description',
    render: (_value: unknown, record: Record<string, unknown>) => (record.description as string) ?? '',
  },
  {
    key: 'amount',
    title: 'Montant',
    render: (_value: unknown, record: Record<string, unknown>) => {
      const amount = (record.amount as number) ?? 0;
      return (
        <Text
          level="body"
          weight="bold"
          style={{
            color: amount > 0 ? 'var(--success)' : 'var(--destructive)',
          }}
        >
          {amount > 0 ? '+' : ''}{amount}
        </Text>
      );
    },
  },
  {
    key: 'balanceAfter',
    title: 'Solde après',
    render: (_value: unknown, record: Record<string, unknown>) => (
      <Text level="body" weight="medium">{(record.balanceAfter as number) ?? 0}</Text>
    ),
  },
];

export default function CreditsPage() {
  // TODO: Replace with useAuth('user')?.id when auth is wired up
  const partnerId = 'current-partner-id';
  const { data: partnerData, loading: partnerLoading, get } = useCrud(partnerEntity);
  const { processed: transactions, loading: txLoading } = useCrudList(creditTransactionEntity, {
    queryOptions: {
      where: [{ field: 'partnerId', operator: '==', value: partnerId }],
      orderBy: [{ field: 'createdAt', direction: 'desc' }],
    },
  });

  useEffect(() => {
    get(partnerId);
  }, [get, partnerId]);

  if (partnerLoading || txLoading) {
    return <PageContainer><Text>Chargement...</Text></PageContainer>;
  }

  const partner = partnerData as Record<string, unknown> | null;
  const creditBalance = (partner?.creditBalance as number) ?? 0;

  const purchased = transactions
    .filter((tx: Record<string, unknown>) => tx.type === 'purchase')
    .reduce((sum: number, tx: Record<string, unknown>) => sum + ((tx.amount as number) ?? 0), 0);
  const spent = transactions
    .filter((tx: Record<string, unknown>) => tx.type === 'spend')
    .reduce((sum: number, tx: Record<string, unknown>) => sum + Math.abs((tx.amount as number) ?? 0), 0);
  const refunded = transactions
    .filter((tx: Record<string, unknown>) => tx.type === 'refund')
    .reduce((sum: number, tx: Record<string, unknown>) => sum + ((tx.amount as number) ?? 0), 0);
  const monthly = transactions
    .filter((tx: Record<string, unknown>) => tx.type === 'monthly_grant')
    .reduce((sum: number, tx: Record<string, unknown>) => sum + ((tx.amount as number) ?? 0), 0);

  return (
    <PageContainer>
      {/* Solde actuel - Section hero */}
      <Section>
        <Card variant="primary" style={{ textAlign: 'center' }}>
          <Stack align="center" gap="medium" style={{ padding: '1.5rem 0' }}>
            <Coins size={40} style={{ color: 'var(--primary-foreground)', opacity: 0.9 }} />
            <Text level="h2" weight="bold" style={{ fontSize: '3rem', color: 'var(--primary-foreground)' }}>
              {creditBalance}
            </Text>
            <Text style={{ fontSize: '1.1rem', color: 'var(--primary-foreground)', opacity: 0.9 }}>
              crédits disponibles
            </Text>
            <Text level="small" style={{ color: 'var(--primary-foreground)', opacity: 0.7 }}>
              Utilisez vos crédits pour booster votre visibilité et lancer des campagnes push.
            </Text>
          </Stack>
        </Card>
      </Section>

      {/* Statistiques rapides */}
      <Section>
        <Grid cols={[2, 4, 4, 4]}>
          <Card>
            <Stack align="center" gap="tight">
              <ArrowUpRight size={20} style={{ color: 'var(--success)' }} />
              <Text level="h2" weight="bold">{purchased}</Text>
              <Text level="small" variant="muted">Crédits achetés</Text>
            </Stack>
          </Card>
          <Card>
            <Stack align="center" gap="tight">
              <ArrowDownRight size={20} style={{ color: 'var(--destructive)' }} />
              <Text level="h2" weight="bold">{spent}</Text>
              <Text level="small" variant="muted">Crédits dépensés</Text>
            </Stack>
          </Card>
          <Card>
            <Stack align="center" gap="tight">
              <RotateCcw size={20} style={{ color: 'var(--warning)' }} />
              <Text level="h2" weight="bold">{refunded}</Text>
              <Text level="small" variant="muted">Crédits remboursés</Text>
            </Stack>
          </Card>
          <Card>
            <Stack align="center" gap="tight">
              <Gift size={20} style={{ color: 'var(--primary)' }} />
              <Text level="h2" weight="bold">{monthly}</Text>
              <Text level="small" variant="muted">Crédits mensuels</Text>
            </Stack>
          </Card>
        </Grid>
      </Section>

      <Separator />

      {/* Packs de crédits */}
      <Section title="Acheter des crédits">
        <CreditPackSelector onSelect={(packId) => {
          // Stripe checkout integration placeholder
          console.log('Selected pack:', packId);
        }} />
      </Section>

      <Separator />

      {/* Historique des transactions */}
      <Section title="Historique des transactions">
        <Card>
          <DataTable
            data={transactions}
            columns={columns}
            sortable
            searchable
            pagination
            pageSize={5}
            showingLabel="Affichage"
            paginationPreviousLabel="Précédent"
            paginationNextLabel="Suivant"
          />
        </Card>
      </Section>

      <Separator />

      {/* Navigation */}
      <Section>
        <Stack direction="row" gap="medium" justify="end">
          <Link path="/boosts/nouveau">
            <Button variant="primary">Utiliser mes crédits</Button>
          </Link>
        </Stack>
      </Section>
    </PageContainer>
  );
}
