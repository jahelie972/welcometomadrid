/**
 * @fileoverview OnboardingWizard — Multi-step wizard (3 steps)
 *
 * Props: onComplete, initialData.
 * Step 1: Profile (situation, arrivalDate, budget, workArea, children, pets, status)
 * Step 2: Checklist selection
 * Step 3: Confirmation
 */

import { useState } from 'react';

import {
  User,
  ClipboardCheck,
  CheckCircle,
  Calendar,
  Wallet,
  MapPin,
  Baby,
  PawPrint,
  Briefcase,
} from 'lucide-react';

import {
  Button,
  Card,
  Checkbox,
  Grid,
  Input,
  Progress,
  Section,
  Select,
  Stack,
  Text,
  Alert,
} from '@donotdev/components';

interface ProfileData {
  situation: string;
  arrivalDate: string;
  budgetMin: string;
  budgetMax: string;
  workArea: string;
  hasChildren: boolean;
  childrenAges: string;
  hasPets: boolean;
  status: string;
}

interface ChecklistTemplate {
  id: string;
  title: string;
  description: string;
  recommended: boolean;
}

interface OnboardingWizardProps {
  onComplete: (profileData: ProfileData, selectedChecklists: string[]) => void;
  initialData?: Partial<ProfileData>;
}

const SITUATION_OPTIONS = [
  { value: 'solo', label: 'Solo' },
  { value: 'couple', label: 'En couple' },
  { value: 'famille', label: 'Famille' },
];

const STATUS_OPTIONS = [
  { value: 'salarie', label: 'Salarié' },
  { value: 'freelance', label: 'Freelance' },
  { value: 'etudiant', label: 'Étudiant' },
  { value: 'retraite', label: 'Retraité' },
  { value: 'digital_nomad', label: 'Digital Nomad' },
];

const WORK_AREA_OPTIONS = [
  { value: 'salamanca', label: 'Salamanca' },
  { value: 'chamberi', label: 'Chamberí' },
  { value: 'centro', label: 'Centro' },
  { value: 'retiro', label: 'Retiro' },
  { value: 'malasana', label: 'Malasaña' },
  { value: 'teletravail', label: 'Télétravail' },
  { value: 'autre', label: 'Autre' },
];

const CHECKLIST_TEMPLATES: ChecklistTemplate[] = [
  {
    id: 'demarches-admin',
    title: 'Démarches administratives',
    description: 'NIE, empadronamiento, sécurité sociale... Les essentiels pour s\'installer légalement.',
    recommended: true,
  },
  {
    id: 'logement',
    title: 'Trouver un logement',
    description: 'Recherche, visite, contrat, état des lieux... Tout pour trouver votre appartement.',
    recommended: true,
  },
  {
    id: 'installation',
    title: 'Installation pratique',
    description: 'Internet, électricité, eau, meubles... L\'essentiel pour s\'installer chez soi.',
    recommended: true,
  },
  {
    id: 'scolarite',
    title: 'Scolarité des enfants',
    description: 'Écoles, inscriptions, fournitures... Pour les familles avec enfants.',
    recommended: false,
  },
  {
    id: 'banque',
    title: 'Ouvrir un compte bancaire',
    description: 'Comparatif banques, documents, ouverture de compte... Gérez vos finances.',
    recommended: true,
  },
  {
    id: 'sante',
    title: 'Assurance santé',
    description: 'Sécurité sociale espagnole, mutuelle, médecin traitant...',
    recommended: true,
  },
];

const STEP_LABELS = ['Profil', 'Checklists', 'Confirmation'];

