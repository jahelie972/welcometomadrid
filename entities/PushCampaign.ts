import * as v from 'valibot';

import { defineEntity } from '@donotdev/core';

export const pushCampaignEntity = defineEntity({
  name: 'PushCampaign',
  collection: 'push_campaigns',

  listFields: ['partnerId', 'type', 'creditCost', 'status'],
  listCardFields: ['type', 'message', 'status'],

  access: {
    create: 'admin',
    read: 'admin',
    update: 'admin',
    delete: 'super',
  },

  fields: {
    partnerId: {
      name: 'partnerId',
      label: 'partnerId',
      type: 'text',
      visibility: 'admin',
      editable: false,
      validation: { required: true },
    },

    type: {
      name: 'type',
      label: 'type',
      type: 'select',
      visibility: 'admin',
      editable: 'create-only',
      validation: {
        required: true,
        options: [
          { value: 'boost_list', label: 'type.boost_list' },
          { value: 'push_notification', label: 'type.push_notification' },
        ],
      },
    },

    creditCost: {
      name: 'creditCost',
      label: 'creditCost',
      type: 'number',
      visibility: 'admin',
      editable: false,
      validation: { required: true, min: 1 },
    },

    message: {
      name: 'message',
      label: 'message',
      type: 'textarea',
      visibility: 'admin',
      editable: true,
      validation: { required: false, maxLength: 500 },
    },

    targetFilters: {
      name: 'targetFilters',
      label: 'targetFilters',
      type: 'text',
      visibility: 'admin',
      editable: true,
      validation: {
        required: false,
        schema: v.optional(v.array(v.object({
          field: v.string(),
          value: v.string(),
        }))),
      },
    },

    rejectionReason: {
      name: 'rejectionReason',
      label: 'rejectionReason',
      type: 'textarea',
      visibility: 'admin',
      editable: 'admin',
      validation: { required: false },
    },

    startsAt: {
      name: 'startsAt',
      label: 'startsAt',
      type: 'timestamp',
      visibility: 'admin',
      editable: 'admin',
      validation: { required: false },
    },

    expiresAt: {
      name: 'expiresAt',
      label: 'expiresAt',
      type: 'timestamp',
      visibility: 'admin',
      editable: 'admin',
      validation: { required: false },
    },

    impressions: {
      name: 'impressions',
      label: 'impressions',
      type: 'number',
      visibility: 'admin',
      editable: false,
      validation: { required: false, min: 0 },
    },

    clicks: {
      name: 'clicks',
      label: 'clicks',
      type: 'number',
      visibility: 'admin',
      editable: false,
      validation: { required: false, min: 0 },
    },

    // Custom statuses (framework adds: available, draft, deleted)
    // draft = pending, available = active, deleted = rejected
    status: {
      name: 'status',
      label: 'status',
      type: 'select',
      visibility: 'admin',
      validation: {
        options: [
          { value: 'approved', label: 'status.approved' },
          { value: 'completed', label: 'status.completed' },
          { value: 'expired', label: 'status.expired' },
        ],
      },
    },
  },
});
