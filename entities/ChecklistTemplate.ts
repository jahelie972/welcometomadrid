import * as v from 'valibot';

import { defineEntity } from '@donotdev/core';

export const checklistTemplateEntity = defineEntity({
  name: 'ChecklistTemplate',
  collection: 'checklist_templates',

  listFields: ['title', 'category', 'targetProfiles', 'status'],
  listCardFields: ['title', 'category', 'description'],

  access: {
    create: 'super',
    read: 'guest',
    update: 'super',
    delete: 'super',
  },

  fields: {
    title: {
      name: 'title',
      label: 'title',
      type: 'text',
      visibility: 'guest',
      editable: 'admin',
      validation: { required: true },
    },

    description: {
      name: 'description',
      label: 'description',
      type: 'textarea',
      visibility: 'guest',
      editable: 'admin',
      validation: { required: false },
    },

    targetProfiles: {
      name: 'targetProfiles',
      label: 'targetProfiles',
      type: 'multiselect',
      visibility: 'admin',
      editable: 'admin',
      validation: {
        required: true,
        options: [
          { value: 'solo', label: 'targetProfile.solo' },
          { value: 'couple', label: 'targetProfile.couple' },
          { value: 'famille', label: 'targetProfile.famille' },
          { value: 'salarie', label: 'targetProfile.salarie' },
          { value: 'freelance', label: 'targetProfile.freelance' },
          { value: 'etudiant', label: 'targetProfile.etudiant' },
          { value: 'retraite', label: 'targetProfile.retraite' },
          { value: 'digital_nomad', label: 'targetProfile.digital_nomad' },
        ],
      },
    },

    category: {
      name: 'category',
      label: 'category',
      type: 'select',
      visibility: 'guest',
      editable: 'admin',
      validation: {
        required: true,
        options: [
          { value: 'administratif', label: 'category.administratif' },
          { value: 'logement', label: 'category.logement' },
          { value: 'quotidien', label: 'category.quotidien' },
          { value: 'social', label: 'category.social' },
          { value: 'finance', label: 'category.finance' },
        ],
      },
    },

    steps: {
      name: 'steps',
      label: 'steps',
      type: 'text',
      visibility: 'guest',
      editable: 'admin',
      validation: {
        required: true,
        schema: v.array(v.object({
          order: v.number(),
          title: v.string(),
          description: v.optional(v.string()),
          links: v.optional(v.array(v.string())),
        })),
      },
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
