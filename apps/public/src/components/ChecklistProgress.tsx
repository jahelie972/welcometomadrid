/**
 * @fileoverview ChecklistProgress — Step list with checkboxes and progress
 *
 * Props: steps, onToggleStep, onAddStep, progress.
 * Uses Checkbox, Progress, Card components.
 */

import { useState } from 'react';

import { Plus, ExternalLink } from 'lucide-react';

import { Button, Card, Checkbox, Input, Progress, Separator, Stack, Text } from '@donotdev/components';
import { Link } from '@donotdev/ui';

interface ChecklistStep {
  order: number;
  title: string;
  description?: string;
  links?: Array<{ label: string; url: string }>;
  completed: boolean;
  completedAt?: string | null;
}

interface ChecklistProgressProps {
  steps: ChecklistStep[];
  onToggleStep: (stepIndex: number, completed: boolean) => void;
  onAddStep?: (title: string) => void;
  progress: number;
}

export function ChecklistProgress({ steps, onToggleStep, onAddStep, progress }: ChecklistProgressProps) {
  const [newStepTitle, setNewStepTitle] = useState('');
  const completedCount = steps.filter((s) => s.completed).length;

  const handleAddStep = () => {
    if (newStepTitle.trim() && onAddStep) {
      onAddStep(newStepTitle.trim());
      setNewStepTitle('');
    }
  };

  return (
    <Stack direction="column" gap="medium">
      {/* Progress summary */}
      <Card>
        <Stack direction="column" gap="tight">
          <Stack direction="row" gap="medium" align="center" justify="between">
            <Text weight="semibold">
              {completedCount} / {steps.length} étapes
            </Text>
            <Text variant="muted" weight="semibold">
              {progress}%
            </Text>
          </Stack>
          <Progress value={progress} />
        </Stack>
      </Card>

      {/* Steps list */}
      <Stack direction="column" gap="tight">
        {steps.map((step, index) => (
          <Card key={step.order}>
            <Stack direction="row" gap="medium" align="start">
              <div style={{ paddingTop: '2px' }}>
                <Checkbox
                  checked={step.completed}
                  onCheckedChange={(checked) => onToggleStep(index, !!checked)}
                />
              </div>
              <Stack direction="column" gap="tight" style={{ flex: 1 }}>
                <Text
                  weight="medium"
                  style={{
                    textDecoration: step.completed ? 'line-through' : 'none',
                    color: step.completed ? 'var(--muted-foreground)' : 'var(--foreground)',
                  }}
                >
                  {step.title}
                </Text>
                {step.description && (
                  <Text variant="muted" style={{ fontSize: '13px' }}>
                    {step.description}
                  </Text>
                )}
                {step.links && step.links.length > 0 && (
                  <Stack direction="row" gap="tight" wrap="wrap">
                    {step.links.map((link) => (
                      <Link key={link.url} path={link.url}>
                        <Stack direction="row" gap="tight" align="center">
                          <ExternalLink size={12} style={{ color: 'var(--primary)' }} />
                          <Text
                            variant="muted"
                            level="small"
                            style={{ color: 'var(--primary)' }}
                          >
                            {link.label}
                          </Text>
                        </Stack>
                      </Link>
                    ))}
                  </Stack>
                )}
                {step.completed && step.completedAt && (
                  <Text variant="muted" style={{ fontSize: '11px' }}>
                    Complété le {step.completedAt}
                  </Text>
                )}
              </Stack>
            </Stack>
          </Card>
        ))}
      </Stack>

      {/* Add custom step */}
      {onAddStep && (
        <>
          <Separator />
          <Stack direction="row" gap="tight" align="center">
            <Input
              value={newStepTitle}
              onChange={(e) => setNewStepTitle(e.target.value)}
              placeholder="Ajouter une étape personnalisée..."
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleAddStep();
              }}
              style={{ flex: 1 }}
            />
            <Button
              variant="outline"
              onClick={handleAddStep}
              disabled={!newStepTitle.trim()}
            >
              <Plus size={16} />
              Ajouter
            </Button>
          </Stack>
        </>
      )}
    </Stack>
  );
}
