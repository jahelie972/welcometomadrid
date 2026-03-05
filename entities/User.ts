import { defineEntity } from '@donotdev/core';

export const userEntity = defineEntity({
  name: 'User',
  collection: 'users',

  listFields: ['displayName', 'email', 'situation', 'status'],
  listCardFields: ['avatarUrl', 'displayName', 'situation'],

  access: {
    create: 'user',
    read: 'user',
    update: 'user',
    delete: 'super',
  },

  fields: {
    email: {
      name: 'email',
      label: 'email',
      type: 'email',
      visibility: 'owner',
      editable: false,
      validation: { required: true },
    },

    displayName: {
      name: 'displayName',
      label: 'displayName',
      type: 'text',
      visibility: 'user',
      editable: true,
      validation: { required: true, maxLength: 50 },
    },

    avatarUrl: {
      name: 'avatarUrl',
      label: 'avatarUrl',
      type: 'url',
      visibility: 'user',
      editable: true,
      validation: { required: false },
    },

    situation: {
      name: 'situation',
      label: 'situation',
      type: 'select',
      visibility: 'user',
      editable: true,
      validation: {
        required: false,
        options: [
          { value: 'solo', label: 'situation.solo' },
          { value: 'couple', label: 'situation.couple' },
          { value: 'famille', label: 'situation.famille' },
        ],
      },
    },

    arrivalDate: {
      name: 'arrivalDate',
      label: 'arrivalDate',
      type: 'date',
      visibility: 'user',
      editable: true,
      validation: { required: false },
    },

    budgetMin: {
      name: 'budgetMin',
      label: 'budgetMin',
      type: 'number',
      visibility: 'user',
      editable: true,
      validation: { required: false, min: 0 },
    },

    budgetMax: {
      name: 'budgetMax',
      label: 'budgetMax',
      type: 'number',
      visibility: 'user',
      editable: true,
      validation: { required: false, min: 0 },
    },

    workArea: {
      name: 'workArea',
      label: 'workArea',
      type: 'text',
      visibility: 'user',
      editable: true,
      validation: { required: false },
    },

    hasChildren: {
      name: 'hasChildren',
      label: 'hasChildren',
      type: 'switch',
      visibility: 'user',
      editable: true,
      validation: { required: false },
    },

    childrenAges: {
      name: 'childrenAges',
      label: 'childrenAges',
      type: 'array',
      visibility: 'user',
      editable: true,
      validation: { required: false },
    },

    hasPets: {
      name: 'hasPets',
      label: 'hasPets',
      type: 'switch',
      visibility: 'user',
      editable: true,
      validation: { required: false },
    },

    professionalStatus: {
      name: 'professionalStatus',
      label: 'professionalStatus',
      type: 'select',
      visibility: 'user',
      editable: true,
      validation: {
        required: false,
        options: [
          { value: 'salarie', label: 'professionalStatus.salarie' },
          { value: 'freelance', label: 'professionalStatus.freelance' },
          { value: 'etudiant', label: 'professionalStatus.etudiant' },
          { value: 'retraite', label: 'professionalStatus.retraite' },
          { value: 'digital_nomad', label: 'professionalStatus.digital_nomad' },
        ],
      },
    },

    onboardingCompleted: {
      name: 'onboardingCompleted',
      label: 'onboardingCompleted',
      type: 'switch',
      visibility: 'admin',
      editable: 'admin',
      validation: { required: false },
    },

    // status: framework auto-adds (available, draft, deleted)
    // draft = new user, available = onboarded
  },
});
