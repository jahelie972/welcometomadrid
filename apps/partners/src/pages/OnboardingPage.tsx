/**
 * @fileoverview OnboardingPage — Assistant de configuration partenaire
 *
 * Wizard 6 étapes : entreprise, services, zones, langues, contact, photos.
 * Stepper UI propre avec progression.
 */

import { useState } from 'react';

import {
  ClipboardList,
  Building2,
  Briefcase,
  MapPin,
  Globe,
  Phone,
  Camera,
  ArrowLeft,
  ArrowRight,
  Check,
  Upload,
  Image,
  Plus,
  Trash2,
} from 'lucide-react';

import { CATEGORIES } from 'shared';

import {
  Section,
  Card,
  Grid,
  Stack,
  Text,
  Button,
  Badge,
  Separator,
  Input,
  Textarea,
  Select,
  Checkbox,
  Progress,
  Alert,
} from '@donotdev/components';
import type { PageMeta } from '@donotdev/core';
import { useTranslation } from '@donotdev/core';
import { PageContainer, Link } from '@donotdev/ui';

export const NAMESPACE = 'onboarding';

export const meta: PageMeta = {
  namespace: NAMESPACE,
  icon: <ClipboardList />,
  route: '/onboarding',
  // auth: true,
  hideFromMenu: true,
};

const steps = [
  { id: 1, label: 'Entreprise', icon: Building2, description: 'Informations de base' },
  { id: 2, label: 'Services', icon: Briefcase, description: 'Vos services et catégories' },
  { id: 3, label: 'Zones', icon: MapPin, description: "Zones d'intervention" },
  { id: 4, label: 'Langues', icon: Globe, description: 'Langues et horaires' },
  { id: 5, label: 'Contact', icon: Phone, description: 'Coordonnées' },
  { id: 6, label: 'Photos', icon: Camera, description: 'Galerie photos' },
];

function useCategoryOptions() {
  const { t } = useTranslation('categories');
  return CATEGORIES.map((c) => ({
    value: c.value,
    label: t(c.nameKey),
  }));
}

const zones = [
  'Malasana', 'Chueca', 'Lavapies', 'Sol', 'La Latina', 'Salamanca',
  'Chamberi', 'Retiro', 'Arguelles', 'Moncloa', 'Tetuan', 'Chamartin',
  'Hortaleza', 'Fuencarral', 'Usera', 'Carabanchel', 'Vallecas',
  'Moratalaz', 'Ciudad Lineal', 'San Blas', 'Barajas', 'Villaverde',
  'Latina', 'Atocha', 'Opera',
];

