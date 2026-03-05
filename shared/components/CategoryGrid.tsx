/**
 * @fileoverview CategoryGrid — Generic grid of service categories with icons
 *
 * Shared across all apps. No hardcoded routes — consumers control click behavior
 * via `onCategoryClick`. Uses i18n namespace "categories" for labels.
 */

import { Card, Grid, Stack, Text } from '@donotdev/components';
import { useTranslation } from '@donotdev/core';

import { CATEGORIES, type CategoryDefinition } from '../categories';

interface CategoryGridProps {
  /** Override which categories to show (defaults to all 10) */
  categories?: CategoryDefinition[];
  /** Number of grid columns per breakpoint (defaults to [2, 2, 3, 5]) */
  cols?: number[];
  /** Called when a category card is clicked */
  onCategoryClick?: (category: CategoryDefinition) => void;
}

export function CategoryGrid({
  categories = CATEGORIES,
  cols = [2, 2, 3, 5],
  onCategoryClick,
}: CategoryGridProps) {
  const { t } = useTranslation('categories');

  return (
    <Grid cols={cols}>
      {categories.map((cat) => {
        const IconComponent = cat.icon;
        return (
          <Card
            key={cat.slug}
            clickable
            onClick={() => onCategoryClick?.(cat)}
            style={{ height: '100%', cursor: 'pointer' }}
          >
            <Stack direction="column" align="center" gap="tight" style={{ padding: '8px 0' }}>
              <div
                style={{
                  width: '56px',
                  height: '56px',
                  borderRadius: 'var(--radius-surface)',
                  backgroundColor: 'var(--secondary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <IconComponent size={28} style={{ color: 'var(--primary)' }} />
              </div>
              <Text weight="semibold" style={{ fontSize: '14px', textAlign: 'center' }}>
                {t(cat.nameKey)}
              </Text>
              <Text variant="muted" style={{ fontSize: '12px', textAlign: 'center' }}>
                {t(cat.descriptionKey)}
              </Text>
            </Stack>
          </Card>
        );
      })}
    </Grid>
  );
}
