import { defineEntity } from '@donotdev/core';

export const userFavoriteEntity = defineEntity({
  name: 'UserFavorite',
  collection: 'user_favorites',

  listFields: ['targetType', 'targetId'],

  access: {
    create: 'user',
    read: 'user',
    update: 'user',
    delete: 'user',
  },

  fields: {
    userId: {
      name: 'userId',
      label: 'userId',
      type: 'text',
      visibility: 'admin',
      editable: false,
      validation: { required: true },
    },

    targetType: {
      name: 'targetType',
      label: 'targetType',
      type: 'select',
      visibility: 'owner',
      editable: 'create-only',
      validation: {
        required: true,
        options: [
          { value: 'partner', label: 'targetType.partner' },
          { value: 'bon_plan', label: 'targetType.bon_plan' },
        ],
      },
    },

    targetId: {
      name: 'targetId',
      label: 'targetId',
      type: 'text',
      visibility: 'owner',
      editable: 'create-only',
      validation: { required: true },
    },
  },
});
