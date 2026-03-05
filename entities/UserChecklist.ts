import * as v from 'valibot';

import { defineEntity } from '@donotdev/core';

export const userChecklistEntity = defineEntity({
  name: 'UserChecklist',
  collection: 'user_checklists',

  listFields: ['title', 'progress', 'status'],
  listCardFields: ['title', 'progress'],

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

    templateId: {
      name: 'templateId',
      label: 'templateId',
      type: 'text',
      visibility: 'admin',
      editable: 'create-only',
      validation: { required: false },
    },

    title: {
      name: 'title',
      label: 'title',
      type: 'text',
      visibility: 'owner',
      editable: true,
      validation: { required: true },
    },

    steps: {
      name: 'steps',
      label: 'steps',
      type: 'text',
      visibility: 'owner',
      editable: true,
      validation: {
        required: true,
        schema: v.array(v.object({
          order: v.number(),
          title: v.string(),
          description: v.optional(v.string()),
          links: v.optional(v.array(v.string())),
          completed: v.boolean(),
          completedAt: v.optional(v.nullable(v.string())),
        })),
      },
    },

    progress: {
      name: 'progress',
      label: 'progress',
      type: 'number',
      visibility: 'owner',
      editable: false,
      validation: { required: true, min: 0, max: 100 },
    },

    isCustom: {
      name: 'isCustom',
      label: 'isCustom',
      type: 'switch',
      visibility: 'admin',
      editable: 'create-only',
      validation: { required: true },
    },
    // Custom statuses (framework adds: available, draft, deleted)
    // available = in progress, can change label via i18n
    status: {
      name: 'status',
      label: 'status',
      type: 'select',
      visibility: 'owner',
      validation: {
        options: [
          { value: 'completed', label: 'status.completed' },
        ],
      },
    },
  },
});
