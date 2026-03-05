/**
 * @fileoverview Evenement Detail Page — Full event detail
 *
 * Uses EntityDisplayRenderer — entity is the SSOT.
 * Keeps EventRSVPButton for custom RSVP action.
 */

import { Calendar } from 'lucide-react';

import { Section, Separator } from '@donotdev/components';
import type { PageMeta } from '@donotdev/core';
import { useCrud } from '@donotdev/crud';
import { useAuth } from '@donotdev/auth';
import { PageContainer, useParams } from '@donotdev/ui';
import { EntityDisplayRenderer } from '@donotdev/ui';
import { eventEntity } from 'entities';

import { EventRSVPButton } from '../components/EventRSVPButton';

export const NAMESPACE = 'evenement-detail';

export const meta: PageMeta = {
  namespace: NAMESPACE,
  icon: <Calendar />,
  route: '/evenements/:id',
  hideFromMenu: true,
};

export default function EvenementsDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth('user');
  const { data: event, loading } = useCrud(eventEntity, id);

  return (
    <PageContainer>
      {/* Event data */}
      <Section>
        <EntityDisplayRenderer
          entity={eventEntity}
          id={id!}
        />
      </Section>

      <Separator />

      {/* RSVP action */}
      {!loading && event && (
        <Section>
          <EventRSVPButton
            eventId={id!}
            userId={user?.uid}
            rsvpCount={(event as any).rsvpCount || 0}
            maxCapacity={(event as any).maxCapacity}
            onRsvpChange={() => {}}
          />
        </Section>
      )}
    </PageContainer>
  );
}
