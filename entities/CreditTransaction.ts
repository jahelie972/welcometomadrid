import { defineEntity } from '@donotdev/core';

export const creditTransactionEntity = defineEntity({
  name: 'CreditTransaction',
  collection: 'credit_transactions',

  listFields: ['partnerId', 'type', 'amount', 'balanceAfter', 'description'],

  access: {
    create: 'super',
    read: 'admin',
    update: 'super',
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
      editable: false,
      validation: {
        required: true,
        options: [
          { value: 'purchase', label: 'type.purchase' },
          { value: 'spend', label: 'type.spend' },
          { value: 'refund', label: 'type.refund' },
          { value: 'monthly_grant', label: 'type.monthly_grant' },
        ],
      },
    },

    amount: {
      name: 'amount',
      label: 'amount',
      type: 'number',
      visibility: 'admin',
      editable: false,
      validation: { required: true },
    },

    balanceAfter: {
      name: 'balanceAfter',
      label: 'balanceAfter',
      type: 'number',
      visibility: 'admin',
      editable: false,
      validation: { required: true },
    },

    description: {
      name: 'description',
      label: 'description',
      type: 'text',
      visibility: 'admin',
      editable: false,
      validation: { required: true },
    },

    stripeSessionId: {
      name: 'stripeSessionId',
      label: 'stripeSessionId',
      type: 'text',
      visibility: 'admin',
      editable: false,
      validation: { required: false },
    },

    pushCampaignId: {
      name: 'pushCampaignId',
      label: 'pushCampaignId',
      type: 'text',
      visibility: 'admin',
      editable: false,
      validation: { required: false },
    },
  },
});
