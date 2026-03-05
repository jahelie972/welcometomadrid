import { defineEntity } from '@donotdev/core';

export const neighborhoodEntity = defineEntity({
  name: 'Neighborhood',
  collection: 'neighborhoods',

  listFields: ['name', 'zone', 'rentMin', 'rentMax', 'status'],
  listCardFields: ['images', 'name', 'zone', 'vibe'],

  access: {
    create: 'super',
    read: 'guest',
    update: 'super',
    delete: 'super',
  },

  fields: {
    name: {
      name: 'name',
      label: 'name',
      type: 'text',
      visibility: 'guest',
      editable: 'admin',
      validation: { required: true },
    },

    zone: {
      name: 'zone',
      label: 'zone',
      type: 'select',
      visibility: 'guest',
      editable: 'admin',
      validation: {
        required: true,
        options: [
          { value: 'madrid_center', label: 'zone.madrid_center' },
          { value: 'suburb', label: 'zone.suburb' },
        ],
      },
    },

    description: {
      name: 'description',
      label: 'description',
      type: 'richtext',
      visibility: 'guest',
      editable: 'admin',
      validation: { required: true },
    },

    vibe: {
      name: 'vibe',
      label: 'vibe',
      type: 'text',
      visibility: 'guest',
      editable: 'admin',
      validation: { required: true },
    },

    rentMin: {
      name: 'rentMin',
      label: 'rentMin',
      type: 'number',
      visibility: 'guest',
      editable: 'admin',
      validation: { required: true, min: 0 },
    },

    rentMax: {
      name: 'rentMax',
      label: 'rentMax',
      type: 'number',
      visibility: 'guest',
      editable: 'admin',
      validation: { required: true, min: 0 },
    },

    scoreFamily: {
      name: 'scoreFamily',
      label: 'scoreFamily',
      type: 'number',
      visibility: 'guest',
      editable: 'admin',
      validation: { required: true, min: 1, max: 5 },
    },

    scoreTransport: {
      name: 'scoreTransport',
      label: 'scoreTransport',
      type: 'number',
      visibility: 'guest',
      editable: 'admin',
      validation: { required: true, min: 1, max: 5 },
    },

    scoreNightlife: {
      name: 'scoreNightlife',
      label: 'scoreNightlife',
      type: 'number',
      visibility: 'guest',
      editable: 'admin',
      validation: { required: true, min: 1, max: 5 },
    },

    scoreGreen: {
      name: 'scoreGreen',
      label: 'scoreGreen',
      type: 'number',
      visibility: 'guest',
      editable: 'admin',
      validation: { required: true, min: 1, max: 5 },
    },

    amenities: {
      name: 'amenities',
      label: 'amenities',
      type: 'array',
      visibility: 'guest',
      editable: 'admin',
      validation: { required: false },
    },

    images: {
      name: 'images',
      label: 'images',
      type: 'images',
      visibility: 'guest',
      editable: 'admin',
      validation: { required: false },
    },

    sortOrder: {
      name: 'sortOrder',
      label: 'sortOrder',
      type: 'number',
      visibility: 'admin',
      editable: 'admin',
      validation: { required: false },
    },

    // status: framework auto-adds (available, draft, deleted)
    // draft = draft, available = published
  },
});
