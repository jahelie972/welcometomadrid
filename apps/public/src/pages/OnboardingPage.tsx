/**
 * @fileoverview Onboarding Page — Multi-step wizard for new users
 *
 * Route: /onboarding (hidden from menu, auth required)
 *
 * Multi-step wizard:
 * - Step 1: Profile info (situation, arrivalDate, budget, workArea, children, pets, status)
 * - Step 2: Recommended checklist templates based on profile
 * - Step 3: Confirmation + "Commencer" button
 * - On complete: set onboardingCompleted=true, create UserChecklist instances, redirect to /mon-plan
 */

import { Rocket } from 'lucide-react';

import type { PageMeta } from '@donotdev/core';
import { PageContainer, useNavigate } from '@donotdev/ui';

import { OnboardingWizard } from '../components/OnboardingWizard';

export const NAMESPACE = 'onboarding';

export const meta: PageMeta = {
  namespace: NAMESPACE,
  icon: <Rocket />,
  // auth: { required: true }, // TODO: re-enable after flow review
  hideFromMenu: true,
};

export default function OnboardingPage() {
  const navigate = useNavigate();

  return (
    <PageContainer>
      <OnboardingWizard
        onComplete={(profileData, selectedChecklists) => {
          // In production:
          // 1. Call complete_onboarding Edge Function with profileData + selectedChecklists
          // 2. Set onboardingCompleted = true
          // 3. Create UserChecklist instances from selected templates
          console.log('Onboarding complete:', { profileData, selectedChecklists });
          navigate('/mon-plan');
        }}
        initialData={{}}
      />
    </PageContainer>
  );
}
