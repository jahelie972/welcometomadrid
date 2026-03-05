import { defineEntity } from '@donotdev/core';

export const reviewEntity = defineEntity({
  name: 'Review',
  collection: 'reviews',

  listFields: ['authorName', 'partnerId', 'rating', 'status'],
  listCardFields: ['authorName', 'rating', 'comment'],

  access: {
    create: 'user',
    read: 'guest',
    update: 'admin',
    delete: 'super',
  },

  fields: {
    partnerId: {
      name: 'partnerId',
      label: 'partnerId',
      type: 'text',
      visibility: 'guest',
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

    authorName: {
      name: 'authorName',
      label: 'authorName',
      type: 'text',
      visibility: 'guest',
      editable: 'create-only',
      validation: { required: true },
    },

    rating: {
      name: 'rating',
      label: 'rating',
      type: 'number',
      visibility: 'guest',
      editable: true,
      validation: { required: true, min: 1, max: 5 },
    },

    comment: {
      name: 'comment',
      label: 'comment',
      type: 'textarea',
      visibility: 'guest',
      editable: true,
      validation: { required: true, maxLength: 500 },
    },

    reportedBy: {
      name: 'reportedBy',
      label: 'reportedBy',
      type: 'array',
      visibility: 'admin',
      editable: 'admin',
      validation: { required: false },
    },

    partnerResponse: {
      name: 'partnerResponse',
      label: 'partnerResponse',
      type: 'textarea',
      visibility: 'guest',
      editable: 'admin',
      validation: { required: false, maxLength: 500 },
    },

    partnerResponseAt: {
      name: 'partnerResponseAt',
      label: 'partnerResponseAt',
      type: 'timestamp',
      visibility: 'guest',
      editable: 'admin',
      validation: { required: false },
    },

    // status: framework auto-adds (available, draft, deleted)
    // available = visible, deleted = hidden
  },
});
