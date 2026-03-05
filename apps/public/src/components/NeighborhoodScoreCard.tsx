/**
 * @fileoverview NeighborhoodScoreCard — Visual score bars for neighborhood
 *
 * Props: scores {family, transport, nightlife, green}.
 * Each score 1-5 displayed as horizontal bar with label and icon.
 */

import { Users, Train, Moon, TreePine } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

import { Card, Stack, Text } from '@donotdev/components';

interface NeighborhoodScoreCardProps {
  scores: {
    family: number;
    transport: number;
    nightlife: number;
    green: number;
  };
}

interface ScoreItem {
  key: keyof NeighborhoodScoreCardProps['scores'];
  label: string;
  icon: LucideIcon;
}

const SCORE_ITEMS: ScoreItem[] = [
  { key: 'family', label: 'Famille', icon: Users },
  { key: 'transport', label: 'Transports', icon: Train },
  { key: 'nightlife', label: 'Vie nocturne', icon: Moon },
  { key: 'green', label: 'Espaces verts', icon: TreePine },
];

function ScoreBar({ score }: { score: number }) {
  return (
    <div
      style={{
        display: 'flex',
        gap: '3px',
        flex: 1,
        alignItems: 'center',
      }}
    >
      {[1, 2, 3, 4, 5].map((segment) => (
        <div
          key={segment}
          style={{
            height: '8px',
            flex: 1,
            borderRadius: '4px',
            backgroundColor: segment <= score ? 'var(--primary)' : 'var(--muted)',
            transition: 'background-color 0.3s ease',
          }}
        />
      ))}
    </div>
  );
}

export function NeighborhoodScoreCard({ scores }: NeighborhoodScoreCardProps) {
  return (
    <Card>
      <Stack direction="column" gap="medium">
        {SCORE_ITEMS.map((item) => {
          const IconComponent = item.icon;
          const score = scores[item.key];
          return (
            <Stack key={item.key} direction="row" gap="medium" align="center">
              <Stack
                direction="row"
                gap="tight"
                align="center"
                style={{ minWidth: '140px' }}
              >
                <IconComponent size={18} style={{ color: 'var(--primary)' }} />
                <Text weight="medium" style={{ fontSize: '14px' }}>{item.label}</Text>
              </Stack>
              <ScoreBar score={score} />
              <Text
                variant="muted"
                weight="semibold"
                style={{
                  minWidth: '32px',
                  textAlign: 'end',
                  fontSize: '14px',
                }}
              >
                {score}/5
              </Text>
            </Stack>
          );
        })}
      </Stack>
    </Card>
  );
}
