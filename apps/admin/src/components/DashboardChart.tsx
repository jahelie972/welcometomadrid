/**
 * @fileoverview DashboardChart — Composant de graphique simple
 * @description Visualisation CSS simple sans bibliothèque externe (barres ou lignes)
 */

import { Card, Stack, Text } from '@donotdev/components';

interface ChartDataPoint {
  label: string;
  value: number;
}

interface DashboardChartProps {
  type: 'line' | 'bar';
  title: string;
  data: ChartDataPoint[];
}

export default function DashboardChart({ type, title, data }: DashboardChartProps) {
  const maxValue = Math.max(...data.map((d) => d.value), 1);

  return (
    <Card title={title}>
      <Stack gap="medium">
        {type === 'bar' ? (
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: '4px', height: '160px', padding: '0.5rem 0' }}>
            {data.map((point, index) => {
              const heightPercent = (point.value / maxValue) * 100;
              return (
                <div
                  key={index}
                  style={{
                    flex: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'flex-end',
                    height: '100%',
                  }}
                >
                  <Text
                    level="small"
                    variant="muted"
                    style={{ fontSize: '0.6rem', marginBottom: '2px' }}
                  >
                    {point.value}
                  </Text>
                  <div
                    style={{
                      width: '100%',
                      maxWidth: '32px',
                      height: `${heightPercent}%`,
                      minHeight: '2px',
                      backgroundColor: 'var(--primary)',
                      borderRadius: '2px 2px 0 0',
                      opacity: 0.8,
                      transition: 'height 0.3s ease',
                    }}
                  />
                  <Text
                    level="small"
                    variant="muted"
                    style={{ fontSize: '0.55rem', marginTop: '4px', whiteSpace: 'nowrap' }}
                  >
                    {point.label}
                  </Text>
                </div>
              );
            })}
          </div>
        ) : (
          <div style={{ position: 'relative', height: '160px', padding: '0.5rem 0' }}>
            {/* Grid lines */}
            {[0, 25, 50, 75, 100].map((percent) => (
              <div
                key={percent}
                style={{
                  position: 'absolute',
                  insetInlineStart: 0,
                  insetInlineEnd: 0,
                  bottom: `${percent}%`,
                  height: '1px',
                  backgroundColor: 'var(--border)',
                  opacity: 0.5,
                }}
              />
            ))}

            {/* Line chart via SVG */}
            <svg
              viewBox={`0 0 ${data.length * 40} 160`}
              style={{ width: '100%', height: '100%' }}
              preserveAspectRatio="none"
            >
              {/* Area fill */}
              <path
                d={
                  `M 0 160 ` +
                  data
                    .map((point, i) => {
                      const x = i * (data.length > 1 ? (data.length * 40 - 20) / (data.length - 1) : 20) + 10;
                      const y = 160 - (point.value / maxValue) * 140;
                      return `L ${x} ${y}`;
                    })
                    .join(' ') +
                  ` L ${(data.length - 1) * (data.length > 1 ? (data.length * 40 - 20) / (data.length - 1) : 20) + 10} 160 Z`
                }
                fill="var(--primary)"
                opacity="0.1"
              />
              {/* Line */}
              <polyline
                points={data
                  .map((point, i) => {
                    const x = i * (data.length > 1 ? (data.length * 40 - 20) / (data.length - 1) : 20) + 10;
                    const y = 160 - (point.value / maxValue) * 140;
                    return `${x},${y}`;
                  })
                  .join(' ')}
                fill="none"
                stroke="var(--primary)"
                strokeWidth="2"
              />
              {/* Dots */}
              {data.map((point, i) => {
                const x = i * (data.length > 1 ? (data.length * 40 - 20) / (data.length - 1) : 20) + 10;
                const y = 160 - (point.value / maxValue) * 140;
                return (
                  <circle
                    key={i}
                    cx={x}
                    cy={y}
                    r="3"
                    fill="var(--primary)"
                  />
                );
              })}
            </svg>

            {/* Labels */}
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '4px' }}>
              {data
                .filter((_, i) => i % Math.ceil(data.length / 6) === 0 || i === data.length - 1)
                .map((point, index) => (
                  <Text
                    key={index}
                    level="small"
                    variant="muted"
                    style={{ fontSize: '0.55rem' }}
                  >
                    {point.label}
                  </Text>
                ))}
            </div>
          </div>
        )}
      </Stack>
    </Card>
  );
}

export type { ChartDataPoint, DashboardChartProps };
