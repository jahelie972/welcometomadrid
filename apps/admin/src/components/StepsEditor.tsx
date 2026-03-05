/**
 * @fileoverview StepsEditor — Éditeur dynamique d'étapes
 * @description Ajouter, supprimer et réordonner des étapes avec titre, description, liens
 */

import { Card, Stack, Text, Badge, Button, Input, Textarea, Separator } from '@donotdev/components';

interface StepLink {
  label: string;
  url: string;
}

interface Step {
  id: string;
  title: string;
  description: string;
  links: StepLink[];
}

interface StepsEditorProps {
  steps: Step[];
  onChange: (steps: Step[]) => void;
}

export default function StepsEditor({ steps, onChange }: StepsEditorProps) {
  const addStep = () => {
    const newStep: Step = {
      id: `step-${Date.now()}`,
      title: '',
      description: '',
      links: [],
    };
    onChange([...steps, newStep]);
  };

  const removeStep = (index: number) => {
    const updated = steps.filter((_, i) => i !== index);
    onChange(updated);
  };

  const moveStep = (index: number, direction: 'up' | 'down') => {
    const target = direction === 'up' ? index - 1 : index + 1;
    if (target < 0 || target >= steps.length) return;
    const updated = [...steps];
    [updated[index], updated[target]] = [updated[target], updated[index]];
    onChange(updated);
  };

  const updateStep = (index: number, field: keyof Step, value: string) => {
    const updated = steps.map((step, i) =>
      i === index ? { ...step, [field]: value } : step,
    );
    onChange(updated);
  };

  const addLink = (stepIndex: number) => {
    const updated = steps.map((step, i) =>
      i === stepIndex
        ? { ...step, links: [...step.links, { label: '', url: '' }] }
        : step,
    );
    onChange(updated);
  };

  const updateLink = (stepIndex: number, linkIndex: number, field: keyof StepLink, value: string) => {
    const updated = steps.map((step, i) => {
      if (i !== stepIndex) return step;
      const links = step.links.map((link, li) =>
        li === linkIndex ? { ...link, [field]: value } : link,
      );
      return { ...step, links };
    });
    onChange(updated);
  };

  const removeLink = (stepIndex: number, linkIndex: number) => {
    const updated = steps.map((step, i) => {
      if (i !== stepIndex) return step;
      return { ...step, links: step.links.filter((_, li) => li !== linkIndex) };
    });
    onChange(updated);
  };

  return (
    <Stack gap="medium">
      {steps.map((step, index) => (
        <Card key={step.id} variant="outline">
          <Stack gap="medium">
            {/* Step header */}
            <Stack direction="row" justify="between" align="center">
              <Stack direction="row" gap="tight" align="center">
                <Badge variant="primary">{index + 1}</Badge>
                <Text weight="semibold">
                  {step.title || `Étape ${index + 1}`}
                </Text>
              </Stack>
              <Stack direction="row" gap="tight">
                <Button
                  variant="outline"
                  onClick={() => moveStep(index, 'up')}
                  disabled={index === 0}
                >
                  Monter
                </Button>
                <Button
                  variant="outline"
                  onClick={() => moveStep(index, 'down')}
                  disabled={index === steps.length - 1}
                >
                  Descendre
                </Button>
                <Button
                  variant="destructive"
                  onClick={() => removeStep(index)}
                >
                  Supprimer
                </Button>
              </Stack>
            </Stack>

            <Separator />

            {/* Step fields */}
            <Input
              label="Titre de l'étape"
              value={step.title}
              onChange={(e) => updateStep(index, 'title', e.target.value)}
              placeholder="Ex: Obtenir le NIE"
              required
            />

            <label>
              Description (optionnelle)
              <Textarea
                value={step.description}
                onChange={(e) => updateStep(index, 'description', e.target.value)}
                placeholder="Décrivez les détails de cette étape..."
              />
            </label>

            {/* Links */}
            <Stack gap="tight">
              <Text level="small" variant="muted">Liens utiles</Text>
              {step.links.map((link, linkIndex) => (
                <Stack key={linkIndex} direction="row" gap="tight" align="center">
                  <Input
                    value={link.label}
                    onChange={(e) => updateLink(index, linkIndex, 'label', e.target.value)}
                    placeholder="Libellé du lien"
                    style={{ flex: 1 }}
                  />
                  <Input
                    value={link.url}
                    onChange={(e) => updateLink(index, linkIndex, 'url', e.target.value)}
                    placeholder="https://..."
                    style={{ flex: 2 }}
                  />
                  <Button
                    variant="outline"
                    onClick={() => removeLink(index, linkIndex)}
                  >
                    Retirer
                  </Button>
                </Stack>
              ))}
              <Button variant="outline" onClick={() => addLink(index)}>
                + Ajouter un lien
              </Button>
            </Stack>
          </Stack>
        </Card>
      ))}

      <Button variant="outline" fullWidth onClick={addStep}>
        + Ajouter une étape
      </Button>
    </Stack>
  );
}

export type { Step, StepLink, StepsEditorProps };
