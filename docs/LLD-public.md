# Welcome to Madrid — Public App — Low-Level Design (LLD)

> **App:** welcometomadrid.com (Public)
> **Preset:** `landing`
> **Auth:** Google / Apple (Supabase)
> **PWA:** Yes
> **i18n:** FR (hardcode first) / EN / ES
> **Backend:** Supabase (shared with Partners + Admin)
> **Hosting:** Vercel

---

## 1. App Configuration

### `src/config/app.ts`

```typescript
import type { AppConfig } from '@donotdev/core';

export const appConfig: AppConfig = {
  app: {
    name: 'Welcome to Madrid',
    shortName: 'W2M',
    description: 'Plateforme tout-en-un pour les francophones qui s\'installent a Madrid',
    url: 'https://welcometomadrid.com',
  },

  preset: 'landing',

  features: {
    debug: false,
    requiredCookies: ['necessary'],
  },

  auth: {
    roleRoute: '/404',
    tierRoute: '/404',
    profilePath: '/profil',
  },

  i18n: {
    defaultLanguage: 'fr',
    fallbackLanguage: 'fr',
  },

  theme: {
    defaultTheme: 'light',
  },
};
```

### `vite.config.ts`

```typescript
import { defineViteConfig } from '@donotdev/core/vite';
import { appConfig } from './src/config/app';

export default defineViteConfig({
  appConfig,

  pwa: {
    enabled: true,
    devEnabled: false,
    manifest: {
      theme_color: '#e07c3e',
      background_color: '#fefcf9',
      display: 'standalone',
      orientation: 'portrait',
    },
  },

  seo: {
    disabled: false,
    generateRobotsTxt: true,
    generateSitemap: true,
  },
});
```

### `.env`

```bash
VITE_APP_URL=https://welcometomadrid.com
VITE_DONOTDEV_LICENSE_KEY=dndev_xxx
VITE_SUPABASE_URL=https://xxx.supabase.co
VITE_SUPABASE_PUBLIC_KEY=eyJxxx
VITE_AUTH_PARTNERS=google,apple
```

---

## 2. Theme Definition

### `src/themes.css`

```css
/* =========================================================================
 *  Welcome to Madrid — Warm Mediterranean Theme
 *  Default light theme. Class "w2m-dark" for dark mode.
 *  ========================================================================= */

:root {
  --theme-icon: 'Sun';
  --theme-label: 'Mediterranean';
  --theme-is-dark: 0;

  /* 1. Core Colors — Warm terracotta + Madrid gold */
  --background: #fefcf9;
  --foreground: #2c1810;
  --primary: #e07c3e;
  --secondary: #fef3e2;
  --accent: #f5a623;

  /* 2. Semantic */
  --success: #4caf50;
  --warning: #f5a623;
  --destructive: #d32f2f;

  /* 3. Surfaces — Warm whites and creams */
  --muted: #f5f0eb;
  --muted-foreground: #8c7b6f;
  --border: #e8ddd3;
  --input: #ffffff;
  --ring: #e07c3e;
  --card: #ffffff;
  --card-foreground: #2c1810;
  --popover: #ffffff;
  --popover-foreground: #2c1810;
  --surface-1: #fefcf9;

  /* 4. Text on Colors */
  --primary-foreground: #ffffff;
  --secondary-foreground: #2c1810;
  --accent-foreground: #2c1810;
  --success-foreground: #ffffff;
  --warning-foreground: #2c1810;
  --destructive-foreground: #ffffff;

  /* 5. Radius — Rounded */
  --radius-interactive: 0.5rem;
  --radius-surface: 0.75rem;
  --radius-floating: 0.75rem;

  /* 6. Typography — Inter body, custom headline */
  --font-family: var(--font-sans);
  --font-headline: var(--font-sans);
  --font-weight-normal: 400;
  --font-weight-medium: 500;
  --font-weight-semibold: 600;
  --font-weight-bold: 700;

  /* 7. Spacing */
  --gap-sm: 0.5rem;
  --gap-md: 1rem;
  --gap-lg: 2rem;

  /* 8. Shadows — Warm terracotta-tinted, soft */
  --shadow-color: color-mix(in oklab, #e07c3e 6%, transparent);
  --shadow-sm: 0 1px 3px var(--shadow-color);
  --shadow-md: 0 4px 12px var(--shadow-color);
  --shadow-xl: 0 8px 24px var(--shadow-color);
}

/* =========================================================================
 *  Dark Mode
 *  ========================================================================= */
.dark {
  --theme-icon: 'Moon';
  --theme-label: 'Noche';
  --theme-is-dark: 1;

  /* 1. Core Colors */
  --background: #1a1210;
  --foreground: #f5ece6;
  --primary: #e89058;
  --secondary: #2a1f18;
  --accent: #f5b74e;

  /* 2. Semantic */
  --success: #66bb6a;
  --warning: #f5b74e;
  --destructive: #ef5350;

  /* 3. Surfaces */
  --muted: #231a15;
  --muted-foreground: #a89585;
  --border: #3d2e24;
  --input: #231a15;
  --ring: #e89058;
  --card: #211812;
  --card-foreground: #f5ece6;
  --popover: #211812;
  --popover-foreground: #f5ece6;
  --surface-1: #1a1210;

  /* 4. Text on Colors */
  --primary-foreground: #1a1210;
  --secondary-foreground: #f5ece6;
  --accent-foreground: #1a1210;
  --success-foreground: #1a1210;
  --warning-foreground: #1a1210;
  --destructive-foreground: #ffffff;

  /* 8. Shadows */
  --shadow-color: color-mix(in oklab, #000000 30%, transparent);
  --shadow-sm: 0 1px 3px var(--shadow-color);
  --shadow-md: 0 4px 12px var(--shadow-color);
  --shadow-xl: 0 8px 24px var(--shadow-color);
}
```

