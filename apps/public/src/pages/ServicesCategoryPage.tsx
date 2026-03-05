/**
 * @fileoverview Services Category Page — Partners filtered by category
 *
 * Uses EntityCardList — entity is the SSOT.
 */

import { Briefcase } from 'lucide-react';

import { Section } from '@donotdev/components';
import type { PageMeta } from '@donotdev/core';
import { PageContainer, useParams } from '@donotdev/ui';
import { EntityCardList } from '@donotdev/ui';
import { partnerEntity } from 'entities';

export const NAMESPACE = 'services-category';

export const meta: PageMeta = {
  namespace: NAMESPACE,
  icon: <Briefcase />,
  route: '/services/:category',
  hideFromMenu: true,
};

const categoryLabels: Record<string, string> = {
  demenagement: 'Déménagement',
  logement: 'Logement',
  internet_telecom: 'Internet & Télécom',
  menage: 'Ménage',
  bricolage_plomberie: 'Bricolage & Plomberie',
  cours_traduction: 'Cours & Traduction',
  sante: 'Santé',
  juridique_fiscal: 'Juridique & Fiscal',
  assurance_banque: 'Assurance & Banque',
  autres: 'Autres',
};

export default function ServicesCategoryPage() {
  const { category } = useParams();
  const categoryLabel = categoryLabels[category as keyof typeof categoryLabels] || category || 'Services';

  return (
    <PageContainer>
      <Section>
        <EntityCardList
          entity={partnerEntity}
          basePath="/services"
          cols={[1, 2, 3, 3]}
        />
      </Section>
    </PageContainer>
  );
}
