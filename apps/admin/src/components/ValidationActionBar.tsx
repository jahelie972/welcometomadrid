/**
 * @fileoverview ValidationActionBar — Barre d'approbation/rejet
 * @description Boutons approuver/rejeter avec confirmation et modale de motif
 */

import { useState } from 'react';

import { Stack, Button, Text } from '@donotdev/components';

import ReasonModal from './ReasonModal';

interface ValidationActionBarProps {
  onApprove: () => void;
  onReject: (reason: string) => void;
  entityType: string;
  entityName: string;
  loading?: boolean;
}

export default function ValidationActionBar({
  onApprove,
  onReject,
  entityType,
  entityName,
  loading = false,
}: ValidationActionBarProps) {
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [confirmApprove, setConfirmApprove] = useState(false);

  const handleApproveClick = () => {
    if (confirmApprove) {
      onApprove();
      setConfirmApprove(false);
    } else {
      setConfirmApprove(true);
    }
  };

  return (
    <>
      <Stack
        direction="row"
        gap="medium"
        align="center"
        style={{
          padding: '1rem',
          borderRadius: '0.5rem',
          background: 'var(--muted)',
          border: '1px solid var(--border)',
        }}
      >
        <Stack direction="row" gap="medium" align="center" style={{ flex: 1 }}>
          {confirmApprove ? (
            <Stack direction="row" gap="tight" align="center">
              <Text level="small" weight="semibold">
                Confirmer l'approbation de {entityName} ?
              </Text>
              <Button
                variant="default"
                onClick={handleApproveClick}
                disabled={loading}
              >
                Oui, approuver
              </Button>
              <Button
                variant="outline"
                onClick={() => setConfirmApprove(false)}
                disabled={loading}
              >
                Annuler
              </Button>
            </Stack>
          ) : (
            <Button
              variant="default"
              onClick={handleApproveClick}
              disabled={loading}
            >
              Approuver
            </Button>
          )}
          <Button
            variant="destructive"
            onClick={() => setShowRejectModal(true)}
            disabled={loading}
          >
            Rejeter
          </Button>
        </Stack>
      </Stack>

      <ReasonModal
        isOpen={showRejectModal}
        onClose={() => setShowRejectModal(false)}
        onConfirm={onReject}
        title={`Rejeter ${entityType}`}
        description={`Veuillez indiquer le motif de rejet pour "${entityName}". Le partenaire sera notifié.`}
      />
    </>
  );
}
