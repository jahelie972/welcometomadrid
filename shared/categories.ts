/**
 * @fileoverview SSOT for service categories across all apps
 *
 * 10 categories matching the Partner entity's `category` field.
 * Each entry carries its slug, entity value, i18n keys, and Lucide icon.
 */

import type { LucideIcon } from 'lucide-react';
import {
  Truck,
  Home,
  Wifi,
  Sparkles,
  Wrench,
  Languages,
  Heart,
  Scale,
  Shield,
  Utensils,
  Palmtree,
  Car,
  GraduationCap,
  MoreHorizontal,
} from 'lucide-react';

export interface CategoryDefinition {
  /** URL-friendly slug (e.g. "internet-telecom") */
  slug: string;
  /** Entity value stored in DB (e.g. "internet_telecom") */
  value: string;
  /** i18n key for the category name */
  nameKey: string;
  /** i18n key for the category description */
  descriptionKey: string;
  /** Lucide icon component */
  icon: LucideIcon;
}

export const CATEGORIES: CategoryDefinition[] = [
  { slug: 'demenagement', value: 'demenagement', nameKey: 'demenagement.name', descriptionKey: 'demenagement.description', icon: Truck },
  { slug: 'logement', value: 'logement', nameKey: 'logement.name', descriptionKey: 'logement.description', icon: Home },
  { slug: 'internet-telecom', value: 'internet_telecom', nameKey: 'internet_telecom.name', descriptionKey: 'internet_telecom.description', icon: Wifi },
  { slug: 'menage', value: 'menage', nameKey: 'menage.name', descriptionKey: 'menage.description', icon: Sparkles },
  { slug: 'bricolage-plomberie', value: 'bricolage_plomberie', nameKey: 'bricolage_plomberie.name', descriptionKey: 'bricolage_plomberie.description', icon: Wrench },
  { slug: 'cours-traduction', value: 'cours_traduction', nameKey: 'cours_traduction.name', descriptionKey: 'cours_traduction.description', icon: Languages },
  { slug: 'sante', value: 'sante', nameKey: 'sante.name', descriptionKey: 'sante.description', icon: Heart },
  { slug: 'juridique-fiscal', value: 'juridique_fiscal', nameKey: 'juridique_fiscal.name', descriptionKey: 'juridique_fiscal.description', icon: Scale },
  { slug: 'assurance-banque', value: 'assurance_banque', nameKey: 'assurance_banque.name', descriptionKey: 'assurance_banque.description', icon: Shield },
  { slug: 'gastronomie', value: 'gastronomie', nameKey: 'gastronomie.name', descriptionKey: 'gastronomie.description', icon: Utensils },
  { slug: 'culture-loisirs', value: 'culture_loisirs', nameKey: 'culture_loisirs.name', descriptionKey: 'culture_loisirs.description', icon: Palmtree },
  { slug: 'transport', value: 'transport', nameKey: 'transport.name', descriptionKey: 'transport.description', icon: Car },
  { slug: 'education', value: 'education', nameKey: 'education.name', descriptionKey: 'education.description', icon: GraduationCap },
  { slug: 'autres', value: 'autres', nameKey: 'autres.name', descriptionKey: 'autres.description', icon: MoreHorizontal },
];

export function getCategoryBySlug(slug: string): CategoryDefinition | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}

export function getCategoryByValue(value: string): CategoryDefinition | undefined {
  return CATEGORIES.find((c) => c.value === value);
}
