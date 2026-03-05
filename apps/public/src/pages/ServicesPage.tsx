/**
 * @fileoverview Services Page — Grid of 10 service categories
 *
 * Displays a grid of 10 service categories with icons.
 * Each card links to /services/:category
 */

import { Briefcase } from 'lucide-react';

import { Section } from '@donotdev/components';
import type { PageMeta } from '@donotdev/core';
import { PageContainer, useNavigate } from '@donotdev/ui';

import { CategoryGrid } from 'shared';

export const NAMESPACE = 'services';

export const meta: PageMeta = {
  namespace: NAMESPACE,
  icon: <Briefcase />,
};

export default function ServicesPage() {
  const navigate = useNavigate();

  return (
    <PageContainer>
      <Section
        title="Trouvez votre partenaire"
      >
        <CategoryGrid
          onCategoryClick={(cat) => navigate(`/services/${cat.slug}`)}
        />
      </Section>
    </PageContainer>
  );
}
