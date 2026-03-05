/**
 * @fileoverview ServiceEditor — Editeur dynamique de services
 *
 * Permet d'ajouter, modifier et supprimer des lignes de services.
 * Chaque service a un nom, une description, un prix minimum et un prix maximum.
 */

import { useState } from 'react';

import { Plus, Trash2, GripVertical } from 'lucide-react';

import { Stack, Text, Button, Input, Textarea, Separator, Card } from '@donotdev/components';

export interface ServiceItem {
  id: string;
  name: string;
  description: string;
  priceMin: string;
  priceMax: string;
}

export interface ServiceEditorProps {
  services: ServiceItem[];
  onChange: (services: ServiceItem[]) => void;
}

function generateId() {
  return `svc_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

export function ServiceEditor({ services, onChange }: ServiceEditorProps) {
  const [editingServices, setEditingServices] = useState<ServiceItem[]>(services);

  const updateServices = (updated: ServiceItem[]) => {
    setEditingServices(updated);
    onChange(updated);
  };

  const addService = () => {
    updateServices([
      ...editingServices,
      { id: generateId(), name: '', description: '', priceMin: '', priceMax: '' },
    ]);
  };

  const removeService = (id: string) => {
    updateServices(editingServices.filter((s) => s.id !== id));
  };

  const updateField = (id: string, field: keyof ServiceItem, value: string) => {
    updateServices(
      editingServices.map((s) =>
        s.id === id ? { ...s, [field]: value } : s
      )
    );
  };

  return (
    <Stack gap="medium">
      {editingServices.length === 0 && (
        <Card>
          <Stack align="center" gap="tight" style={{ padding: '1.5rem 0' }}>
            <Text variant="muted">Aucun service ajoute pour le moment.</Text>
            <Text level="small" variant="muted">
              Ajoutez vos services pour que les clients sachent ce que vous proposez.
            </Text>
          </Stack>
        </Card>
      )}

      {editingServices.map((service, index) => (
        <Card key={service.id}>
          <Stack gap="tight">
            <Stack direction="row" gap="tight" align="center" justify="between">
              <Stack direction="row" gap="tight" align="center">
                <GripVertical size={16} style={{ color: 'var(--muted-foreground)', cursor: 'grab' }} />
                <Text level="small" variant="muted" weight="semibold">
                  Service {index + 1}
                </Text>
              </Stack>
              <Button
                variant="ghost"
                onClick={() => removeService(service.id)}
              >
                <Trash2 size={14} style={{ color: 'var(--destructive)' }} />
              </Button>
            </Stack>

            <Input
              label="Nom du service"
              placeholder="Ex: Consultation juridique, Cours de francais..."
              value={service.name}
              onChange={(e) => updateField(service.id, 'name', e.target.value)}
              required
            />

            <Textarea
              placeholder="Description du service (optionnel)"
              value={service.description}
              onChange={(e) => updateField(service.id, 'description', e.target.value)}
              rows={2}
            />

            <Stack direction="row" gap="tight">
              <Input
                label="Prix min (EUR)"
                type="number"
                placeholder="0"
                value={service.priceMin}
                onChange={(e) => updateField(service.id, 'priceMin', e.target.value)}
              />
              <Input
                label="Prix max (EUR)"
                type="number"
                placeholder="0"
                value={service.priceMax}
                onChange={(e) => updateField(service.id, 'priceMax', e.target.value)}
              />
            </Stack>

            {index < editingServices.length - 1 && <Separator />}
          </Stack>
        </Card>
      ))}

      <Button
        variant="outline"
        onClick={addService}
        fullWidth
      >
        <Plus size={16} />
        Ajouter un service
      </Button>

      {editingServices.length > 0 && (
        <Text level="small" variant="muted" align="end">
          {editingServices.length} service{editingServices.length > 1 ? 's' : ''} configure{editingServices.length > 1 ? 's' : ''}
        </Text>
      )}
    </Stack>
  );
}
