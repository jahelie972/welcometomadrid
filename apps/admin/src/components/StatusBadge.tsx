/**
 * @fileoverview StatusBadge — Badge générique de statut
 * @description Mappe les statuts courants vers des couleurs sémantiques
 */

import { Badge } from '@donotdev/components';
import type { BadgeVariant } from '@donotdev/components';

const STATUS_MAP: Record<string, { label: string; variant: BadgeVariant }> = {
  active: { label: 'Actif', variant: 'success' },
  approved: { label: 'Approuvé', variant: 'success' },
  published: { label: 'Publié', variant: 'success' },
  visible: { label: 'Visible', variant: 'success' },
  upcoming: { label: 'À venir', variant: 'success' },
  completed: { label: 'Terminé', variant: 'primary' },
  pending: { label: 'En attente', variant: 'warning' },
  draft: { label: 'Brouillon', variant: 'muted' },
  rejected: { label: 'Rejeté', variant: 'destructive' },
  cancelled: { label: 'Annulé', variant: 'destructive' },
  hidden: { label: 'Masqué', variant: 'muted' },
  suspended: { label: 'Suspendu', variant: 'muted' },
  expired: { label: 'Expiré', variant: 'muted' },
  past: { label: 'Passé', variant: 'muted' },
  reported: { label: 'Signalé', variant: 'destructive' },
};

interface StatusBadgeProps {
  status: string;
  variant?: BadgeVariant;
}

export default function StatusBadge({ status, variant }: StatusBadgeProps) {
  const mapped = STATUS_MAP[status] ?? { label: status, variant: 'muted' };
  return (
    <Badge variant={variant ?? mapped.variant}>
      {mapped.label}
    </Badge>
  );
}
