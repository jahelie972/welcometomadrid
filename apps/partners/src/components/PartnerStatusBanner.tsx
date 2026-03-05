/**
 * @fileoverview PartnerStatusBanner — Bannière de statut partenaire
 *
 * Uses framework status values:
 * - draft: pending validation (info)
 * - available: approved and visible (success)
 * - deleted: rejected (error with reason + edit link)
 * - suspended: custom status (error)
 */

import { Alert } from '@donotdev/components';
import { Link } from '@donotdev/ui';

export type PartnerValidationStatus = 'draft' | 'available' | 'deleted' | 'suspended';

export interface PartnerStatusBannerProps {
  status: PartnerValidationStatus;
  rejectionReason?: string;
}

const statusConfig: Record<PartnerValidationStatus, {
  variant: 'info' | 'success' | 'error' | 'warning';
  title: string;
  description: string;
}> = {
  draft: {
    variant: 'info',
    title: 'En attente de validation',
    description: "Votre fiche est en cours d'examen par l'équipe W2M. Vous serez notifié dès qu'elle sera approuvée (sous 48h ouvrables).",
  },
  available: {
    variant: 'success',
    title: 'Fiche approuvée',
    description: 'Votre fiche est approuvée et visible par les utilisateurs de Welcome to Madrid.',
  },
  deleted: {
    variant: 'error',
    title: 'Fiche rejetée',
    description: '',
  },
  suspended: {
    variant: 'error',
    title: 'Fiche suspendue',
    description: '',
  },
};

export function PartnerStatusBanner({ status, rejectionReason }: PartnerStatusBannerProps) {
  const config = statusConfig[status];

  if (status === 'deleted') {
    return (
      <Alert
        variant="error"
        title="Fiche rejetée"
        description={rejectionReason || 'Votre fiche a été rejetée par notre équipe.'}
      >
        <Link path="/ma-fiche">
          Modifier ma fiche pour corriger les problèmes signalés
        </Link>
      </Alert>
    );
  }

  if (status === 'suspended') {
    return (
      <Alert
        variant="error"
        title="Fiche suspendue"
        description={rejectionReason || "Votre fiche a été suspendue. Veuillez contacter le support pour plus d'informations."}
      />
    );
  }

  return (
    <Alert
      variant={config.variant}
      title={config.title}
      description={config.description}
    />
  );
}
