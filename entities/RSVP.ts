import { defineEntity } from '@donotdev/core';

export const rsvpEntity = defineEntity({
  name: 'RSVP',
  collection: 'rsvps',

  listFields: ['eventId', 'userId', 'status'],

  access: {
    create: 'user',
    read: 'user',
    update: 'user',
    delete: 'super',
  },

  fields: {
    eventId: {
      name: 'eventId',
      label: 'eventId',
      type: 'text',
      visibility: 'admin',
      editable: 'create-only',
      validation: { required: true },
    },

    userId: {
      name: 'userId',
      label: 'userId',
      type: 'text',
      visibility: 'admin',
      editable: false,
      validation: { required: true },
    },

    // status: framework auto-adds (available, draft, deleted)
    // available = confirmed, deleted = cancelled
  },
});
