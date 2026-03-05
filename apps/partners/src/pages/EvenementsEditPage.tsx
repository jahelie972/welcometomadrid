/**
 * @fileoverview EvenementsEditPage — Édition d'un événement existant
 *
 * Edit form using EntityFormRenderer — entity is the SSOT.
 * Also shows RSVP list using EntityList.
 */

import { Edit } from 'lucide-react';

import { Section, Text, Separator } from '@donotdev/components';
import type { PageMeta } from '@donotdev/core';
import { useCrud } from '@donotdev/crud';
import { PageContainer, useParams } from '@donotdev/ui';
import { EntityFormRenderer, EntityList } from '@donotdev/ui';
import { eventEntity, rsvpEntity } from 'entities';

export const NAMESPACE = 'edit-event';

export const meta: PageMeta = {
  namespace: NAMESPACE,
  icon: <Edit />,
  route: '/événements/:id',
  // auth: true,
  hideFromMenu: true,
};

export default function EvenementsEditPage() {
  const { id } = useParams<{ id: string }>();
  const { data, loading } = useCrud(eventEntity, id);

  if (loading) {
    return (
      <PageContainer>
        <Section title="Modifier l'événement">
          <Text variant="muted">Chargement...</Text>
        </Section>
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      <Section title="Modifier l'événement">
        <EntityFormRenderer
          entity={eventEntity}
          operation="update"
          defaultValues={data}
          cancelPath="/événements"
          successPath="/événements"
          submitText="Enregistrer les modifications"
        />
      </Section>

      <Separator />

      {/* RSVP list */}
      <Section title="Inscrits (RSVP)">
        <EntityList
          entity={rsvpEntity}
          basePath="/rsvps"
          queryOptions={{ where: [{ field: 'eventId', operator: '==', value: id || '' }] }}
          pageSize={10}
        />
      </Section>
    </PageContainer>
  );
}
