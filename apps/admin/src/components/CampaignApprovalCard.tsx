/**
 * @fileoverview CampaignApprovalCard — Carte d'approbation de campagne
 * @description Affiche les détails d'une campagne en attente avec actions approuver/rejeter
 */

import { useState } from 'react';

import { Card, Stack, Text, Badge, Button, Grid, Separator } from '@donotdev/components';
import { Link } from '@donotdev/ui';

import ReasonModal from './ReasonModal';

interface CampaignData {
  id: string;
  partnerName: string;
  partnerId: string;
  type: 'push_notification' | 'boost_list';
  message: string;
  targetZone?: string;
  targetCategory?: string;
  targetProfile?: string;
  estimatedAudience: number;
  credits: number;
  date: string;
}

interface CampaignApprovalCardProps {
  campaign: CampaignData;
  onApprove: (id: string) => void;
  onReject: (id: string, reason: string) => void;
}

export default function CampaignApprovalCard({
  campaign,
  onApprove,
  onReject,
}: CampaignApprovalCardProps) {
  const [showRejectModal, setShowRejectModal] = useState(false);

  const typeLabel = campaign.type === 'push_notification' ? 'Push notification' : 'Boost liste';
  const typeVariant = campaign.type === 'push_notification' ? 'primary' : 'secondary';

  return (
    <>
      <Card>
        <Stack gap="medium">
          {/* Header */}
          <Stack direction="row" justify="between" align="center">
            <Stack direction="row" gap="medium" align="center">
              <Text weight="semibold">{campaign.partnerName}</Text>
              <Link path={`/partenaires/${campaign.partnerId}`}>
                <Button variant="outline">
                  Voir le partenaire
                </Button>
              </Link>
            </Stack>
            <Stack direction="row" gap="tight" align="center">
              <Badge variant={typeVariant as 'primary' | 'secondary'}>
                {typeLabel}
              </Badge>
              <Badge variant="warning">En attente</Badge>
            </Stack>
          </Stack>

          <Separator />

          {/* Message */}
          <Stack gap="tight">
            <Text level="small" variant="muted">Message de la campagne</Text>
            <Card variant="outline">
              <Text>{campaign.message}</Text>
            </Card>
          </Stack>

          {/* Targeting and metrics */}
          <Grid cols={[1, 2, 4, 4]}>
            {campaign.targetZone && (
              <Stack gap="tight">
                <Text level="small" variant="muted">Zone cible</Text>
                <Badge variant="muted">{campaign.targetZone}</Badge>
              </Stack>
            )}
            {campaign.targetCategory && (
              <Stack gap="tight">
                <Text level="small" variant="muted">Catégorie cible</Text>
                <Badge variant="muted">{campaign.targetCategory}</Badge>
              </Stack>
            )}
            <Stack gap="tight">
              <Text level="small" variant="muted">Audience estimée</Text>
              <Text weight="semibold">{campaign.estimatedAudience.toLocaleString('fr-FR')} utilisateurs</Text>
            </Stack>
            <Stack gap="tight">
              <Text level="small" variant="muted">Coût en crédits</Text>
              <Text weight="semibold">{campaign.credits} crédits</Text>
            </Stack>
          </Grid>

          <Text level="small" variant="muted">
            Soumise le : {campaign.date}
          </Text>

          <Separator />

          {/* Actions */}
          <Stack direction="row" gap="medium" justify="end">
            <Link path={`/campagnes/${campaign.id}`}>
              <Button variant="outline">Détail</Button>
            </Link>
            <Button variant="default" onClick={() => onApprove(campaign.id)}>
              Approuver
            </Button>
            <Button variant="destructive" onClick={() => setShowRejectModal(true)}>
              Rejeter
            </Button>
          </Stack>
        </Stack>
      </Card>

      <ReasonModal
        isOpen={showRejectModal}
        onClose={() => setShowRejectModal(false)}
        onConfirm={(reason) => onReject(campaign.id, reason)}
        title="Rejeter la campagne"
        description={`Veuillez indiquer le motif de rejet pour la campagne de "${campaign.partnerName}".`}
      />
    </>
  );
}

export type { CampaignData, CampaignApprovalCardProps };
