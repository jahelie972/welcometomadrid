import * as v from 'valibot';

import { defineEntity } from '@donotdev/core';

export const partnerEntity = defineEntity({
  name: 'Partner',
  collection: 'partners',

  listFields: ['companyName', 'categories', 'status', 'averageRating'],
  listCardFields: ['logo', 'companyName', 'categories', 'averageRating'],

  access: {
    create: 'user',
    read: 'guest',
    update: 'user',
    delete: 'super',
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

    companyName: {
      name: 'companyName',
      label: 'companyName',
      type: 'text',
      visibility: 'guest',
      editable: true,
      validation: { required: true },
    },

    nif: {
      name: 'nif',
      label: 'nif',
      type: 'text',
      visibility: 'admin',
      editable: true,
      validation: { required: true },
    },

    description: {
      name: 'description',
      label: 'description',
      type: 'richtext',
      visibility: 'guest',
      editable: true,
      validation: { required: true },
    },

    logo: {
      name: 'logo',
      label: 'logo',
      type: 'image',
      visibility: 'guest',
      editable: true,
      validation: { required: false },
    },

    categories: {
      name: 'categories',
      label: 'categories',
      type: 'multiselect',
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

    zones: {
      name: 'zones',
      label: 'zones',
      type: 'multiselect',
      visibility: 'guest',
      editable: true,
      validation: { required: true, options: [] },
    },

    languages: {
      name: 'languages',
      label: 'languages',
      type: 'multiselect',
      visibility: 'guest',
      editable: true,
      validation: {
        required: true,
        options: [
          { value: 'fr', label: 'language.fr' },
          { value: 'es', label: 'language.es' },
          { value: 'en', label: 'language.en' },
        ],
      },
    },

    phone: {
      name: 'phone',
      label: 'phone',
      type: 'tel',
      visibility: 'guest',
      editable: true,
      validation: { required: false },
      options: {
        fieldSpecific: {
          defaultCountry: 'ES',
          preferredCountries: ['ES', 'FR'],
          showFlags: true,
        },
      },
    },

    email: {
      name: 'email',
      label: 'email',
      type: 'email',
      visibility: 'guest',
      editable: true,
      validation: { required: true },
    },

    whatsapp: {
      name: 'whatsapp',
      label: 'whatsapp',
      type: 'tel',
      visibility: 'guest',
      editable: true,
      validation: { required: false },
      options: {
        fieldSpecific: {
          defaultCountry: 'ES',
          preferredCountries: ['ES', 'FR'],
          showFlags: true,
        },
      },
    },

    website: {
      name: 'website',
      label: 'website',
      type: 'url',
      visibility: 'guest',
      editable: true,
      validation: { required: false },
    },

    services: {
      name: 'services',
      label: 'services',
      type: 'text',
      visibility: 'guest',
      editable: true,
      validation: {
        required: true,
        schema: v.array(v.object({
          name: v.string(),
          description: v.optional(v.string()),
          priceRange: v.optional(v.string()),
        })),
      },
    },

    photos: {
      name: 'photos',
      label: 'photos',
      type: 'images',
      visibility: 'guest',
      editable: true,
      validation: { required: false },
    },

    schedule: {
      name: 'schedule',
      label: 'schedule',
      type: 'text',
      visibility: 'guest',
      editable: true,
      validation: { required: false },
    },

    // Computed fields (read-only)
    averageRating: {
      name: 'averageRating',
      label: 'averageRating',
      type: 'number',
      visibility: 'guest',
      editable: false,
      validation: { required: false, min: 0, max: 5 },
    },

    reviewCount: {
      name: 'reviewCount',
      label: 'reviewCount',
      type: 'number',
      visibility: 'guest',
      editable: false,
      validation: { required: false, min: 0 },
    },

    totalViews: {
      name: 'totalViews',
      label: 'totalViews',
      type: 'number',
      visibility: 'admin',
      editable: false,
      validation: { required: false, min: 0 },
    },

    totalClicks: {
      name: 'totalClicks',
      label: 'totalClicks',
      type: 'number',
      visibility: 'admin',
      editable: false,
      validation: { required: false, min: 0 },
    },

    rejectionReason: {
      name: 'rejectionReason',
      label: 'rejectionReason',
      type: 'textarea',
      visibility: 'admin',
      editable: 'admin',
      validation: { required: false },
    },

    subscriptionPlan: {
      name: 'subscriptionPlan',
      label: 'subscriptionPlan',
      type: 'select',
      visibility: 'admin',
      editable: 'admin',
      validation: {
        required: true,
        options: [
          { value: 'free', label: 'subscriptionPlan.free' },
          { value: 'starter', label: 'subscriptionPlan.starter' },
          { value: 'pro', label: 'subscriptionPlan.pro' },
        ],
      },
    },

    subscriptionStatus: {
      name: 'subscriptionStatus',
      label: 'subscriptionStatus',
      type: 'select',
      visibility: 'admin',
      editable: 'admin',
      validation: {
        required: true,
        options: [
          { value: 'active', label: 'subscriptionStatus.active' },
          { value: 'expired', label: 'subscriptionStatus.expired' },
          { value: 'cancelled', label: 'subscriptionStatus.cancelled' },
        ],
      },
    },

    creditBalance: {
      name: 'creditBalance',
      label: 'creditBalance',
      type: 'number',
      visibility: 'admin',
      editable: 'admin',
      validation: { required: true, min: 0 },
    },

    boostActive: {
      name: 'boostActive',
      label: 'boostActive',
      type: 'switch',
      visibility: 'guest',
      editable: 'admin',
      validation: { required: false },
    },

    boostExpiresAt: {
      name: 'boostExpiresAt',
      label: 'boostExpiresAt',
      type: 'timestamp',
      visibility: 'admin',
      editable: 'admin',
      validation: { required: false },
    },

    // Custom statuses (framework adds: available, draft, deleted)
    // draft = pending, available = approved, deleted = rejected
    status: {
      name: 'status',
      label: 'status',
      type: 'select',
      visibility: 'admin',
      validation: {
        options: [
          { value: 'suspended', label: 'status.suspended' },
        ],
      },
    },
  },
});
