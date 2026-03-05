/**
 * @fileoverview EventRSVPButton — RSVP toggle button
 *
 * Props: eventId, currentRsvpStatus, rsvpCount, maxCapacity, onRsvpChange.
 * States: not logged in, no RSVP, confirmed, event full.
 */

import { CalendarCheck, CalendarX, LogIn, Ban } from 'lucide-react';

import { Button, Stack, Text } from '@donotdev/components';
import { Link } from '@donotdev/ui';

interface EventRSVPButtonProps {
  eventId: string;
  userId?: string;
  currentRsvpStatus?: 'confirmed' | 'cancelled' | null;
  rsvpCount: number;
  maxCapacity?: number | null;
  onRsvpChange: (status: 'confirmed' | 'cancelled') => void;
}

export function EventRSVPButton({
  eventId,
  userId,
  currentRsvpStatus,
  rsvpCount,
  maxCapacity,
  onRsvpChange,
}: EventRSVPButtonProps) {
  const isFull = maxCapacity != null && rsvpCount >= maxCapacity;
  const isConfirmed = currentRsvpStatus === 'confirmed';
  const isLoggedIn = !!userId;

  // Not logged in
  if (!isLoggedIn) {
    return (
      <Stack direction="column" gap="tight">
        <Link path="/mon-plan">
          <Button variant="outline">
            <LogIn size={18} />
            Connectez-vous pour participer
          </Button>
        </Link>
        <Text variant="muted" style={{ fontSize: '13px' }}>
          {rsvpCount} participant{rsvpCount > 1 ? 's' : ''} inscrit{rsvpCount > 1 ? 's' : ''}
          {maxCapacity ? ` / ${maxCapacity} places` : ''}
        </Text>
      </Stack>
    );
  }

  // Event full and user has not RSVP'd
  if (isFull && !isConfirmed) {
    return (
      <Stack direction="column" gap="tight">
        <Button variant="outline" disabled>
          <Ban size={18} />
          Événement complet
        </Button>
        <Text variant="muted" style={{ fontSize: '13px' }}>
          {rsvpCount} / {maxCapacity} places
        </Text>
      </Stack>
    );
  }

  // User confirmed
  if (isConfirmed) {
    return (
      <Stack direction="column" gap="tight">
        <Button
          variant="outline"
          onClick={() => onRsvpChange('cancelled')}
        >
          <CalendarX size={18} />
          Annuler ma participation
        </Button>
        <Text variant="muted" style={{ fontSize: '13px' }}>
          Vous êtes inscrit ! {rsvpCount} participant{rsvpCount > 1 ? 's' : ''}
          {maxCapacity ? ` / ${maxCapacity} places` : ''}
        </Text>
      </Stack>
    );
  }

  // Default: not yet RSVP'd
  return (
    <Stack direction="column" gap="tight">
      <Button
        variant="default"
        onClick={() => onRsvpChange('confirmed')}
      >
        <CalendarCheck size={18} />
        J'y participe
      </Button>
      <Text variant="muted" style={{ fontSize: '13px' }}>
        {rsvpCount} participant{rsvpCount > 1 ? 's' : ''} inscrit{rsvpCount > 1 ? 's' : ''}
        {maxCapacity ? ` / ${maxCapacity} places` : ''}
      </Text>
    </Stack>
  );
}
