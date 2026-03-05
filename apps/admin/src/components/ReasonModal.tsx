/**
 * @fileoverview ReasonModal — Modale de saisie de motif
 * @description Modale pour rejet/suspension avec champ texte obligatoire
 */

import { useState } from 'react';

import { Dialog, Textarea, Stack, Text } from '@donotdev/components';

interface ReasonModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (reason: string) => void;
  title: string;
  description: string;
}

export default function ReasonModal({
  isOpen,
  onClose,
  onConfirm,
  title,
  description,
}: ReasonModalProps) {
  const [reason, setReason] = useState('');

  const handleConfirm = () => {
    if (reason.trim()) {
      onConfirm(reason.trim());
      setReason('');
      onClose();
    }
  };

  const handleCancel = () => {
    setReason('');
    onClose();
  };

  return (
    <Dialog
      open={isOpen}
      onOpenChange={(open) => { if (!open) handleCancel(); }}
      title={title}
      description={description}
      actions={{
        cancel: { label: 'Annuler', onClick: handleCancel },
        confirm: {
          label: 'Confirmer',
          onClick: handleConfirm,
          variant: 'destructive',
        },
      }}
    >
      <Stack gap="medium">
        <Text level="small" variant="muted">
          Motif (obligatoire)
        </Text>
        <Textarea
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          placeholder="Saisissez le motif..."
          required
        />
      </Stack>
    </Dialog>
  );
}
