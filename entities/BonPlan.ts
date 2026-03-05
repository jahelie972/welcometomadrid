import { defineEntity } from '@donotdev/core';

export const bonPlanEntity = defineEntity({
  name: 'BonPlan',
  collection: 'bon_plans',

  listFields: ['title', 'category', 'validFrom', 'validUntil', 'status'],
  listCardFields: ['image', 'title', 'category', 'validUntil'],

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

    category: {
      name: 'category',
      label: 'category',
      type: 'select',
      visibility: 'guest',
      editable: true,
      validation: {
        required: true,
        options: [
          { value: 'demenagement', label: 'category.demenagement' },
          { value: 'logement', label: 'category.logement' },
          { value: 'internet_telecom', label: 'category.internet_telecom' },
          { value: 'menage', label: 'category.menage' },
          { value: 'bricolage_plomberie', label: 'category.bricolage_plomberie' },
          { value: 'cours_traduction', label: 'category.cours_traduction' },
          { value: 'sante', label: 'category.sante' },
          { value: 'juridique_fiscal', label: 'category.juridique_fiscal' },
          { value: 'assurance_banque', label: 'category.assurance_banque' },
          { value: 'gastronomie', label: 'category.gastronomie' },
          { value: 'culture_loisirs', label: 'category.culture_loisirs' },
          { value: 'transport', label: 'category.transport' },
          { value: 'education', label: 'category.education' },
          { value: 'autres', label: 'category.autres' },
        ],
      },
    },

    validFrom: {
      name: 'validFrom',
      label: 'validFrom',
      type: 'date',
      visibility: 'guest',
      editable: true,
      validation: { required: true },
    },

    validUntil: {
      name: 'validUntil',
      label: 'validUntil',
      type: 'date',
      visibility: 'guest',
      editable: true,
      validation: { required: true },
    },

    conditions: {
      name: 'conditions',
      label: 'conditions',
      type: 'textarea',
      visibility: 'guest',
      editable: true,
      validation: { required: false },
    },

    isSponsored: {
      name: 'isSponsored',
      label: 'isSponsored',
      type: 'switch',
      visibility: 'guest',
      editable: 'admin',
      validation: { required: false },
    },

    // Custom statuses (framework adds: available, draft, deleted)
    status: {
      name: 'status',
      label: 'status',
      type: 'select',
      visibility: 'admin',
      validation: {
        options: [
          { value: 'expired', label: 'status.expired' },
        ],
      },
    },
  },
});
