import { defineEntity } from '@donotdev/core';

export const contactClickEntity = defineEntity({
  name: 'ContactClick',
  collection: 'contact_clicks',

  listFields: ['partnerId', 'contactType', 'userId'],

  access: {
    create: 'guest',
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
      editable: 'create-only',
      validation: { required: true },
    },

    userId: {
      name: 'userId',
      label: 'userId',
      type: 'text',
      visibility: 'admin',
      editable: 'create-only',
      validation: { required: false },
    },

    contactType: {
      name: 'contactType',
      label: 'contactType',
      type: 'select',
      visibility: 'admin',
      editable: 'create-only',
      validation: {
        required: true,
        options: [
          { value: 'whatsapp', label: 'contactType.whatsapp' },
          { value: 'email', label: 'contactType.email' },
          { value: 'phone', label: 'contactType.phone' },
          { value: 'website', label: 'contactType.website' },
        ],
      },
    },
  },
});
