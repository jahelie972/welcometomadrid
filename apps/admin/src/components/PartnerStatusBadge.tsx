/**
 * @fileoverview PartnerStatusBadge — Badge de statut partenaire couleur
 * @description Vert=approuvé, Jaune=en attente, Rouge=rejeté, Gris=suspendu
 */

import { Badge } from '@donotdev/components';
import type { BadgeVariant } from '@donotdev/components';

type PartnerStatus = 'approved' | 'pending' | 'rejected' | 'suspended';

const PARTNER_STATUS_MAP: Record<PartnerStatus, { label: string; variant: BadgeVariant }> = {
  approved: { label: 'Approuvé', variant: 'success' },
  pending: { label: 'En attente', variant: 'warning' },
  rejected: { label: 'Rejeté', variant: 'destructive' },
  suspended: { label: 'Suspendu', variant: 'muted' },
};

interface PartnerStatusBadgeProps {
  status: PartnerStatus;
}

export default function PartnerStatusBadge({ status }: PartnerStatusBadgeProps) {
  const mapped = PARTNER_STATUS_MAP[status] ?? { label: status, variant: 'muted' };
  return (
    <Badge variant={mapped.variant}>
      {mapped.label}
    </Badge>
  );
}