export function OnboardingWizard({ onComplete, initialData }: OnboardingWizardProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [profile, setProfile] = useState<ProfileData>({
    situation: initialData?.situation ?? '',
    arrivalDate: initialData?.arrivalDate ?? '',
    budgetMin: initialData?.budgetMin ?? '',
    budgetMax: initialData?.budgetMax ?? '',
    workArea: initialData?.workArea ?? '',
    hasChildren: initialData?.hasChildren ?? false,
    childrenAges: initialData?.childrenAges ?? '',
    hasPets: initialData?.hasPets ?? false,
    status: initialData?.status ?? '',
  });
  const [selectedChecklists, setSelectedChecklists] = useState<string[]>(
    CHECKLIST_TEMPLATES.filter((t) => t.recommended).map((t) => t.id)
  );

  const progressPercent = Math.round(((currentStep + 1) / 3) * 100);

  const toggleChecklist = (id: string) => {
    setSelectedChecklists((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]
    );
  };

  const handleComplete = () => {
    onComplete(profile, selectedChecklists);
  };

  return (
    <Stack direction="column" gap="large">
      {/* Progress header */}
      <Stack direction="column" gap="medium" align="center">
        <Text level="h2" style={{ fontSize: '24px' }}>
          Bienvenue ! Configurons votre plan
        </Text>
        <Text variant="muted">
          Étape {currentStep + 1} sur 3 : {STEP_LABELS[currentStep]}
        </Text>
        <div style={{ width: '100%', maxWidth: '400px' }}>
          <Progress value={progressPercent} />
        </div>
        <Stack direction="row" gap="tight">
          {STEP_LABELS.map((label, index) => (
            <div
              key={label}
              style={{
                padding: '4px 16px',
                borderRadius: 'var(--radius-interactive)',
                backgroundColor: index <= currentStep ? 'var(--primary)' : 'var(--muted)',
                color: index <= currentStep ? 'var(--primary-foreground)' : 'var(--muted-foreground)',
                fontSize: '13px',
                fontWeight: index === currentStep ? 600 : 400,
                transition: 'all 0.3s ease',
              }}
            >
              {index + 1}. {label}
            </div>
          ))}
        </Stack>
      </Stack>

      {/* Step 1: Profile */}
      {currentStep === 0 && (
        <Section title="Parlez-nous de vous">
          <Text level="body">Ces informations nous aident à personnaliser votre plan</Text>
          <Grid cols={[1, 1, 2, 2]}>
            <Card>
              <Stack direction="column" gap="tight">
                <Stack direction="row" gap="tight" align="center">
                  <User size={18} style={{ color: 'var(--primary)' }} />
                  <Text weight="semibold">Situation</Text>
                </Stack>
                <Select
                  value={profile.situation}
                  onValueChange={(val) => setProfile((p) => ({ ...p, situation: val }))}
                  placeholder="Choisir..."
                  options={SITUATION_OPTIONS}
                />
              </Stack>
            </Card>

            <Card>
              <Stack direction="column" gap="tight">
                <Stack direction="row" gap="tight" align="center">
                  <Calendar size={18} style={{ color: 'var(--primary)' }} />
                  <Text weight="semibold">Date d'arrivée</Text>
                </Stack>
                <Input
                  type="date"
                  value={profile.arrivalDate}
                  onChange={(e) => setProfile((p) => ({ ...p, arrivalDate: e.target.value }))}
                />
              </Stack>
            </Card>

            <Card>
              <Stack direction="column" gap="tight">
                <Stack direction="row" gap="tight" align="center">
                  <Wallet size={18} style={{ color: 'var(--primary)' }} />
                  <Text weight="semibold">Budget logement (EUR/mois)</Text>
                </Stack>
                <Stack direction="row" gap="tight">
                  <Input
                    type="number"
                    placeholder="Min"
                    value={profile.budgetMin}
                    onChange={(e) => setProfile((p) => ({ ...p, budgetMin: e.target.value }))}
                  />
                  <Input
                    type="number"
                    placeholder="Max"
                    value={profile.budgetMax}
                    onChange={(e) => setProfile((p) => ({ ...p, budgetMax: e.target.value }))}
                  />
                </Stack>
              </Stack>
            </Card>

            <Card>
              <Stack direction="column" gap="tight">
                <Stack direction="row" gap="tight" align="center">
                  <MapPin size={18} style={{ color: 'var(--primary)' }} />
                  <Text weight="semibold">Zone de travail</Text>
                </Stack>
                <Select
                  value={profile.workArea}
                  onValueChange={(val) => setProfile((p) => ({ ...p, workArea: val }))}
                  placeholder="Choisir..."
                  options={WORK_AREA_OPTIONS}
                />
              </Stack>
            </Card>

            <Card>
              <Stack direction="column" gap="tight">
                <Stack direction="row" gap="tight" align="center">
                  <Baby size={18} style={{ color: 'var(--primary)' }} />
                  <Text weight="semibold">Enfants</Text>
                </Stack>
                <Stack direction="row" gap="tight" align="center">
                  <Checkbox
                    checked={profile.hasChildren}
                    onCheckedChange={(checked) =>
                      setProfile((p) => ({ ...p, hasChildren: !!checked }))
                    }
                  />
                  <Text style={{ fontSize: '14px' }}>J'ai des enfants</Text>
                </Stack>
                {profile.hasChildren && (
                  <Input
                    placeholder="Âges (ex: 5, 8, 12)"
                    value={profile.childrenAges}
                    onChange={(e) => setProfile((p) => ({ ...p, childrenAges: e.target.value }))}
                  />
                )}
              </Stack>
            </Card>

            <Card>
              <Stack direction="column" gap="tight">
                <Stack direction="row" gap="tight" align="center">
                  <PawPrint size={18} style={{ color: 'var(--primary)' }} />
                  <Text weight="semibold">Animaux</Text>
                </Stack>
                <Stack direction="row" gap="tight" align="center">
                  <Checkbox
                    checked={profile.hasPets}
                    onCheckedChange={(checked) =>
                      setProfile((p) => ({ ...p, hasPets: !!checked }))
                    }
                  />
                  <Text style={{ fontSize: '14px' }}>J'ai des animaux de compagnie</Text>
                </Stack>
              </Stack>
            </Card>

            <Card>
              <Stack direction="column" gap="tight">
                <Stack direction="row" gap="tight" align="center">
                  <Briefcase size={18} style={{ color: 'var(--primary)' }} />
                  <Text weight="semibold">Statut professionnel</Text>
                </Stack>
                <Select
                  value={profile.status}
                  onValueChange={(val) => setProfile((p) => ({ ...p, status: val }))}
                  placeholder="Choisir..."
                  options={STATUS_OPTIONS}
                />
              </Stack>
            </Card>
          </Grid>

          <Stack direction="row" gap="medium" justify="end" style={{ paddingTop: '16px' }}>
            <Button variant="default" onClick={() => setCurrentStep(1)}>
              Étape suivante
            </Button>
          </Stack>
        </Section>
      )}

      {/* Step 2: Checklist selection */}
      {currentStep === 1 && (
        <Section title="Choisissez vos checklists">
          <Text level="body">Basées sur votre profil, nous vous recommandons ces checklists</Text>
          <Alert
            variant="info"
            title="Recommandations personnalisées"
            description="Ces checklists ont été sélectionnées en fonction de votre situation. Activez ou désactivez chacune selon vos besoins."
          />

          <Grid cols={[1, 1, 2, 2]}>
            {CHECKLIST_TEMPLATES.map((template) => {
              const isSelected = selectedChecklists.includes(template.id);
              return (
                <Card
                  key={template.id}
                  clickable
                  onClick={() => toggleChecklist(template.id)}
                  style={{
                    borderColor: isSelected ? 'var(--primary)' : 'var(--border)',
                    borderWidth: '2px',
                    borderStyle: 'solid',
                    transition: 'border-color 0.2s ease',
                  }}
                >
                  <Stack direction="column" gap="tight">
                    <Stack direction="row" gap="tight" align="center">
                      <Checkbox checked={isSelected} />
                      <Text weight="semibold">{template.title}</Text>
                    </Stack>
                    <Text variant="muted" style={{ fontSize: '13px' }}>
                      {template.description}
                    </Text>
                    <div
                      style={{
                        display: 'inline-block',
                        padding: '2px 8px',
                        borderRadius: 'var(--radius-interactive)',
                        backgroundColor: template.recommended ? 'var(--primary)' : 'var(--muted)',
                        color: template.recommended ? 'var(--primary-foreground)' : 'var(--muted-foreground)',
                        fontSize: '11px',
                        fontWeight: 600,
                        alignSelf: 'flex-start',
                      }}
                    >
                      {template.recommended ? 'Recommandée' : 'Optionnelle'}
                    </div>
                  </Stack>
                </Card>
              );
            })}
          </Grid>

          <Stack direction="row" gap="medium" justify="between" style={{ paddingTop: '16px' }}>
            <Button variant="outline" onClick={() => setCurrentStep(0)}>
              Étape précédente
            </Button>
            <Button variant="default" onClick={() => setCurrentStep(2)}>
              Étape suivante
            </Button>
          </Stack>
        </Section>
      )}

      {/* Step 3: Confirmation */}
      {currentStep === 2 && (
        <Section title="Confirmation" align="center">
          <Text level="body">Vérifiez vos choix et lancez votre plan</Text>
          <Card>
            <Stack direction="column" align="center" gap="large" style={{ padding: '24px 0' }}>
              <CheckCircle size={56} style={{ color: 'var(--success)' }} />
              <Text level="h2" style={{ fontSize: '22px' }}>
                Votre plan est prêt !
              </Text>
              <Text variant="muted" style={{ textAlign: 'center', maxWidth: '480px' }}>
                Vous avez sélectionné {selectedChecklists.length} checklist{selectedChecklists.length > 1 ? 's' : ''}.
                Elles seront ajoutées à votre espace personnel.
              </Text>

              <Card style={{ width: '100%', maxWidth: '400px' }}>
                <Stack direction="column" gap="tight">
                  <Text weight="semibold" style={{ fontSize: '14px' }}>Récapitulatif</Text>
                  {profile.situation && (
                    <Stack direction="row" gap="tight">
                      <Text variant="muted" style={{ fontSize: '13px' }}>Situation :</Text>
                      <Text style={{ fontSize: '13px' }}>{SITUATION_OPTIONS.find(o => o.value === profile.situation)?.label ?? profile.situation}</Text>
                    </Stack>
                  )}
                  {profile.status && (
                    <Stack direction="row" gap="tight">
                      <Text variant="muted" style={{ fontSize: '13px' }}>Statut :</Text>
                      <Text style={{ fontSize: '13px' }}>{STATUS_OPTIONS.find(o => o.value === profile.status)?.label ?? profile.status}</Text>
                    </Stack>
                  )}
                  {profile.workArea && (
                    <Stack direction="row" gap="tight">
                      <Text variant="muted" style={{ fontSize: '13px' }}>Zone :</Text>
                      <Text style={{ fontSize: '13px' }}>{WORK_AREA_OPTIONS.find(o => o.value === profile.workArea)?.label ?? profile.workArea}</Text>
                    </Stack>
                  )}
                  <Stack direction="row" gap="tight">
                    <Text variant="muted" style={{ fontSize: '13px' }}>Checklists :</Text>
                    <Text style={{ fontSize: '13px' }}>{selectedChecklists.length}</Text>
                  </Stack>
                </Stack>
              </Card>

              <Text variant="muted" style={{ fontSize: '13px', textAlign: 'center' }}>
                Vous pourrez les modifier, en ajouter ou en supprimer à tout moment.
              </Text>
            </Stack>
          </Card>

          <Stack direction="row" gap="medium" justify="between" style={{ paddingTop: '16px' }}>
            <Button variant="outline" onClick={() => setCurrentStep(1)}>
              Étape précédente
            </Button>
            <Button variant="default" onClick={handleComplete}>
              Commencer mon plan
            </Button>
          </Stack>
        </Section>
      )}
    </Stack>
  );
}