---

## 3. Pages -- Full Routing Table

### 3.1 Public Pages (no auth required)

#### `/` -- HomePage

| Field | Value |
|-------|-------|
| **File** | `src/pages/HomePage.tsx` |
| **Route** | `/` |
| **Pattern** | Landing/Home |
| **Namespace** | `home` |
| **Icon** | `Home` (lucide-react) |
| **Auth** | none |
| **hideFromMenu** | false |

**Components:** `HeroSection`, `Section`, `Card`, `Grid`, `Button`, `Text`, `CallToAction`

**Description:** Landing page with hero banner (title, subtitle, CTA "Commencer"), feature cards (3-4 value props: quartiers, services, checklists, communaute), "Comment ca marche" section (3 steps), social proof / stats section, final CTA to sign up.

```tsx
export const meta: PageMeta = {
  namespace: 'home',
  icon: <Home />,
};
```

---

#### `/quartiers` -- NeighborhoodsPage

| Field | Value |
|-------|-------|
| **File** | `src/pages/QuartiersPage.tsx` |
| **Route** | `/quartiers` |
| **Pattern** | List Page (card grid variant) |
| **Namespace** | `quartiers` |
| **Icon** | `MapPin` (lucide-react) |
| **Auth** | none |
| **hideFromMenu** | false |

**Components:** `PageContainer`, `Section`, `Grid`, `Card`, `Badge`, `Text`, `Select` (for filter), `Link`

**Description:** Grid of 25 neighborhood cards. Each card shows: name, zone badge (centre/banlieue), vibe phrase, rent range. Filter by zone (madrid_center / suburb). Sort by: loyer, scoreFamily, scoreNightlife, scoreTransport, scoreGreen. Cards link to `/quartiers/:id`.

```tsx
export const meta: PageMeta = {
  namespace: 'quartiers',
  icon: <MapPin />,
};
```

---

#### `/quartiers/:id` -- NeighborhoodDetailPage

| Field | Value |
|-------|-------|
| **File** | `src/pages/QuartiersDetailPage.tsx` |
| **Route** | `/quartiers/:id` |
| **Pattern** | Detail Page |
| **Namespace** | `quartier-detail` |
| **Icon** | `MapPin` (lucide-react) |
| **Auth** | none |
| **hideFromMenu** | true |

**Components:** `PageContainer`, `Section`, `Grid`, `Card`, `Text`, `Badge`, `Stack`, `DescriptionList`, `Link`, custom `NeighborhoodScoreCard`

**Description:** Full neighborhood fiche. Top section: name, zone badge, vibe, images carousel. Scores section: scoreFamily, scoreTransport, scoreNightlife, scoreGreen displayed as score bars or radar (custom component). Info section: description (richtext), rent range, amenities list. Bottom section: "Partenaires dans ce quartier" -- card list of available partners filtered by zone, linked to `/partenaires/:id`.

```tsx
export const meta: PageMeta = {
  namespace: 'quartier-detail',
  route: '/quartiers/:id',
  hideFromMenu: true,
};
```

---

#### `/services` -- ServicesPage

| Field | Value |
|-------|-------|
| **File** | `src/pages/ServicesPage.tsx` |
| **Route** | `/services` |
| **Pattern** | Landing/Home (category grid variant) |
| **Namespace** | `services` |
| **Icon** | `Briefcase` (lucide-react) |
| **Auth** | none |
| **hideFromMenu** | false |

**Components:** `PageContainer`, `Section`, `Grid`, `Card`, `Text`, `Link`, custom `CategoryGrid`

**Description:** Grid of 14 service category cards, each with icon, name, and brief description. Categories: Demenagement, Logement, Internet/Telecom, Menage, Bricolage/Plomberie, Cours d'espagnol/Traduction, Sante, Juridique/Fiscal, Assurance/Banque, Gastronomie, Culture & Loisirs, Transport, Education, Autres. Each card links to `/services/:category`.

The 14 categories with icons:
| Category | Icon (lucide-react) |
|----------|---------------------|
| Demenagement | `Truck` |
| Logement | `Home` |
| Internet/Telecom | `Wifi` |
| Menage | `Sparkles` |
| Bricolage/Plomberie | `Wrench` |
| Cours d'espagnol/Traduction | `Languages` |
| Sante | `Heart` |
| Juridique/Fiscal | `Scale` |
| Assurance/Banque | `Shield` |
| Gastronomie | `Utensils` |
| Culture & Loisirs | `Palmtree` |
| Transport | `Car` |
| Education | `GraduationCap` |
| Autres | `MoreHorizontal` |

```tsx
export const meta: PageMeta = {
  namespace: 'services',
  icon: <Briefcase />,
};
```

---

#### `/services/:category` -- ServiceCategoryPage

| Field | Value |
|-------|-------|
| **File** | `src/pages/ServicesCategoryPage.tsx` |
| **Route** | `/services/:category` |
| **Pattern** | List Page (card list variant) |
| **Namespace** | `service-category` |
| **Icon** | `Briefcase` (lucide-react) |
| **Auth** | none |
| **hideFromMenu** | true |

**Components:** `PageContainer`, `Section`, `Grid`, `Card`, `Text`, `Badge`, `Avatar`, `Stack`, `Link`, custom `BoostedBadge`

**Description:** List of partners filtered by selected category. Boosted partners appear first (badge "En avant"). Each partner card shows: logo/photo, companyName, languages, zones, averageRating, reviewCount. Cards link to `/partenaires/:id`. Empty state message: "Nous cherchons des partenaires, revenez bientot".

