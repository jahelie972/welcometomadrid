import { defineEntity } from '@donotdev/core';

export const eventEntity = defineEntity({
  name: 'Event',
  collection: 'events',

  listFields: ['title', 'eventDate', 'eventType', 'rsvpCount', 'status'],
  listCardFields: ['image', 'title', 'eventDate', 'eventType'],

  access: {
    create: 'admin',
    read: 'guest',
    update: 'admin',
    delete: 'admin',
  },

  fields: {
    partnerId: {
      name: 'partnerId',
      label: 'partnerId',
      type: 'text',
      visibility: 'guest',
      editable: 'create-only',
      validation: { required: false },
    },

    title: {
      name: 'title',
      label: 'title',
      type: 'text',
      visibility: 'guest',
      editable: true,
      validation: { required: true, maxLength: 100 },
    },

    description: {
      name: 'description',
      label: 'description',
      type: 'richtext',
      visibility: 'guest',
      editable: true,
      validation: { required: true },
    },

    image: {
      name: 'image',
      label: 'image',
      type: 'image',
      visibility: 'guest',
      editable: true,
      validation: { required: false },
    },

    eventDate: {
      name: 'eventDate',
      label: 'eventDate',
      type: 'datetime-local',
      visibility: 'guest',
      editable: true,
      validation: { required: true },
    },

    location: {
      name: 'location',
      label: 'location',
      type: 'text',
      visibility: 'guest',
      editable: true,
      validation: { required: true },
    },

    eventType: {
      name: 'eventType',
      label: 'eventType',
      type: 'select',
      visibility: 'guest',
      editable: true,
      validation: {
        required: true,
        options: [
          { value: 'networking', label: 'eventType.networking' },
          { value: 'apero', label: 'eventType.apero' },
          { value: 'enfants', label: 'eventType.enfants' },
          { value: 'sport', label: 'eventType.sport' },
          { value: 'culture', label: 'eventType.culture' },
          { value: 'autre', label: 'eventType.autre' },
        ],
      },
    },

    maxCapacity: {
      name: 'maxCapacity',
      label: 'maxCapacity',
      type: 'number',
      visibility: 'guest',
      editable: true,
      validation: { required: false, min: 1 },
    },

    rsvpCount: {
      name: 'rsvpCount',
      label: 'rsvpCount',
      type: 'number',
      visibility: 'guest',
      editable: false,
      validation: { required: false, min: 0 },
    },

    // Custom statuses (framework adds: available, draft, deleted)
    status: {
      name: 'status',
      label: 'status',
      type: 'select',
      visibility: 'admin',
      validation: {
        options: [
          { value: 'past', label: 'status.past' },
          { value: 'cancelled', label: 'status.cancelled' },
        ],
      },
    },
  },
});