export default function OnboardingPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const categoryOptions = useCategoryOptions();
  const progressPercent = Math.round((currentStep / steps.length) * 100);

  return (
    <PageContainer>
      {/* En-tête */}
      <Section>
        <Stack gap="tight">
          <Text level="h2" style={{ fontSize: '1.5rem' }}>Complétez votre profil partenaire</Text>
          <Text variant="muted">
            Complétez les 6 étapes ci-dessous pour soumettre votre fiche à la validation.
          </Text>
        </Stack>
      </Section>

      {/* Stepper */}
      <Section>
        <Card>
          <Stack gap="medium">
            {/* Progress bar */}
            <Stack direction="row" gap="tight" align="center" justify="between">
              <Text level="small" weight="semibold">
                Étape {currentStep} sur {steps.length}
              </Text>
              <Text level="small" variant="muted">{progressPercent}% complété</Text>
            </Stack>
            <Progress value={progressPercent} />

            {/* Step indicators */}
            <Stack direction="row" gap="tight" align="center" justify="between" wrap="wrap">
              {steps.map((step) => {
                const StepIcon = step.icon;
                const isActive = step.id === currentStep;
                const isCompleted = step.id < currentStep;

                return (
                  <Stack
                    key={step.id}
                    direction="column"
                    align="center"
                    gap="tight"
                    style={{
                      cursor: 'pointer',
                      opacity: isActive || isCompleted ? 1 : 0.5,
                      minWidth: 80,
                    }}
                    onClick={() => setCurrentStep(step.id)}
                  >
                    <span style={{
                      display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                      width: 40, height: 40, borderRadius: '50%',
                      background: isCompleted
                        ? 'var(--success)'
                        : isActive
                          ? 'var(--primary)'
                          : 'var(--muted)',
                      color: isCompleted || isActive
                        ? '#fff'
                        : 'var(--muted-foreground)',
                      transition: 'all 0.2s',
                    }}>
                      {isCompleted ? <Check size={18} /> : <StepIcon size={18} />}
                    </span>
                    <Text
                      level="small"
                      style={{
                        fontWeight: isActive ? 700 : 400,
                        color: isActive ? 'var(--foreground)' : 'var(--muted-foreground)',
                      }}
                    >
                      {step.label}
                    </Text>
                  </Stack>
                );
              })}
            </Stack>
          </Stack>
        </Card>
      </Section>

      <Separator />

      {/* Étape 1 : Entreprise */}
      {currentStep === 1 && (
        <Section title="Informations de l'entreprise">
          <Text variant="muted">Renseignez les informations de base de votre activité</Text>
          <Grid cols={[1, 1, 2, 2]}>
            <Card title="Identité">
              <Stack gap="medium">
                <Input
                  label="Nom de l'entreprise"
                  placeholder="Ex: Cabinet Dupont Avocats"
                  required
                />
                <Input
                  label="NIF (Numéro d'Identification Fiscale)"
                  placeholder="Ex: B12345678"
                  required
                />
                <Textarea
                  placeholder="Décrivez votre activité en quelques phrases..."
                  rows={4}
                />
              </Stack>
            </Card>
            <Card title="Logo de l'entreprise">
              <Stack gap="medium" align="center" style={{ padding: '2rem 0' }}>
                <Stack align="center" justify="center" style={{
                  width: 120, height: 120, borderRadius: '50%',
                  background: 'var(--muted)',
                  border: '2px dashed var(--border)', cursor: 'pointer',
                }}>
                  <Building2 size={40} style={{ color: 'var(--muted-foreground)' }} />
                </Stack>
                <Button variant="outline">
                  <Upload size={14} />
                  Télécharger un logo
                </Button>
                <Text level="small" variant="muted">JPG, PNG. Maximum 2 Mo.</Text>
              </Stack>
            </Card>
          </Grid>
        </Section>
      )}

      {/* Étape 2 : Services */}
      {currentStep === 2 && (
        <Section title="Services et catégories">
          <Text variant="muted">Définissez ce que vous proposez</Text>
          <Stack gap="medium">
            <Card title="Catégorie principale">
              <Stack gap="medium">
                <Select
                  label="Catégorie"
                  placeholder="Sélectionnez votre catégorie principale"
                  options={categoryOptions}
                  onValueChange={() => {}}
                  required
                />
                <Text level="small" variant="muted">
                  Vous pourrez ajouter des catégories supplémentaires plus tard depuis votre fiche.
                </Text>
              </Stack>
            </Card>

            <Card title="Services proposés">
              <Stack gap="medium">
                <Alert
                  variant="info"
                  description="Ajoutez vos principaux services avec une description et une fourchette de prix. Vous pourrez les modifier à tout moment depuis votre fiche."
                />
                {[1, 2].map((idx) => (
                  <Card key={idx}>
                    <Stack gap="tight">
                      <Stack direction="row" gap="tight" align="center" justify="between">
                        <Text level="small" variant="muted" weight="semibold">Service {idx}</Text>
                        <Button variant="ghost">
                          <Trash2 size={14} style={{ color: 'var(--destructive)' }} />
                        </Button>
                      </Stack>
                      <Input label="Nom du service" placeholder="Ex: Consultation juridique" />
                      <Textarea placeholder="Description du service (optionnel)" rows={2} />
                      <Stack direction="row" gap="tight">
                        <Input label="Prix min (EUR)" type="number" placeholder="0" />
                        <Input label="Prix max (EUR)" type="number" placeholder="0" />
                      </Stack>
                    </Stack>
                  </Card>
                ))}
                <Button variant="outline" fullWidth>
                  <Plus size={16} />
                  Ajouter un service
                </Button>
              </Stack>
            </Card>
          </Stack>
        </Section>
      )}

      {/* Étape 3 : Zones */}
      {currentStep === 3 && (
        <Section title="Zones d'intervention">
          <Text variant="muted">Sélectionnez les quartiers où vous exercez</Text>
          <Card>
            <Stack gap="medium">
              <Text level="body">
                Sélectionnez les quartiers de Madrid où vous pouvez intervenir. Cela permettra aux clients de vous trouver dans leur zone.
              </Text>
              <Stack direction="row" gap="tight" wrap="wrap">
                {zones.map((zone) => (
                  <Badge
                    key={zone}
                    variant="outline"
                    style={{ cursor: 'pointer', padding: '0.5rem 0.75rem' }}
                  >
                    {zone}
                  </Badge>
                ))}
              </Stack>
              <Text level="small" variant="muted">
                Cliquez pour sélectionner/désélectionner un quartier. Vous pouvez en choisir autant que nécessaire.
              </Text>
            </Stack>
          </Card>
        </Section>
      )}

      {/* Étape 4 : Langues et horaires */}
      {currentStep === 4 && (
        <Section title="Langues et horaires">
          <Text variant="muted">Indiquez les langues parlées et vos horaires</Text>
          <Grid cols={[1, 1, 2, 2]}>
            <Card title="Langues parlées">
              <Stack gap="medium">
                <Stack direction="row" gap="tight" align="center">
                  <Checkbox checked onCheckedChange={() => {}} />
                  <Text level="body">Français</Text>
                </Stack>
                <Stack direction="row" gap="tight" align="center">
                  <Checkbox onCheckedChange={() => {}} />
                  <Text level="body">Espagnol</Text>
                </Stack>
                <Stack direction="row" gap="tight" align="center">
                  <Checkbox onCheckedChange={() => {}} />
                  <Text level="body">Anglais</Text>
                </Stack>
                <Text level="small" variant="muted">
                  Au moins une langue doit être sélectionnée.
                </Text>
              </Stack>
            </Card>

            <Card title="Horaires d'ouverture">
              <Stack gap="medium">
                <Textarea
                  placeholder="Ex: Lun-Ven: 9h-18h&#10;Sam: 10h-14h&#10;Dimanche: Fermé"
                  rows={5}
                />
                <Text level="small" variant="muted">
                  Renseignez vos horaires en format libre. Ces informations seront affichées sur votre fiche publique.
                </Text>
              </Stack>
            </Card>
          </Grid>
        </Section>
      )}

      {/* Étape 5 : Coordonnées */}
      {currentStep === 5 && (
        <Section title="Coordonnées">
          <Text variant="muted">Comment les clients pourront vous contacter</Text>
          <Card>
            <Grid cols={[1, 1, 2, 2]}>
              <Stack gap="medium">
                <Input
                  label="Téléphone"
                  placeholder="+34 612 345 678"
                  icon={<Phone size={16} />}
                />
                <Input
                  label="Email de contact"
                  type="email"
                  placeholder="contact@votreentreprise.com"
                  required
                />
              </Stack>
              <Stack gap="medium">
                <Input
                  label="WhatsApp"
                  placeholder="+34 612 345 678"
                />
                <Input
                  label="Site web"
                  placeholder="https://www.votresite.com"
                  icon={<Globe size={16} />}
                />
              </Stack>
            </Grid>
            <Stack gap="tight" style={{ marginTop: '1rem' }}>
              <Input
                label="Adresse"
                placeholder="Calle de ejemplo, 42, 28001 Madrid"
                icon={<MapPin size={16} />}
              />
              <Text level="small" variant="muted">
                Au moins un moyen de contact (email ou téléphone) est requis.
              </Text>
            </Stack>
          </Card>
        </Section>
      )}

      {/* Étape 6 : Photos */}
      {currentStep === 6 && (
        <Section title="Galerie photos">
          <Text variant="muted">Ajoutez des photos de votre activité (max 10)</Text>
          <Card>
            <Stack gap="medium">
              <Alert
                variant="info"
                description="Ajoutez des photos de votre établissement, vos services ou votre équipe. Les fiches avec photos reçoivent 3x plus de contacts."
              />
              <Grid cols={[2, 3, 4, 5]}>
                {[1, 2, 3].map((idx) => (
                  <Stack key={idx} direction="column" align="center" justify="center" gap="tight" style={{
                    aspectRatio: '1', borderRadius: '0.5rem',
                    background: 'var(--muted)',
                    border: '1px solid var(--border)',
                    position: 'relative',
                  }}>
                    <Image size={24} style={{ color: 'var(--muted-foreground)' }} />
                    <Text level="small" variant="muted">Photo {idx}</Text>
                    <Button
                      variant="ghost"
                      style={{ position: 'absolute', top: 4, insetInlineEnd: 4, padding: 2 }}
                    >
                      <Trash2 size={12} style={{ color: 'var(--destructive)' }} />
                    </Button>
                  </Stack>
                ))}
                <Stack direction="column" align="center" justify="center" gap="tight" style={{
                  aspectRatio: '1', borderRadius: '0.5rem',
                  background: 'transparent',
                  border: '2px dashed var(--border)', cursor: 'pointer',
                }}>
                  <Upload size={28} style={{ color: 'var(--muted-foreground)' }} />
                  <Text level="small" variant="muted">Ajouter</Text>
                </Stack>
              </Grid>
              <Text level="small" variant="muted">3/10 photos. JPG, PNG. Maximum 5 Mo par photo.</Text>
            </Stack>
          </Card>

          {currentStep === 6 && (
            <Alert
              variant="success"
              title="Prêt à soumettre !"
              description="Vous avez complété toutes les étapes. Soumettez votre fiche pour validation. Notre équipe l'examinera sous 48h ouvrables."
            />
          )}
        </Section>
      )}

      <Separator />

      {/* Navigation du wizard */}
      <Section>
        <Stack direction="row" gap="medium" justify="between">
          <Stack direction="row" gap="tight">
            {currentStep > 1 && (
              <Button variant="outline" onClick={() => setCurrentStep(currentStep - 1)}>
                <ArrowLeft size={14} />
                Précédent
              </Button>
            )}
            <Link path="/dashboard">
              <Button variant="ghost">Compléter plus tard</Button>
            </Link>
          </Stack>

          {currentStep < steps.length ? (
            <Button variant="primary" onClick={() => setCurrentStep(currentStep + 1)}>
              Suivant
              <ArrowRight size={14} />
            </Button>
          ) : (
            <Button variant="primary">
              <Check size={14} />
              Soumettre pour validation
            </Button>
          )}
        </Stack>
      </Section>
    </PageContainer>
  );
}