```tsx
export const meta: PageMeta = {
  namespace: 'service-category',
  route: '/services/:category',
  hideFromMenu: true,
};
```

---

#### `/partenaires/:id` -- PartnerDetailPage

| Field | Value |
|-------|-------|
| **File** | `src/pages/PartenairesDetailPage.tsx` |
| **Route** | `/partenaires/:id` |
| **Pattern** | Detail Page |
| **Namespace** | `partenaire-detail` |
| **Icon** | `Building2` (lucide-react) |
| **Auth** | none (reviews require auth) |
| **hideFromMenu** | true |

**Components:** `PageContainer`, `Section`, `Grid`, `Card`, `Text`, `Badge`, `Avatar`, `Stack`, `DescriptionList`, `Button`, `Separator`, custom `StarRating`, custom `ContactDeepLink`, custom `BoostedBadge`

**Description:** Full partner fiche. Header: logo, companyName, categories badges, languages, average rating + review count, boosted badge if applicable. Body: description (richtext), services list with price ranges, schedule, zones, photos gallery. Contact section: WhatsApp button, email button (custom `ContactDeepLink` with pre-filled i18n message). Reviews section: average rating display, list of reviews (authorName, rating stars, comment, date, partnerResponse if any). "Laisser un avis" button (framework handles auth automatically -- shows review form if auth'd, rating 1-5 stars + comment textarea max 500 chars). Contact clicks tracked via Edge Function `track_contact_click`.

```tsx
export const meta: PageMeta = {
  namespace: 'partenaire-detail',
  route: '/partenaires/:id',
  hideFromMenu: true,
};
```

---

#### `/bons-plans` -- BonsPlansPage

| Field | Value |
|-------|-------|
| **File** | `src/pages/BonsPlansPage.tsx` |
| **Route** | `/bons-plans` |
| **Pattern** | List Page (card list variant) |
| **Namespace** | `bons-plans` |
| **Icon** | `Tag` (lucide-react) |
| **Auth** | none |
| **hideFromMenu** | false |

**Components:** `PageContainer`, `Section`, `Grid`, `Card`, `Text`, `Badge`, `Select` (filter), `Link`, custom `BoostedBadge`

**Description:** Chronological list of active bons plans (status = available, validUntil >= today). Each card: title, image, partner name, category badge, validity dates, "Sponsorise" badge if isSponsored. Filter by service category. Cards link to `/bons-plans/:id`. Logged-in users see a heart icon to save to favorites.

```tsx
export const meta: PageMeta = {
  namespace: 'bons-plans',
  icon: <Tag />,
};
```

---

#### `/bons-plans/:id` -- BonPlanDetailPage

| Field | Value |
|-------|-------|
| **File** | `src/pages/BonsPlansDetailPage.tsx` |
| **Route** | `/bons-plans/:id` |
| **Pattern** | Detail Page |
| **Namespace** | `bon-plan-detail` |
| **Icon** | `Tag` (lucide-react) |
| **Auth** | none |
| **hideFromMenu** | true |

**Components:** `PageContainer`, `Section`, `Card`, `Text`, `Badge`, `Stack`, `Button`, `Link`

**Description:** Full bon plan detail. Image, title, description (richtext), conditions, validity dates, category badge. Link to partner fiche (`/partenaires/:partnerId`). Save to favorites button (auth required). "Sponsorise" badge if applicable.

```tsx
export const meta: PageMeta = {
  namespace: 'bon-plan-detail',
  route: '/bons-plans/:id',
  hideFromMenu: true,
};
```

---

#### `/evenements` -- EventsPage

| Field | Value |
|-------|-------|
| **File** | `src/pages/EvenementsPage.tsx` |
| **Route** | `/evenements` |
| **Pattern** | List Page (card list variant) |
| **Namespace** | `evenements` |
| **Icon** | `CalendarDays` (lucide-react) |
| **Auth** | none |
| **hideFromMenu** | false |

**Components:** `PageContainer`, `Section`, `Grid`, `Card`, `Text`, `Badge`, `Select` (filter), `Tabs` (list/calendar toggle), `Calendar` (optional), `Link`

**Description:** List of upcoming events (status = available). Each card: title, date/time, location, organizer (partner name or "W2M"), rsvpCount, eventType badge. Filter by eventType (networking, apero, enfants, sport, culture, autre). Optional calendar view using `Calendar` component or `Tabs` to switch list/calendar. Cards link to `/evenements/:id`.

```tsx
export const meta: PageMeta = {
  namespace: 'evenements',
  icon: <CalendarDays />,
};
```

---

#### `/evenements/:id` -- EventDetailPage

| Field | Value |
|-------|-------|
| **File** | `src/pages/EvenementsDetailPage.tsx` |
| **Route** | `/evenements/:id` |
| **Pattern** | Detail Page |
| **Namespace** | `evenement-detail` |
| **Icon** | `CalendarDays` (lucide-react) |
| **Auth** | none (RSVP requires auth) |
| **hideFromMenu** | true |

**Components:** `PageContainer`, `Section`, `Card`, `Text`, `Badge`, `Stack`, `Button`, `Link`, custom `EventRSVPButton`

**Description:** Full event detail. Image, title, description (richtext), date/time, location (address text), organizer (link to partner fiche if partnerId), eventType badge, capacity info (rsvpCount / maxCapacity or "Places illimitees"). RSVP button (auth required): "J'y participe" / "Annuler ma participation" toggle. If event full (rsvpCount >= maxCapacity), button disabled with "Evenement complet" message.

```tsx
export const meta: PageMeta = {
  namespace: 'evenement-detail',
  route: '/evenements/:id',
  hideFromMenu: true,
};
```

---

#### `/mentions-legales` -- LegalNoticePage

| Field | Value |
|-------|-------|
| **File** | `src/pages/MentionsLegalesPage.tsx` |
| **Route** | `/mentions-legales` |
| **Pattern** | Detail Page (static content) |
| **Namespace** | `mentions-legales` |
| **Auth** | none |
| **hideFromMenu** | true |

**Components:** `PageContainer`, `Section`, `Text`

**Description:** Static legal notices page. Hardcoded French text. Linked from footer.

```tsx
export const meta: PageMeta = {
  namespace: 'mentions-legales',
  hideFromMenu: true,
};
```

---

#### `/confidentialite` -- PrivacyPage

| Field | Value |
|-------|-------|
| **File** | `src/pages/ConfidentialitePage.tsx` |
| **Route** | `/confidentialite` |
| **Pattern** | Detail Page (static content) |
| **Namespace** | `confidentialite` |
| **Auth** | none |
| **hideFromMenu** | true |

**Components:** `PageContainer`, `Section`, `Text`

**Description:** Privacy policy page. Hardcoded French text. Linked from footer.

```tsx
export const meta: PageMeta = {
  namespace: 'confidentialite',
  hideFromMenu: true,
};
```

---

#### `/conditions` -- TermsPage

| Field | Value |
|-------|-------|
| **File** | `src/pages/ConditionsPage.tsx` |
| **Route** | `/conditions` |
| **Pattern** | Detail Page (static content) |
| **Namespace** | `conditions` |
| **Auth** | none |
| **hideFromMenu** | true |

**Components:** `PageContainer`, `Section`, `Text`

**Description:** Terms of use page. Hardcoded French text. Linked from footer.

```tsx
export const meta: PageMeta = {
  namespace: 'conditions',
  hideFromMenu: true,
};
```

---

### 3.2 Protected Pages (auth required)

#### `/onboarding` -- OnboardingWizardPage

| Field | Value |
|-------|-------|
| **File** | `src/pages/OnboardingPage.tsx` |
| **Route** | `/onboarding` |
| **Pattern** | Form Page (multi-step wizard) |
| **Namespace** | `onboarding` |
| **Icon** | `Rocket` (lucide-react) |
| **Auth** | `{ required: true }` |
| **hideFromMenu** | true |

**Components:** `PageContainer`, `Section`, `Card`, `Text`, `Button`, `Stack`, `Progress`, `Stepper`, custom `OnboardingWizard`

**Description:** Multi-step onboarding wizard. Step 1: Profile info (situation: solo/couple/famille, arrivalDate, budgetMin/budgetMax, workArea, hasChildren + childrenAges, hasPets, status: salarie/freelance/etudiant/retraite/digital_nomad). Step 2: Based on profile, display recommended checklist templates. User can toggle on/off each checklist. Step 3: Confirmation + "Commencer" button. On complete: set `onboardingCompleted = true`, create UserChecklist instances from selected templates, redirect to `/mon-plan`. If user exits early: save partial profile, can resume later.

```tsx
export const meta: PageMeta = {
  namespace: 'onboarding',
  auth: { required: true },
  hideFromMenu: true,
};
```

---

#### `/mon-plan` -- MyPlanPage

| Field | Value |
|-------|-------|
| **File** | `src/pages/MonPlanPage.tsx` |
| **Route** | `/mon-plan` |
| **Pattern** | Dashboard |
| **Namespace** | `mon-plan` |
| **Icon** | `ClipboardCheck` (lucide-react) |
| **Auth** | `{ required: true }` |
| **hideFromMenu** | false |

**Components:** `PageContainer`, `Section`, `Grid`, `Card`, `Text`, `Stack`, `Badge`, `Progress`, `Button`, `Link`, custom `ChecklistProgress`

**Description:** Personal dashboard. Top: welcome message + overall progress (total steps completed / total steps across all checklists). Checklists section: card grid of user's checklists, each showing title, progress bar, completed/total steps, category badge. Cards link to `/mon-plan/:checklistId`. Quick links section: cards linking to "Quartiers", "Services", "Bons Plans". If no checklists: CTA to go to `/onboarding`.

```tsx
export const meta: PageMeta = {
  namespace: 'mon-plan',
  icon: <ClipboardCheck />,
  auth: { required: true },
};
```

---

#### `/mon-plan/:checklistId` -- ChecklistDetailPage

| Field | Value |
|-------|-------|
| **File** | `src/pages/MonPlanDetailPage.tsx` |
| **Route** | `/mon-plan/:checklistId` |
| **Pattern** | Detail Page (interactive) |
| **Namespace** | `checklist-detail` |
| **Icon** | `ClipboardCheck` (lucide-react) |
| **Auth** | `{ required: true }` |
| **hideFromMenu** | true |

**Components:** `PageContainer`, `Section`, `Card`, `Text`, `Stack`, `Checkbox`, `Progress`, `Button`, `Separator`, custom `ChecklistProgress`

**Description:** Step-by-step checklist view. Header: title, category badge, progress bar (X/Y steps). Steps list: each step as a card with checkbox, title, description, helpful links. Checking a step marks it completed (optimistic update to `UserChecklist.steps[].completed` + `completedAt`), recalculates progress. User can add custom steps (text input + add button). Progress recalculated on every change.

```tsx
export const meta: PageMeta = {
  namespace: 'checklist-detail',
  route: '/mon-plan/:checklistId',
  auth: { required: true },
  hideFromMenu: true,
};
```

---

#### `/mes-favoris` -- FavoritesPage

| Field | Value |
|-------|-------|
| **File** | `src/pages/MesFavorisPage.tsx` |
| **Route** | `/mes-favoris` |
| **Pattern** | List Page (card list variant) |
| **Namespace** | `mes-favoris` |
| **Icon** | `Heart` (lucide-react) |
| **Auth** | `{ required: true }` |
| **hideFromMenu** | true |

**Components:** `PageContainer`, `Section`, `Tabs`, `Grid`, `Card`, `Text`, `Badge`, `Link`

**Description:** Two tabs: "Partenaires" and "Bons Plans". Each tab shows card grid of user's saved favorites (from UserFavorite entity). Partner cards link to `/partenaires/:id`, bon plan cards link to `/bons-plans/:id`. Remove favorite button on each card. Empty state: "Vous n'avez pas encore de favoris".

```tsx
export const meta: PageMeta = {
  namespace: 'mes-favoris',
  icon: <Heart />,
  auth: { required: true },
  hideFromMenu: true,
};
```

---

#### `/mes-evenements` -- MyEventsPage

| Field | Value |
|-------|-------|
| **File** | `src/pages/MesEvenementsPage.tsx` |
| **Route** | `/mes-evenements` |
| **Pattern** | List Page (card list variant) |
| **Namespace** | `mes-evenements` |
| **Icon** | `CalendarCheck` (lucide-react) |
| **Auth** | `{ required: true }` |
| **hideFromMenu** | true |

**Components:** `PageContainer`, `Section`, `Grid`, `Card`, `Text`, `Badge`, `Link`, `Tabs`

**Description:** Two tabs: "A venir" (upcoming events with confirmed RSVP) and "Passes" (past events I attended). Each card: event title, date, location, eventType badge. Cards link to `/evenements/:id`. Cancel RSVP action on upcoming cards. Empty state: "Aucun evenement pour le moment".

```tsx
export const meta: PageMeta = {
  namespace: 'mes-evenements',
  icon: <CalendarCheck />,
  auth: { required: true },
  hideFromMenu: true,
};
```

---

#### `/profil` -- ProfilePage

| Field | Value |
|-------|-------|
| **File** | `src/pages/ProfilPage.tsx` |
| **Route** | `/profil` |
| **Pattern** | Profile |
| **Namespace** | `profil` |
| **Icon** | `User` (lucide-react) |
| **Auth** | `{ required: true }` |
| **hideFromMenu** | true |

**Components:** `PageContainer`, `Section`, `Card`, `Text`, `Stack`, `Avatar`, `Button`, `EntityFormRenderer`

**Description:** User profile with avatar, displayName, email (read-only from auth). Editable fields: situation, arrivalDate, budgetMin/budgetMax, workArea, hasChildren, childrenAges, hasPets, status. Edit mode uses `EntityFormRenderer` with User entity (operation: edit, only user-visible fields). Sign out button.

```tsx
export const meta: PageMeta = {
  namespace: 'profil',
  icon: <User />,
  auth: { required: true },
  hideFromMenu: true,
};
```

---

## 4. Navigation Structure

### Header

The `landing` preset provides a header with:
- **Start zone:** App logo (W2M branding)
- **Center zone:** (empty or header nav links for desktop)
- **End zone:** Language switcher (FR/EN/ES) + Auth button (login / user avatar menu)

Override in `ViteAppProviders`:

```tsx
<ViteAppProviders
  config={appConfig}
  layout={{
    header: {
      start: () => <AppBranding />,
      end: () => (
        <Stack direction="row" gap="sm" align="center">
          <FloatingLanguageSwitcher />
          <AuthHeader />
        </Stack>
      ),
    },
  }}
/>
```

### Footer

Standard footer with:
- Copyright: "(c) 2026 Welcome to Madrid"
- Legal links: Mentions legales, Confidentialite, Conditions
- Social links (optional)

Configure in `src/config/legal.ts`:

```typescript
export const legalConfig = {
  companyName: 'Welcome to Madrid',
  links: [
    { path: '/mentions-legales', label: 'Mentions legales' },
    { path: '/confidentialite', label: 'Confidentialite' },
    { path: '/conditions', label: 'Conditions' },
  ],
};
```

### Mobile Bottom Navigation Bar

The `landing` preset does not include a bottom nav bar natively. This must be added as a custom layout override for mobile. See Section 8 for the 5-item bottom nav specification.

Implementation: custom `BottomNavBar` component rendered via layout override in `mergedbar` slot, visible only on mobile (CSS `display: none` above `md` breakpoint).

```tsx
layout={{
  mergedbar: () => <BottomNavBar />,
}}
```

### No Sidebar

The `landing` preset does NOT have a sidebar. All navigation is through the header (desktop) and bottom bar (mobile).

---

## 5. Entities Used

### Entities this app READS (public / guest)

| Entity | Operations | Notes |
|--------|-----------|-------|
| **Neighborhood** | Read (list, detail) | Available only (status = available). Filter by zone, sort by scores/rent. |
| **Partner** | Read (list, detail) | Available only (status = available). Filter by category, zone. Boosted first in category views. |
| **Review** | Read (list by partnerId) | Available only (status = available). Displayed on partner detail page. |
| **BonPlan** | Read (list, detail) | Available only (status = available, validUntil >= today). Filter by category. |
| **Event** | Read (list, detail) | Upcoming + past. Filter by eventType. |
| **ChecklistTemplate** | Read (list) | Available only (status = available). Used during onboarding to suggest checklists. |

### Entities this app READS + WRITES (authenticated user)

| Entity | Operations | Notes |
|--------|-----------|-------|
| **User** | Read own, Update own | Profile data. Created by system at auth. Updated during onboarding and profile edit. |
| **UserChecklist** | Create, Read own, Update own, Delete own | Created from templates during onboarding. Steps toggled on checklist detail page. Custom checklists added by user. |
| **Review** | Create, Read | 1 per user per partner. Rating (1-5) + comment (max 500 chars). |
| **RSVP** | Create, Read own, Update own | Toggle confirmed/cancelled. 1 per user per event. |
| **UserFavorite** | Create, Read own, Delete own | Save/unsave partners and bons plans. |
| **ContactClick** | Create | Logged on WhatsApp/email/phone/website click. userId optional (guest or user). |

### Entities NOT used by this app

| Entity | Reason |
|--------|--------|
| CreditTransaction | Partners app only |
| PushCampaign | Partners + Admin apps only |

---

## 6. Custom Components Needed

These components do not exist in the framework and must be built:

### 6.1 `OnboardingWizard`

**Location:** `src/components/OnboardingWizard.tsx`
**Purpose:** Multi-step wizard for user onboarding
**Props:**
- `onComplete: (profileData, selectedChecklists) => void`
- `initialData?: Partial<User>` (for resuming)

**Internals:** Uses framework `Stepper` component for step navigation and `Progress` for progress bar. Step 1: profile form fields. Step 2: checklist template selection (list of cards with toggles, filtered by user profile). Step 3: confirmation summary.

---

### 6.2 `ChecklistProgress`

**Location:** `src/components/ChecklistProgress.tsx`
**Purpose:** Step list with checkboxes and progress bar
**Props:**
- `steps: Array<{ order, title, description, links, completed, completedAt }>`
- `onToggleStep: (stepIndex: number, completed: boolean) => void`
- `onAddStep?: (title: string) => void`
- `progress: number` (0-100)

**Internals:** Uses framework `Checkbox`, `Progress`, `Card`, `Stack`, `Text`, `Button`, `Input`.

---

### 6.3 `StarRating`

**Location:** `src/components/StarRating.tsx`
**Purpose:** 1-5 star rating display and input widget
**Props:**
- `value: number` (1-5)
- `onChange?: (value: number) => void` (if interactive)
- `readOnly?: boolean`
- `size?: 'sm' | 'md' | 'lg'`

**Internals:** Renders 5 `Star` icons (lucide-react) with filled/empty states. Interactive mode: click to set rating. Display mode: shows filled stars + half star if applicable.

**Note:** The framework has a built-in `rating` field type for forms, but this standalone component is needed for display on partner cards and review lists.

---

### 6.4 `ContactDeepLink`

**Location:** `src/components/ContactDeepLink.tsx`
**Purpose:** WhatsApp/email button with pre-filled i18n message
**Props:**
- `type: 'whatsapp' | 'email' | 'phone' | 'website'`
- `value: string` (phone number, email, or URL)
- `partnerName: string`
- `partnerId: string`
- `userId?: string`

**Internals:**
- WhatsApp: `https://wa.me/{phone}?text={encodeURIComponent(message)}`
- Email: `mailto:{email}?subject={subject}&body={body}`
- Phone: `tel:{phone}`
- Website: direct URL open
- Pre-filled message (FR): "Bonjour, je vous ai trouve sur Welcome to Madrid."
- On click: calls Edge Function `track_contact_click` to log the ContactClick event, then opens the deep link.

---

### 6.5 `NeighborhoodScoreCard`

**Location:** `src/components/NeighborhoodScoreCard.tsx`
**Purpose:** Visual display of neighborhood scores (family, transport, nightlife, green)
**Props:**
- `scores: { family: number, transport: number, nightlife: number, green: number }` (each 1-5)
- `variant?: 'bars' | 'radar'`

**Internals:** Default variant: horizontal score bars with labels and filled segments (1-5). Each bar uses the theme's primary/accent colors. Optional radar/spider chart variant for desktop (can use a lightweight chart library like recharts).

---

### 6.6 `EventRSVPButton`

**Location:** `src/components/EventRSVPButton.tsx`
**Purpose:** Toggle RSVP with capacity check
**Props:**
- `eventId: string`
- `userId?: string`
- `currentRsvpStatus?: 'available' | 'cancelled' | null`
- `rsvpCount: number`
- `maxCapacity?: number | null`
- `onRsvpChange: (status: 'available' | 'deleted') => void`

**Internals:** Uses framework `Button` and `ActionButton`. States: not logged in (shows "Connectez-vous pour participer", framework handles auth automatically), no RSVP (shows "J'y participe"), available/confirmed (shows "Annuler ma participation"), event full (shows "Evenement complet", disabled). Calls Edge Function `toggle_rsvp`.

---

### 6.7 `CategoryGrid`

**Location:** `src/components/CategoryGrid.tsx`
**Purpose:** Grid of 10 service categories with icons
**Props:**
- `categories: Array<{ slug, name, icon, description }>`
- `onCategoryClick: (slug: string) => void`

**Internals:** Uses framework `Grid` (cols [2, 2, 3, 5]) and `Card`. Each card shows a lucide-react icon, category name, and a short description. Wrapped in `Link` for navigation to `/services/:category`.

---

### 6.8 `BoostedBadge`

**Location:** `src/components/BoostedBadge.tsx`
**Purpose:** Visual badge for boosted/sponsored partners and bons plans
**Props:**
- `type: 'boost' | 'sponsored'`

**Internals:** Uses framework `Badge` with `variant="primary"`. Shows "En avant" for boost, "Sponsorise" for sponsored. Accent-colored background.

---

### 6.9 `BottomNavBar`

**Location:** `src/components/BottomNavBar.tsx`
**Purpose:** Mobile bottom navigation bar with 5 items
**Props:** none (reads current route from `useLocation`)

**Internals:** Fixed bottom bar, visible only on mobile (below `md` breakpoint). Uses framework `Stack`, `Link`, lucide-react icons. Active item highlighted with primary color. See Section 8 for items.

---

### 6.10 `ReviewForm`

**Location:** `src/components/ReviewForm.tsx`
**Purpose:** Form to submit a review on a partner
**Props:**
- `partnerId: string`
- `existingReview?: Review` (for edit mode)
- `onSubmit: (data: { rating: number, comment: string }) => void`

**Internals:** Uses custom `StarRating` (interactive) + framework `Textarea` (max 500 chars) + `Button`. Validates: rating required (1-5), comment required and max 500 chars.

---

### 6.11 `FavoriteButton`

**Location:** `src/components/FavoriteButton.tsx`
**Purpose:** Toggle favorite on partners and bons plans
**Props:**
- `targetType: 'partner' | 'bon_plan'`
- `targetId: string`
- `isFavorited: boolean`
- `onToggle: () => void`

**Internals:** Heart icon (lucide-react `Heart`), filled when favorited. Uses `ActionButton` for async toggle. Requires auth (framework handles auth automatically if not authenticated).

---

## 7. Edge Functions Called

| Function Name | Trigger | Description | Auth Required |
|---------------|---------|-------------|---------------|
| `track_contact_click` | User clicks WhatsApp/email/phone/website on partner fiche | Creates a ContactClick record: partnerId, userId (optional), contactType, timestamp. Increments Partner.totalClicks. | No (guest allowed) |
| `toggle_rsvp` | User clicks "J'y participe" / "Annuler" on event | Creates or updates RSVP record. Checks capacity (if maxCapacity set). Recalculates Event.rsvpCount. Returns updated RSVP status. | Yes (user) |
| `submit_review` | User submits review form on partner detail | Creates Review record. Enforces 1 review per user per partner. Recalculates Partner.averageRating and Partner.reviewCount. | Yes (user) |
| `complete_onboarding` | User finishes onboarding wizard | Updates User profile fields. Creates UserChecklist instances from selected ChecklistTemplate IDs. Sets User.onboardingCompleted = true. | Yes (user) |
| `update_checklist_step` | User checks/unchecks a step in a checklist | Updates the specific step's completed/completedAt fields. Recalculates UserChecklist.progress. | Yes (user) |
| `add_custom_step` | User adds a custom step to a checklist | Appends a new step to UserChecklist.steps array. Recalculates progress. | Yes (user) |
| `toggle_favorite` | User saves/unsaves a partner or bon plan | Creates or deletes UserFavorite record. | Yes (user) |
| `get_recommended_checklists` | Onboarding wizard Step 2 | Receives user profile data, returns filtered ChecklistTemplate list matching targetProfiles. | Yes (user) |

### CRUD Functions (auto-generated)

Standard CRUD read operations are handled by the framework's `createSupabaseCrudFunctions` for:
- Neighborhood (read/list)
- Partner (read/list with filter by category, zone, boost ordering)
- Review (list by partnerId)
- BonPlan (read/list with filter by category, date)
- Event (read/list with filter by eventType)
- ChecklistTemplate (list)
- UserChecklist (read/list by userId)
- UserFavorite (list by userId)
- RSVP (list by userId)

---

## 8. Mobile Bottom Navigation

5 bottom nav items, visible on mobile only:

| Position | Label | Icon (lucide-react) | Route | Notes |
|----------|-------|---------------------|-------|-------|
| 1 | Accueil | `Home` | `/` | Home page |
| 2 | Quartiers | `MapPin` | `/quartiers` | Neighborhoods list |
| 3 | Services | `Briefcase` | `/services` | Service categories |
| 4 | Bons Plans | `Tag` | `/bons-plans` | Deals list |
| 5 | Mon Plan | `ClipboardCheck` | `/mon-plan` | Personal dashboard (auth required) |

**Behavior:**
- Active item: icon + label in `--primary` color (#e07c3e)
- Inactive items: icon + label in `--muted-foreground` color
- "Mon Plan" tab: if user not authenticated, the framework handles auth automatically (with return URL to `/mon-plan`)
- Fixed to bottom of viewport, height ~60px, background `--card` with top border `--border`
- Hidden on desktop (above `md` breakpoint) via CSS

**Implementation:**

```tsx
const NAV_ITEMS = [
  { label: 'Accueil', icon: Home, path: '/' },
  { label: 'Quartiers', icon: MapPin, path: '/quartiers' },
  { label: 'Services', icon: Briefcase, path: '/services' },
  { label: 'Bons Plans', icon: Tag, path: '/bons-plans' },
  { label: 'Mon Plan', icon: ClipboardCheck, path: '/mon-plan', auth: true },
];
```

---

## 9. Routing Summary Table

| Route | Page Component | File | Auth | Menu | Pattern |
|-------|---------------|------|------|------|---------|
| `/` | HomePage | `HomePage.tsx` | No | Yes | Landing |
| `/quartiers` | NeighborhoodsPage | `QuartiersPage.tsx` | No | Yes | List (card grid) |
| `/quartiers/:id` | NeighborhoodDetailPage | `QuartiersDetailPage.tsx` | No | Hidden | Detail |
| `/services` | ServicesPage | `ServicesPage.tsx` | No | Yes | Landing (category grid) |
| `/services/:category` | ServiceCategoryPage | `ServicesCategoryPage.tsx` | No | Hidden | List (card list) |
| `/partenaires/:id` | PartnerDetailPage | `PartenairesDetailPage.tsx` | No | Hidden | Detail |
| `/bons-plans` | BonsPlansPage | `BonsPlansPage.tsx` | No | Yes | List (card list) |
| `/bons-plans/:id` | BonPlanDetailPage | `BonsPlansDetailPage.tsx` | No | Hidden | Detail |
| `/evenements` | EventsPage | `EvenementsPage.tsx` | No | Yes | List (card list) |
| `/evenements/:id` | EventDetailPage | `EvenementsDetailPage.tsx` | No | Hidden | Detail |
| `/mentions-legales` | LegalNoticePage | `MentionsLegalesPage.tsx` | No | Hidden | Detail (static) |
| `/confidentialite` | PrivacyPage | `ConfidentialitePage.tsx` | No | Hidden | Detail (static) |
| `/conditions` | TermsPage | `ConditionsPage.tsx` | No | Hidden | Detail (static) |
| `/onboarding` | OnboardingWizardPage | `OnboardingPage.tsx` | Yes | Hidden | Form (wizard) |
| `/mon-plan` | MyPlanPage | `MonPlanPage.tsx` | Yes | Yes | Dashboard |
| `/mon-plan/:checklistId` | ChecklistDetailPage | `MonPlanDetailPage.tsx` | Yes | Hidden | Detail (interactive) |
| `/mes-favoris` | FavoritesPage | `MesFavorisPage.tsx` | Yes | Hidden | List (card list) |
| `/mes-evenements` | MyEventsPage | `MesEvenementsPage.tsx` | Yes | Hidden | List (card list) |
| `/profil` | ProfilePage | `ProfilPage.tsx` | Yes | Hidden | Profile |

**Total: 19 pages** (13 public + 6 protected)

---

## 10. Data Fetching Strategy

| Data | Hook / Method | Caching |
|------|--------------|---------|
| Neighborhoods list | `useCrudList(neighborhoodEntity)` | Standard |
| Neighborhood detail | `useCrud(neighborhoodEntity).get(id)` | Standard |
| Partners by category | `useCrudList(partnerEntity)` with filter `{ where: [['categories', 'array-contains', category], ['status', '==', 'available']] }`, order by `boostActive desc` | Standard |
| Partners by zone | `useCrudList(partnerEntity)` with filter on zones | Standard |
| Partner detail | `useCrud(partnerEntity).get(id)` | Standard |
| Reviews by partner | `useCrudList(reviewEntity)` with filter `{ where: [['partnerId', '==', id], ['status', '==', 'available']] }` | Standard |
| Bons plans list | `useCrudList(bonPlanEntity)` with filter `{ where: [['status', '==', 'available']] }`, order by date desc | Standard |
| Events list | `useCrudList(eventEntity)` with filter `{ where: [['status', '==', 'available']] }`, order by eventDate asc | Standard |
| User's checklists | `useCrudList(userChecklistEntity)` with filter `{ where: [['userId', '==', uid]] }` | Standard |
| User's favorites | `useCrudList(userFavoriteEntity)` with filter `{ where: [['userId', '==', uid]] }` | Standard |
| User's RSVPs | `useCrudList(rsvpEntity)` with filter `{ where: [['userId', '==', uid]] }` | Standard |
| Checklist templates | `useCrudList(checklistTemplateEntity)` | Standard |

---

## 11. Post-Login Redirect Logic

```
User logs in (framework handles authentication automatically)
  |
  v
Is onboardingCompleted === true?
  YES --> redirect to intended page (or /mon-plan)
  NO  --> redirect to /onboarding
```

The framework handles redirect after authentication. Post-login routing is configured via auth config and route guards.

---

## 12. i18n Namespaces

Each page has a namespace matching its `NAMESPACE` export. Translation files structure:

```
src/locales/
  fr/
    home.json
    quartiers.json
    quartier-detail.json
    services.json
    service-category.json
    partenaire-detail.json
    bons-plans.json
    bon-plan-detail.json
    evenements.json
    evenement-detail.json
    mentions-legales.json
    confidentialite.json
    conditions.json
    onboarding.json
    mon-plan.json
    checklist-detail.json
    mes-favoris.json
    mes-evenements.json
    profil.json
    common.json        (shared: nav labels, buttons, errors)
  en/
    ... (same structure, translated later)
  es/
    ... (same structure, translated later)
```

**Hardcode French first.** Strings are written directly in TSX. i18n extraction and translation happen in Phase 4 (CONFIGURE).

---

## 13. SEO Considerations

| Page | Title (FR) | Description |
|------|-----------|-------------|
| `/` | "Welcome to Madrid - S'installer a Madrid en toute serenite" | "Plateforme tout-en-un pour les francophones qui s'installent a Madrid. Quartiers, services, checklists, communaute." |
| `/quartiers` | "Quartiers de Madrid - Welcome to Madrid" | "Decouvrez les 25 quartiers de Madrid : ambiance, loyers, scores, commodites." |
| `/services` | "Services a Madrid - Welcome to Madrid" | "Trouvez les meilleurs prestataires francophones a Madrid." |
| `/bons-plans` | "Bons Plans Madrid - Welcome to Madrid" | "Offres et bons plans pour les francophones a Madrid." |
| `/evenements` | "Evenements a Madrid - Welcome to Madrid" | "Networking, aperos, activites : rejoignez la communaute francophone de Madrid." |

Dynamic pages (detail pages) use entity data for title/description via meta tags.

---

**This LLD is the implementation blueprint for the Public app. All pages, components, entities, functions, and navigation are specified. Proceed to Phase 1: SCAFFOLD.**
