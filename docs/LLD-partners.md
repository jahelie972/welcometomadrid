# LLD — Partners App (partners.w2m.com)

> **Low-Level Design** for the Welcome to Madrid Partners application.
> This document is the implementation blueprint. Every route, component, entity usage, and integration point is specified here.

---

## 1. App Configuration

| Setting | Value |
|---------|-------|
| **App Name** | W2M Partners |
| **Domain** | partners.w2m.com |
| **Preset** | `admin` (sidebar navigation, dashboard-focused) |
| **Builder** | Vite |
| **Backend** | Supabase (shared instance with Public + Admin apps) |
| **Hosting** | Vercel |
| **PWA** | No |
| **i18n** | FR (hardcoded first) / EN / ES |
| **Default Locale** | `fr` |
| **Theme** | SaaS Default |

### Auth Configuration

| Setting | Value |
|---------|-------|
| **Providers** | Email + Password (Supabase Auth) |
| **Self-registration** | Yes (framework handles registration automatically) |
| **Post-registration flow** | HomePage (morphing pattern) -> Onboarding wizard -> Pending validation. No separate login/register pages — HomePage IS the auth entry point. |
| **Initial role** | `user` — new signups start as `user`. After super validates their Partner application, they are promoted to `admin` role. |
| **Session persistence** | Supabase session (localStorage token) |
| **Password reset** | Supabase built-in password reset flow |

### Role Flow

| State | DB Role | Partner Status | Can Do |
|-------|---------|----------------|--------|
| Just registered | `user` | no Partner row yet | Fill onboarding form → creates Partner in `draft` |
| Application submitted | `user` | `draft` | Wait for validation. Can edit their draft Partner fiche. |
| Validated by super | `admin` | `available` | Full partner features: BonPlans, Events, PushCampaigns, Stats, Credits |
| Rejected by super | `user` | `deleted` | Can resubmit (edit and resubmit sets status back to `draft`) |

> **Note:** Partner-owned entities (BonPlan, Event, PushCampaign) require `admin` role. Only validated partners can create them.

### Stripe Configuration

| Setting | Value |
|---------|-------|
| **Mode** | Test (dev) / Live (prod) |
| **Products** | Credit packs (one-time Checkout sessions) |
| **Subscriptions** | Starter / Pro plans (config ready, activated Jan 2027) |
| **Webhook endpoint** | Supabase Edge Function `stripe-webhook` |
| **Success URL** | `{origin}/credits?session_id={CHECKOUT_SESSION_ID}&status=success` |
| **Cancel URL** | `{origin}/credits?status=cancelled` |
| **Customer creation** | On first purchase (linked to `partner.id` via Stripe metadata) |

### Supabase Configuration

| Setting | Value |
|---------|-------|
| **Auth** | Email + Password provider enabled |
| **Storage buckets** | `partner-logos`, `partner-photos`, `bonplan-images`, `event-images` |
| **RLS** | Enabled on all tables |
| **Edge Functions** | See Section 7 |

---

## 2. Theme Definition

The Partners app uses the **SaaS Default** theme with minimal overrides. The admin preset provides a clean, professional interface optimized for desktop use.

### Base Theme (SaaS Default)

| Token | Value |
|-------|-------|
| **Font family** | Inter |
| **Border radius** | `0.5rem` (medium) |
| **Density** | Default |
| **Color scheme** | Light (with dark mode toggle in settings) |

### Color Palette

| Token | Light | Dark | Usage |
|-------|-------|------|-------|
| **Primary** | `#2563EB` (blue-600) | `#3B82F6` (blue-500) | Buttons, links, active states |
| **Primary foreground** | `#FFFFFF` | `#FFFFFF` | Text on primary |
| **Secondary** | `#F1F5F9` (slate-100) | `#1E293B` (slate-800) | Secondary buttons, subtle backgrounds |
| **Background** | `#FFFFFF` | `#0F172A` (slate-900) | Page background |
| **Card** | `#FFFFFF` | `#1E293B` (slate-800) | Card surfaces |
| **Muted** | `#F1F5F9` (slate-100) | `#334155` (slate-700) | Disabled, placeholder |
| **Destructive** | `#EF4444` (red-500) | `#F87171` (red-400) | Delete, error |
| **Success** | `#22C55E` (green-500) | `#4ADE80` (green-400) | Approved, active |
| **Warning** | `#F59E0B` (amber-500) | `#FBBF24` (amber-400) | Pending, attention |

### Brand Override

| Token | Value | Rationale |
|-------|-------|-----------|
| **Accent** | `#2563EB` (blue-600) | Neutral professional blue, consistent with SaaS default |

No further brand color overrides needed. The SaaS default palette is appropriate for a professional partner dashboard.

---

## 3. Pages — Full Routing Table

### 3.0 HomePage (Morphing / Redirect Pattern)

| Property | Value |
|----------|-------|
| **Route** | `/` |
| **File** | `src/pages/home.tsx` |
| **PageMeta** | `{ namespace: "home" }` |
| **Pattern** | Morphing HomePage (SaaS App Pattern) |
| **Auth** | **None** — HomePage is never auth-guarded. It is the entry point for unauthenticated users. |
| **Description** | Shows landing page with embedded auth form (login + register) when not authenticated. Redirects to `/dashboard` (or `/onboarding` if onboarding not completed) when authenticated. |

**Framework pattern:** HomePage IS the login/register. Do NOT create separate LoginPage or RegisterPage.

```tsx
import { useAuth } from '@donotdev/auth';
import { useNavigate } from '@donotdev/router';
import { useEffect } from 'react';

export default function HomePage() {
  const { user } = useAuth('user');
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      // Check if partner has completed onboarding
      // If not, redirect to onboarding wizard
      const onboardingCompleted = /* check partner.status !== undefined (partner row exists with status set) */;
      navigate(onboardingCompleted ? '/dashboard' : '/onboarding', { replace: true });
    }
  }, [user, navigate]);

  // Not authenticated → render landing page with embedded auth form
  return (
    <LandingWithAuthForm />
  );
}

export const meta: PageMeta = {
  namespace: 'home',
};
```

**Behavior:**
- Unauthenticated: displays a landing page with value proposition for partners and an embedded auth form (email + password, with both login and registration since self-registration is enabled).
- Authenticated + onboarding completed: redirects to `/dashboard`.
- Authenticated + onboarding NOT completed: redirects to `/onboarding`.
- There is NO separate `/login` or `/register` route. HomePage IS the login/register.

---

### 3.1 PartnerOnboardingPage

| Property | Value |
|----------|-------|
| **Route** | `/onboarding` |
| **File** | `src/pages/onboarding.tsx` |
| **PageMeta** | `{ namespace: "onboarding", icon: "ClipboardList", auth: true, hideFromMenu: true }` |
| **Pattern** | Custom (multi-step wizard) |
| **Description** | Multi-step wizard to complete partner profile. 6 steps: company info, services, zones, languages, contacts, photos. |

**Key components:**
- `PartnerOnboardingWizard` (custom, see Section 6)
- Step indicators / progress bar
- Per-step form fields (see below)
- `Button` (previous / next / submit)

**Wizard steps:**

| Step | Title | Fields |
|------|-------|--------|
| 1 | Informations entreprise | `companyName`, `nif`, `description`, `logo` |
| 2 | Services | `categories` (multiselect from 10 categories), `services` (array: name, description, priceRange) |
| 3 | Zones d'intervention | `zones` (multiselect from 25 neighborhoods) |
| 4 | Langues et horaires | `languages` (multiselect: FR/ES/EN), `schedule` (text) |
| 5 | Coordonnees | `phone`, `email`, `whatsapp`, `website` |
| 6 | Photos | `photos` (image upload, max 10) |

**Behavior:**
- Each step validates before allowing next
- Progress is saved at each step (partial save to Partner row)
- Final submit sets `status: "draft"` and triggers admin notification
- If partner already completed onboarding, redirect to `/dashboard`
- Partner can return to onboarding if `status: "deleted"` (rejected — to fix and re-submit)

---

### 3.2 DashboardPage

| Property | Value |
|----------|-------|
| **Route** | `/dashboard` |
| **File** | `src/pages/dashboard.tsx` |
| **PageMeta** | `{ namespace: "dashboard", icon: "LayoutDashboard", auth: true }` |
| **Pattern** | Dashboard |
| **Description** | Partner performance overview. KPI cards + 30-day trend chart + recent activity. |

**Key components:**
- `PartnerKPICard` x4 (custom, see Section 6):
  - Vues de fiche (totalViews, trend)
  - Clics contact (totalClicks, trend)
  - Note moyenne (averageRating, reviewCount)
  - Solde credits (creditBalance, link to `/credits`)
- Chart component (line chart, 30-day history of views + clicks)
- Recent contact clicks table (date, type — anonymized)
- Recent reviews list (last 5, with link to `/avis`)

**Data sources:**
- `Partner` (own record: totalViews, totalClicks, averageRating, reviewCount, creditBalance)
- `ContactClick` (own partner, last 30 days, aggregated by day)
- `Review` (own partner, last 5, ordered by date desc)

**Status-gated behavior:**
- `draft` (pending): Show "Votre fiche est en cours de validation" banner. KPIs show zeros. Suggest completing profile.
- `deleted` (rejected): Show "Votre fiche a ete rejetee" banner with `rejectionReason`. Link to `/onboarding` to fix and re-submit.
- `available` (approved): Full dashboard.
- `suspended`: Show "Votre compte est suspendu" banner. KPIs visible but partner is not public. Link to contact support.

---

### 3.3 MyProfilePage

| Property | Value |
|----------|-------|
| **Route** | `/ma-fiche` |
| **File** | `src/pages/ma-fiche/index.tsx` |
| **PageMeta** | `{ namespace: "my-profile", icon: "Building2", auth: true }` |
| **Pattern** | Form |
| **Description** | Edit partner public profile. All fields from the Partner entity that are guest-visible. |

**Key components:**
- `EntityFormRenderer` (Partner entity, filtered to editable fields)
- Image upload for `logo` and `photos`
- `services` array editor (add/remove service entries)
- `categories` multiselect
- `zones` multiselect
- `languages` multiselect
- `Button` (save changes)
- `Button` (preview) -> navigate to `/ma-fiche/preview`
- Status badge showing current `status`

**Behavior:**
- On save: updates Partner row. If `status` was `deleted` (rejected), sets back to `draft` (re-submission triggers admin notification).
- Validation: NIF format check, at least 1 category, at least 1 zone, at least 1 language.

---

### 3.4 ProfilePreviewPage

| Property | Value |
|----------|-------|
| **Route** | `/ma-fiche/preview` |
| **File** | `src/pages/ma-fiche/preview.tsx` |
| **PageMeta** | `{ namespace: "profile-preview", icon: "Eye", auth: true, hideFromMenu: true }` |
| **Pattern** | Detail |
| **Description** | Preview the partner profile as a client would see it on the public app. |

**Key components:**
- `FichePreview` (custom, see Section 6)
- `Button` (back to edit) -> navigate to `/ma-fiche`

**Behavior:**
- Read-only view of the partner's own profile
- Renders the same layout as `PartnerDetailPage` on the public app (description, services, photos, contact buttons, reviews section)
- Contact buttons are disabled (preview mode)

---

### 3.5 ReviewsPage

| Property | Value |
|----------|-------|
| **Route** | `/avis` |
| **File** | `src/pages/avis.tsx` |
| **PageMeta** | `{ namespace: "reviews", icon: "MessageSquare", auth: true }` |
| **Pattern** | List |
| **Description** | List of all reviews received by this partner. Ability to respond to each review. |

**Key components:**
- Summary bar: average rating (stars), total review count
- `EntityList` / custom list of `Review` entities (filtered by `partnerId = own`)
- Each review card: author name, rating (stars), comment, date, partner response (if exists)
- `ReviewResponseForm` (custom, see Section 6) — inline form to respond to a review
- Sort: by date (newest first), by rating
- Filter: by rating (1-5), by response status (responded / not responded)

**Behavior:**
- Partner can respond once per review (`partnerResponse` field)
- Response form appears inline below the review
- After response, form is replaced by the response text with timestamp

---

### 3.6 MyBonsPlansPage

| Property | Value |
|----------|-------|
| **Route** | `/bons-plans` |
| **File** | `src/pages/bons-plans/index.tsx` |
| **PageMeta** | `{ namespace: "bons-plans", icon: "Tag", auth: true }` |
| **Pattern** | List |
| **Description** | CRUD list of this partner's bons plans. |

**Key components:**
- `EntityList` of `BonPlan` entities (filtered by `partnerId = own`)
- Each row: title, category, validFrom, validUntil, status badge (available/expired/deleted)
- `Button` (create new) -> navigate to `/bons-plans/nouveau`
- Row click -> navigate to `/bons-plans/:id`
- Delete action (with confirmation dialog)

**Behavior:**
- Only shows bons plans owned by the current partner
- Status badges: green (available), gray (expired), red (deleted)

---

### 3.7 CreateBonPlanPage

| Property | Value |
|----------|-------|
| **Route** | `/bons-plans/nouveau` |
| **File** | `src/pages/bons-plans/nouveau.tsx` |
| **PageMeta** | `{ namespace: "create-bon-plan", icon: "Plus", auth: true, hideFromMenu: true }` |
| **Pattern** | Form |
| **Description** | Create a new bon plan. |

**Key components:**
- `EntityFormRenderer` (BonPlan entity)
- Fields: `title`, `description` (rich text), `image` (upload), `category` (select from 10), `validFrom` (date), `validUntil` (date), `conditions` (text)
- `Button` (cancel) -> navigate back
- `Button` (publish)

**Behavior:**
- `partnerId` auto-set to current partner
- `status` auto-set to `available`
- `isSponsored` auto-set to `false`
- Validation: `validUntil >= validFrom`, required fields
- On success: redirect to `/bons-plans`

---

### 3.8 EditBonPlanPage

| Property | Value |
|----------|-------|
| **Route** | `/bons-plans/:id` |
| **File** | `src/pages/bons-plans/[id].tsx` |
| **PageMeta** | `{ namespace: "edit-bon-plan", icon: "Edit", auth: true, hideFromMenu: true }` |
| **Pattern** | Form |
| **Description** | Edit an existing bon plan. |

**Key components:**
- `EntityFormRenderer` (BonPlan entity, pre-filled with existing data)
- Same fields as CreateBonPlanPage
- `Button` (cancel)
- `Button` (save changes)
- `Button` (delete) with confirmation

**Behavior:**
- Loads BonPlan by `id`, verifies `partnerId = own`
- On save: updates BonPlan row
- On delete: removes BonPlan (or sets status to `deleted`)
- On success: redirect to `/bons-plans`

---

### 3.9 MyEventsPage

| Property | Value |
|----------|-------|
| **Route** | `/evenements` |
| **File** | `src/pages/evenements/index.tsx` |
| **PageMeta** | `{ namespace: "events", icon: "Calendar", auth: true }` |
| **Pattern** | List |
| **Description** | CRUD list of this partner's events. |

**Key components:**
- `EntityList` of `Event` entities (filtered by `partnerId = own`)
- Each row: title, eventDate, location, eventType, rsvpCount, status badge
- `Button` (create new) -> navigate to `/evenements/nouveau`
- Row click -> navigate to `/evenements/:id`
- Delete action (with confirmation dialog)

**Behavior:**
- Only shows events owned by the current partner
- Status badges: blue (available), gray (past), red (cancelled/deleted)

---

### 3.10 CreateEventPage

| Property | Value |
|----------|-------|
| **Route** | `/evenements/nouveau` |
| **File** | `src/pages/evenements/nouveau.tsx` |
| **PageMeta** | `{ namespace: "create-event", icon: "Plus", auth: true, hideFromMenu: true }` |
| **Pattern** | Form |
| **Description** | Create a new event. |

**Key components:**
- `EntityFormRenderer` (Event entity)
- Fields: `title`, `description` (rich text), `image` (upload), `eventDate` (datetime-local), `location` (text), `eventType` (select), `maxCapacity` (number, optional)
- `Button` (cancel)
- `Button` (publish)

**Behavior:**
- `partnerId` auto-set to current partner
- `status` auto-set to `available`
- `rsvpCount` auto-set to `0`
- Validation: `eventDate` must be in the future, required fields
- On success: redirect to `/evenements`

---

### 3.11 EditEventPage

| Property | Value |
|----------|-------|
| **Route** | `/evenements/:id` |
| **File** | `src/pages/evenements/[id].tsx` |
| **PageMeta** | `{ namespace: "edit-event", icon: "Edit", auth: true, hideFromMenu: true }` |
| **Pattern** | Form |
| **Description** | Edit an existing event. |

**Key components:**
- `EntityFormRenderer` (Event entity, pre-filled)
- Same fields as CreateEventPage
- Additional read-only display: `rsvpCount`
- `Button` (cancel)
- `Button` (save changes)
- `Button` (cancel event) with confirmation — sets status to `cancelled`
- `Button` (delete) with confirmation

**Behavior:**
- Loads Event by `id`, verifies `partnerId = own`
- On save: updates Event row
- On success: redirect to `/evenements`

---

### 3.12 CreditsPage

| Property | Value |
|----------|-------|
| **Route** | `/credits` |
| **File** | `src/pages/credits.tsx` |
| **PageMeta** | `{ namespace: "credits", icon: "Coins", auth: true }` |
| **Pattern** | Custom (balance + purchase + history) |
| **Description** | Credit wallet: current balance, purchase packs via Stripe, transaction history. |

**Key components:**
- `CreditBalance` (custom, see Section 6) — large balance display + "Acheter des credits" CTA
- `CreditPackSelector` (custom, see Section 6) — 3 pack options with Stripe Checkout
- Transaction history table (`EntityList` of `CreditTransaction` filtered by `partnerId = own`)
  - Columns: date, type (purchase/spend/refund/monthly_grant), description, amount (+/-), balanceAfter
  - Sort: by date desc
  - Type badges: green (purchase/refund/monthly_grant), red (spend)

**Behavior:**
- On page load with `?session_id=...&status=success`: show success toast, refresh balance
- On page load with `?status=cancelled`: show info toast "Achat annule"
- Pack purchase: calls Edge Function `create-checkout-session` -> redirect to Stripe Checkout -> return to `/credits?session_id=...&status=success`

---

### 3.13 BoostsPage

| Property | Value |
|----------|-------|
| **Route** | `/boosts` |
| **File** | `src/pages/boosts/index.tsx` |
| **PageMeta** | `{ namespace: "boosts", icon: "Rocket", auth: true }` |
| **Pattern** | List |
| **Description** | List of all boost and push campaigns for this partner, with status. |

**Key components:**
- `EntityList` of `PushCampaign` entities (filtered by `partnerId = own`)
- Each row: type (boost_list / push_notification), status badge, creditCost, startsAt, expiresAt, impressions, clicks
- `Button` (create new) -> navigate to `/boosts/nouveau`
- Row click -> navigate to `/boosts/:id`

**Status badges:**
- `draft`: yellow "En attente"
- `approved`: blue "Approuve"
- `deleted`: red "Rejete"
- `available`: green "Actif"
- `completed`: gray "Termine"
- `expired`: gray "Expire"

---

### 3.14 CreateBoostPage

| Property | Value |
|----------|-------|
| **Route** | `/boosts/nouveau` |
| **File** | `src/pages/boosts/nouveau.tsx` |
| **PageMeta** | `{ namespace: "create-boost", icon: "Plus", auth: true, hideFromMenu: true }` |
| **Pattern** | Form |
| **Description** | Create a new boost or push campaign. |

**Key components:**
- `BoostTypeSelector` (custom, see Section 6) — choose between boost_list and push_notification
- Conditional form based on type:
  - **Boost liste:** credit cost display (1-2 credits), duration (7 days), confirmation
  - **Campagne push:** `message` (textarea), `CampaignTargetingForm` (custom, see Section 6), credit cost display (3-5 credits)
- `CreditBalance` (inline, shows current balance)
- `Button` (cancel)
- `Button` (launch / submit)

**Behavior:**
- Check credit balance before allowing submission
- If insufficient credits: show warning + link to `/credits`
- **Boost liste:** calls Edge Function `activate-boost` -> immediate activation, credits debited, redirect to `/boosts`
- **Campagne push:** creates PushCampaign with `status: "draft"`, credits NOT debited yet, redirect to `/boosts`

---

### 3.15 BoostDetailPage

| Property | Value |
|----------|-------|
| **Route** | `/boosts/:id` |
| **File** | `src/pages/boosts/[id].tsx` |
| **PageMeta** | `{ namespace: "boost-detail", icon: "BarChart3", auth: true, hideFromMenu: true }` |
| **Pattern** | Detail |
| **Description** | Detail view of a boost/campaign with performance stats. |

**Key components:**
- Status badge (large)
- Campaign info: type, creditCost, startsAt, expiresAt, message (if push), targetFilters (if push)
- If `status = deleted` (rejected): display `rejectionReason`
- Performance stats (if active/completed/expired):
  - Impressions count
  - Clicks count
  - Click-through rate (clicks / impressions * 100)
- `Button` (back to list) -> navigate to `/boosts`

---

### 3.16 SettingsPage

| Property | Value |
|----------|-------|
| **Route** | `/parametres` |
| **File** | `src/pages/parametres.tsx` |
| **PageMeta** | `{ namespace: "settings", icon: "Settings", auth: true }` |
| **Pattern** | Settings |
| **Description** | Account settings: email, password, notification preferences, language, subscription (future). |

**Key components:**
- **Section: Compte**
  - Email display (read-only, from Supabase Auth)
  - Change password form
- **Section: Notifications**
  - Toggle: email notifications for new reviews
  - Toggle: email notifications for campaign status changes
- **Section: Langue**
  - Language selector (FR / EN / ES)
- **Section: Abonnement** (visible but inactive until Jan 2027)
  - Current plan display (`free`)
  - Message: "Les abonnements Starter et Pro seront disponibles a partir de janvier 2027"
  - When active: plan details, manage subscription (Stripe Customer Portal), upgrade/downgrade buttons
- **Section: Danger**
  - `Button` (delete account) with double confirmation — calls Edge Function to deactivate partner + delete auth user

---

## 4. Navigation Structure

### Admin Preset Sidebar

The sidebar uses the `admin` preset layout with grouped sections. The partner's company name and logo appear at the top of the sidebar.

```
[Logo / Company Name]
[Validation Status Badge]

--- Section: Principal ---
  Dashboard            /dashboard          LayoutDashboard

--- Section: Ma Fiche ---
  Ma Fiche             /ma-fiche           Building2

--- Section: Contenu ---
  Bons Plans           /bons-plans         Tag
  Evenements           /evenements         Calendar

--- Section: Performance ---
  Avis                 /avis               MessageSquare
  Boosts               /boosts             Rocket

--- Section: Finances ---
  Credits              /credits            Coins

--- Section: Parametres ---
  Parametres           /parametres         Settings
```

**Hidden from menu** (accessible via direct navigation or links):
- `/onboarding`
- `/ma-fiche/preview`
- `/bons-plans/nouveau`
- `/bons-plans/:id`
- `/evenements/nouveau`
- `/evenements/:id`
- `/boosts/nouveau`
- `/boosts/:id`

**Sidebar footer:**
- Credit balance mini-display (number + coin icon)
- Link to `/credits`

**Responsive behavior:**
- Desktop: sidebar always visible (collapsible)
- Tablet/Mobile: sidebar collapsed by default, toggle via hamburger menu

---

## 5. Entities Used

### Entities Read and Written by the Partners App

| Entity | Read | Write | Notes |
|--------|------|-------|-------|
| **Partner** | Own record | Own record | Core entity. Read for dashboard, profile. Write for onboarding, profile edit. |
| **Review** | Own partner's reviews | `partnerResponse` field only | Read all reviews where `partnerId = own`. Write only the response. |
| **BonPlan** | Own partner's bons plans | Full CRUD | Filtered by `partnerId = own`. Create, update, delete own bons plans. |
| **Event** | Own partner's events | Full CRUD | Filtered by `partnerId = own`. Create, update, delete own events. |
| **ContactClick** | Own partner's clicks | None (system-created) | Read for dashboard stats. Aggregated views. |
| **CreditTransaction** | Own partner's transactions | None (system-created) | Read for transaction history. Created by Edge Functions. |
| **PushCampaign** | Own partner's campaigns | Create only | Read for boosts list/detail. Create new campaigns. Status changes by admin/system. |
| **Neighborhood** | All available | None | Read for zone multiselect in onboarding/profile edit. |

### Entity Access Patterns

| Entity | Supabase Table | RLS Policy (Partners App) |
|--------|---------------|--------------------------|
| Partner | `partners` | `SELECT/UPDATE WHERE user_id = auth.uid()` |
| Review | `reviews` | `SELECT WHERE partner_id = (SELECT id FROM partners WHERE user_id = auth.uid())` |
| Review (response) | `reviews` | `UPDATE (partner_response, partner_response_at) WHERE partner_id = own` |
| BonPlan | `bon_plans` | `SELECT/INSERT/UPDATE/DELETE WHERE partner_id = own` |
| Event | `events` | `SELECT/INSERT/UPDATE/DELETE WHERE partner_id = own` |
| ContactClick | `contact_clicks` | `SELECT WHERE partner_id = own` |
| CreditTransaction | `credit_transactions` | `SELECT WHERE partner_id = own` |
| PushCampaign | `push_campaigns` | `SELECT WHERE partner_id = own`, `INSERT` |
| Neighborhood | `neighborhoods` | `SELECT WHERE status = 'available'` |

---

## 6. Custom Components Needed

### 6.1 PartnerOnboardingWizard

**Purpose:** Multi-step form wizard for partner profile creation during onboarding.

**File:** `src/components/partner-onboarding-wizard.tsx`

**Props:**
| Prop | Type | Description |
|------|------|-------------|
| `partnerId` | `string` | Current partner's ID |
| `initialData` | `Partial<Partner>` | Pre-filled data (for re-submission after rejection) |
| `onComplete` | `() => void` | Callback when all steps are submitted |

**Behavior:**
- 6 steps with progress indicator (step number + title)
- Each step is independently validated before proceeding
- Back/Next navigation between steps
- Data saved to Partner row at each step transition (partial save)
- Final step shows summary of all data + "Soumettre pour validation" button
- After final submission: `status` set to `draft`, admin notified

**Internal state:**
- `currentStep: number` (0-5)
- `formData: Partial<Partner>` (accumulated across steps)
- `stepValidation: Record<number, boolean>` (which steps are valid)

---

### 6.2 CreditBalance

**Purpose:** Display current credit balance with prominent styling and purchase CTA.

**File:** `src/components/credit-balance.tsx`

**Props:**
| Prop | Type | Description |
|------|------|-------------|
| `balance` | `number` | Current credit count |
| `variant` | `"full" \| "compact"` | Full (credits page) or compact (sidebar/boost form) |
| `showBuyButton` | `boolean` | Whether to show the purchase CTA |

**Rendering:**
- **Full variant:** Large number display, coin icon, "X credits disponibles" label, "Acheter des credits" button
- **Compact variant:** Inline "X credits" with small coin icon

---

### 6.3 CreditPackSelector

**Purpose:** Display the 3 credit pack options and initiate Stripe Checkout.

**File:** `src/components/credit-pack-selector.tsx`

**Props:**
| Prop | Type | Description |
|------|------|-------------|
| `onSelectPack` | `(packId: string) => void` | Callback when a pack is selected |
| `loading` | `boolean` | Loading state during Stripe redirect |

**Packs displayed:**

| Pack | Credits | Price | Price per credit | Badge |
|------|---------|-------|-----------------|-------|
| Small | 5 | 40 EUR | 8 EUR | — |
| Medium | 10 | 70 EUR | 7 EUR | "Populaire" |
| Large | 20 | 120 EUR | 6 EUR | "Meilleur prix" |

**Rendering:**
- 3 cards side by side (responsive: stack on mobile)
- Each card: pack name, credit count, price, price per credit, select button
- Medium pack highlighted as "Populaire"
- Large pack highlighted as "Meilleur prix"

---

### 6.4 BoostTypeSelector

**Purpose:** Choose between boost_list and push_notification types.

**File:** `src/components/boost-type-selector.tsx`

**Props:**
| Prop | Type | Description |
|------|------|-------------|
| `selected` | `"boost_list" \| "push_notification" \| null` | Currently selected type |
| `onSelect` | `(type: "boost_list" \| "push_notification") => void` | Selection callback |
| `creditBalance` | `number` | Current balance (to show warnings) |

**Rendering:**
- 2 option cards:
  - **Boost liste:** Icon (TrendingUp), title "Boost de categorie", description "Votre fiche remonte en haut de votre categorie pendant 7 jours", cost "1-2 credits", badge "Instantane"
  - **Campagne push:** Icon (Bell), title "Notification ciblee", description "Envoyez une notification aux clients correspondant a vos criteres", cost "3-5 credits", badge "Validation admin"
- Selected card has primary border highlight
- If insufficient credits for a type: card is dimmed with "Credits insuffisants" overlay

---

### 6.5 CampaignTargetingForm

**Purpose:** Define targeting filters for a push campaign.

**File:** `src/components/campaign-targeting-form.tsx`

**Props:**
| Prop | Type | Description |
|------|------|-------------|
| `value` | `TargetFilter[]` | Current filter values |
| `onChange` | `(filters: TargetFilter[]) => void` | Change callback |

**Filter fields:**
| Filter | Type | Options |
|--------|------|---------|
| Zone | multiselect | 25 neighborhoods |
| Categorie | multiselect | 10 service categories |
| Profil client | multiselect | solo / couple / famille / salarie / freelance / etudiant / retraite / digital_nomad |

**Rendering:**
- 3 multiselect dropdowns
- Estimated reach count (if available from Edge Function)
- All filters are optional (empty = all clients)

---

### 6.6 PartnerKPICard

**Purpose:** Display a single KPI metric with trend indicator.

**File:** `src/components/partner-kpi-card.tsx`

**Props:**
| Prop | Type | Description |
|------|------|-------------|
| `title` | `string` | Metric label (e.g., "Vues de fiche") |
| `value` | `number \| string` | Current value |
| `previousValue` | `number` | Previous period value (for trend) |
| `icon` | `LucideIcon` | Icon component |
| `format` | `"number" \| "rating" \| "currency"` | Display format |
| `linkTo` | `string?` | Optional navigation link |

**Rendering:**
- Card with icon, title, large value display
- Trend indicator: green arrow up / red arrow down / gray dash (no change)
- Trend percentage: `((value - previousValue) / previousValue * 100).toFixed(0)%`
- Optional "Voir detail" link

---

### 6.7 ReviewResponseForm

**Purpose:** Inline form for a partner to respond to a review.

**File:** `src/components/review-response-form.tsx`

**Props:**
| Prop | Type | Description |
|------|------|-------------|
| `reviewId` | `string` | Review to respond to |
| `existingResponse` | `string?` | Existing response (if already responded) |
| `onSubmit` | `(response: string) => void` | Submit callback |

**Rendering:**
- If no existing response: textarea (max 500 chars) + character counter + "Repondre" button
- If already responded: read-only display of response + timestamp
- Validation: non-empty, max 500 chars

---

### 6.8 FichePreview

**Purpose:** Render the partner profile exactly as a client would see it on the public app.

**File:** `src/components/fiche-preview.tsx`

**Props:**
| Prop | Type | Description |
|------|------|-------------|
| `partner` | `Partner` | Partner data to preview |
| `reviews` | `Review[]` | Reviews to display |

**Rendering:**
- Header: company name, logo, categories badges, languages badges
- Photo gallery (carousel or grid)
- Description (rich text rendered)
- Services list (name, description, price range for each)
- Contact section (WhatsApp, email, phone, website — buttons disabled with "Apercu" tooltip)
- Schedule display
- Zones covered (neighborhood badges)
- Reviews section: average rating, review count, list of reviews (author, rating, comment, date, partner response)
- Visual banner at top: "Apercu — Voici comment les clients voient votre fiche"

---

## 7. Edge Functions Called

### 7.1 `create-partner-profile`

| Property | Value |
|----------|-------|
| **Trigger** | Called after Supabase Auth signup (framework handles registration automatically) |
| **Method** | POST |
| **Input** | `{ userId: string, companyName: string, email: string }` |
| **Action** | Creates a new row in `partners` table with `status: "draft"`, links to `auth.uid` |
| **Output** | `{ partnerId: string }` |

---

### 7.2 `update-partner-profile`

| Property | Value |
|----------|-------|
| **Trigger** | Called from onboarding wizard and profile edit page |
| **Method** | POST |
| **Input** | `{ partnerId: string, data: Partial<Partner> }` |
| **Action** | Updates partner row. If `status` was `deleted` (rejected) and data changed, resets to `draft`. Sends admin notification if status changes to `draft`. |
| **Output** | `{ success: boolean }` |

---

### 7.3 `create-checkout-session`

| Property | Value |
|----------|-------|
| **Trigger** | Called from `/credits` when partner selects a credit pack |
| **Method** | POST |
| **Input** | `{ partnerId: string, packId: "small" \| "medium" \| "large" }` |
| **Action** | Creates a Stripe Checkout session for the selected pack. Sets metadata: `partnerId`, `packId`, `creditAmount`. |
| **Output** | `{ sessionUrl: string }` |

**Pack definitions (server-side):**

| Pack ID | Stripe Price ID | Credits | Amount (cents) |
|---------|----------------|---------|---------------|
| `small` | `price_w2m_credits_5` | 5 | 4000 |
| `medium` | `price_w2m_credits_10` | 10 | 7000 |
| `large` | `price_w2m_credits_20` | 20 | 12000 |

---

### 7.4 `stripe-webhook`

| Property | Value |
|----------|-------|
| **Trigger** | Stripe webhook events |
| **Method** | POST |
| **Handled events** | `checkout.session.completed`, `customer.subscription.created`, `customer.subscription.updated`, `customer.subscription.deleted` |

**On `checkout.session.completed` (credit purchase):**
1. Extract `partnerId`, `packId`, `creditAmount` from session metadata
2. Create `CreditTransaction` row: `type: "purchase"`, `amount: +creditAmount`, `balanceAfter: currentBalance + creditAmount`, `stripeSessionId`
3. Update `Partner.creditBalance` += `creditAmount`

**On subscription events (future, Jan 2027):**
- `customer.subscription.created`: Update `Partner.subscriptionPlan` and `subscriptionStatus`
- `customer.subscription.updated`: Update plan/status
- `customer.subscription.deleted`: Set `subscriptionStatus: "cancelled"`, `subscriptionPlan: "free"`

---

### 7.5 `activate-boost`

| Property | Value |
|----------|-------|
| **Trigger** | Called from `/boosts/nouveau` when partner creates a boost_list |
| **Method** | POST |
| **Input** | `{ partnerId: string, creditCost: number }` |
| **Action** | Validates credit balance >= creditCost. Checks no existing active boost for partner. Creates `PushCampaign` row with `type: "boost_list"`, `status: "available"`, `startsAt: now`, `expiresAt: now + 7 days`. Creates `CreditTransaction` with `type: "spend"`. Updates `Partner.creditBalance`. Sets `Partner.boostActive: true`, `Partner.boostExpiresAt`. |
| **Output** | `{ success: boolean, campaignId: string }` |
| **Errors** | `INSUFFICIENT_CREDITS`, `BOOST_ALREADY_ACTIVE` |

---

### 7.6 `submit-push-campaign`

| Property | Value |
|----------|-------|
| **Trigger** | Called from `/boosts/nouveau` when partner submits a push_notification campaign |
| **Method** | POST |
| **Input** | `{ partnerId: string, message: string, targetFilters: TargetFilter[], creditCost: number }` |
| **Action** | Validates credit balance >= creditCost. Creates `PushCampaign` row with `type: "push_notification"`, `status: "draft"`, filters, message. Does NOT debit credits (debited on admin approval). Sends admin notification. |
| **Output** | `{ success: boolean, campaignId: string }` |
| **Errors** | `INSUFFICIENT_CREDITS` |

---

### 7.7 `get-dashboard-stats`

| Property | Value |
|----------|-------|
| **Trigger** | Called from `/dashboard` on page load |
| **Method** | POST |
| **Input** | `{ partnerId: string, period: "30d" }` |
| **Action** | Aggregates: total views (current + previous period), total clicks (current + previous period), daily views/clicks for chart, recent contact clicks (last 10), recent reviews (last 5) |
| **Output** | `{ views: { current, previous }, clicks: { current, previous }, dailyStats: [{ date, views, clicks }], recentClicks: ContactClick[], recentReviews: Review[] }` |

---

### 7.8 `expire-boosts` (Cron)

| Property | Value |
|----------|-------|
| **Trigger** | Cron job, runs daily at 00:00 UTC |
| **Action** | Finds all `PushCampaign` where `type = "boost_list"` AND `status = "available"` AND `expiresAt < now`. Sets `status: "expired"`. Updates `Partner.boostActive: false`. |

---

### 7.9 `respond-to-review`

| Property | Value |
|----------|-------|
| **Trigger** | Called from `/avis` when partner responds to a review |
| **Method** | POST |
| **Input** | `{ reviewId: string, partnerId: string, response: string }` |
| **Action** | Validates review belongs to partner. Validates no existing response. Updates `Review.partnerResponse` and `Review.partnerResponseAt`. |
| **Output** | `{ success: boolean }` |
| **Errors** | `REVIEW_NOT_FOUND`, `ALREADY_RESPONDED`, `NOT_OWNER` |

---

### 7.10 `delete-partner-account`

| Property | Value |
|----------|-------|
| **Trigger** | Called from `/parametres` danger zone |
| **Method** | POST |
| **Input** | `{ partnerId: string, userId: string }` |
| **Action** | Sets `Partner.status: "suspended"`. Hides all partner content (bons plans, events). Deletes Supabase Auth user. Cancels any active Stripe subscriptions. |
| **Output** | `{ success: boolean }` |

---

## 8. Stripe Integration

### 8.1 Frontend Configuration

```typescript
// src/config/stripe.ts

export const stripeConfig = {
  publicKey: import.meta.env.VITE_STRIPE_PUBLIC_KEY,

  creditPacks: [
    {
      id: "small",
      name: "Pack Small",
      credits: 5,
      price: 4000, // cents
      currency: "eur",
      priceDisplay: "40 €",
      pricePerCredit: "8 €",
      badge: null,
    },
    {
      id: "medium",
      name: "Pack Medium",
      credits: 10,
      price: 7000,
      currency: "eur",
      priceDisplay: "70 €",
      pricePerCredit: "7 €",
      badge: "Populaire",
    },
    {
      id: "large",
      name: "Pack Large",
      credits: 20,
      price: 12000,
      currency: "eur",
      priceDisplay: "120 €",
      pricePerCredit: "6 €",
      badge: "Meilleur prix",
    },
  ],

  subscriptionPlans: [
    {
      id: "starter",
      name: "Starter",
      price: 3900, // cents/month
      currency: "eur",
      priceDisplay: "39 €/mois",
      features: [
        "Fiche visible",
        "1-2 categories de services",
        "Statistiques de base",
        "Achat de push a plein tarif",
      ],
      active: false, // Activated Jan 2027
      activationDate: "2027-01-01",
    },
    {
      id: "pro",
      name: "Pro",
      price: 8900,
      currency: "eur",
      priceDisplay: "89 €/mois",
      features: [
        "Fiche enrichie",
        "Categories illimitees",
        "Statistiques avancees",
        "Credits push mensuels inclus",
        "Meilleur positionnement par defaut",
      ],
      active: false,
      activationDate: "2027-01-01",
    },
  ],
};
```

### 8.2 Backend Configuration (Edge Function)

```typescript
// supabase/functions/stripe-config.ts

export const stripeBackendConfig = {
  secretKey: Deno.env.get("STRIPE_SECRET_KEY"),
  webhookSecret: Deno.env.get("STRIPE_WEBHOOK_SECRET"),

  // Stripe Product IDs (created in Stripe Dashboard)
  products: {
    credits: "prod_w2m_credits",
    starter: "prod_w2m_starter",
    pro: "prod_w2m_pro",
  },

  // Stripe Price IDs
  prices: {
    credits_5: "price_w2m_credits_5",
    credits_10: "price_w2m_credits_10",
    credits_20: "price_w2m_credits_20",
    starter_monthly: "price_w2m_starter_monthly",   // Inactive until Jan 2027
    pro_monthly: "price_w2m_pro_monthly",             // Inactive until Jan 2027
  },

  // Checkout session defaults
  checkout: {
    mode: "payment", // one-time for credits
    currency: "eur",
    locale: "fr",
    successUrl: "{origin}/credits?session_id={CHECKOUT_SESSION_ID}&status=success",
    cancelUrl: "{origin}/credits?status=cancelled",
  },

  // Customer Portal (for subscriptions, future)
  portal: {
    returnUrl: "{origin}/parametres",
  },
};
```

### 8.3 Purchase Flow

```
Partner clicks "Acheter" on a credit pack
    |
    v
Frontend calls Edge Function `create-checkout-session`
    |-- partnerId, packId
    |
    v
Edge Function creates Stripe Checkout Session
    |-- line_items: [{ price: prices[packId], quantity: 1 }]
    |-- metadata: { partnerId, packId, creditAmount }
    |-- customer: existing Stripe customer or create new
    |
    v
Frontend redirects to Stripe Checkout (session.url)
    |
    v
Partner completes payment on Stripe
    |
    v
Stripe sends webhook `checkout.session.completed`
    |
    v
Edge Function `stripe-webhook` processes event
    |-- Creates CreditTransaction (type: purchase)
    |-- Updates Partner.creditBalance
    |
    v
Partner returns to /credits?status=success
    |-- Shows success toast
    |-- Balance refreshed
```

### 8.4 Subscription Flow (Jan 2027, config ready)

```
Partner clicks "S'abonner" on Starter or Pro plan
    |
    v
Frontend calls Edge Function `create-subscription-checkout`
    |-- partnerId, planId
    |
    v
Edge Function creates Stripe Checkout Session (mode: "subscription")
    |-- line_items: [{ price: prices[planId_monthly], quantity: 1 }]
    |-- metadata: { partnerId, planId }
    |
    v
[Standard Stripe subscription flow]
    |
    v
Stripe webhook: customer.subscription.created
    |-- Updates Partner.subscriptionPlan
    |-- Updates Partner.subscriptionStatus = "active"
```

---

## 9. Partner Status Flow

### 9.1 Status Lifecycle Diagram

```
                    +------------------+
                    |   REGISTERED     |
                    | (auth account    |
                    |  created)        |
                    +--------+---------+
                             |
                    completes onboarding
                    submits fiche
                             |
                             v
                    +------------------+
              +---->|    PENDING       |<----+
              |     | (en attente de   |     |
              |     |  validation)     |     |
              |     +--------+---------+     |
              |              |               |
              |     +--------+--------+      |
              |     |                 |      |
              |  approved          rejected  |
              |     |                 |      |
              |     v                 v      |
              | +--------+    +----------+  |
              | |APPROVED|    | REJECTED |  |
              | |(fiche  |    |(feedback |--+
              | | en     |    | fourni,    re-submits
              | | ligne) |    | peut       (edits fiche,
              | +---+----+    | corriger)  resets to pending)
              |     |         +----------+
              |     |
              |  admin suspends
              |     |
              |     v
              | +----------+
              | |SUSPENDED |
              | |(fiche    |
              | | masquee) |
              | +----+-----+
              |      |
              |   admin lifts
              |   suspension
              |      |
              +------+
           (returns to APPROVED)
```

### 9.2 Status Definitions

| Status | DB Value | Description |
|--------|----------|-------------|
| **Registered** | (no Partner row yet, or row with incomplete data) | Auth account exists, onboarding not complete |
| **Pending** | `draft` | Fiche submitted, awaiting admin validation |
| **Approved** | `available` | Fiche validated, visible on public app |
| **Rejected** | `deleted` | Fiche rejected by admin with reason. Partner can edit and re-submit. |
| **Suspended** | `suspended` | Account suspended by admin (custom status, policy violation, etc.). Fiche hidden. |

### 9.3 What Each Status Allows

| Feature | Registered | Draft (pending) | Available (approved) | Deleted (rejected) | Suspended |
|---------|-----------|---------|----------|----------|-----------|
| **Login** | Yes | Yes | Yes | Yes | Yes |
| **Complete onboarding** | Yes | — | — | — | — |
| **View dashboard** | Redirect to onboarding | Limited (zeros + banner) | Full | Limited (banner + link to re-edit) | Limited (banner) |
| **Edit profile** | Via onboarding only | Yes | Yes | Yes (re-submit) | Read-only |
| **Preview profile** | No | Yes | Yes | Yes | Yes |
| **See reviews** | No | No | Yes | No | Yes (read-only) |
| **Respond to reviews** | No | No | Yes | No | No |
| **Create bons plans** | No | No | Yes | No | No |
| **Create events** | No | No | Yes | No | No |
| **Buy credits** | No | No | Yes | No | No |
| **Launch boosts** | No | No | Yes | No | No |
| **Fiche visible on public app** | No | No | Yes | No | No |
| **See stats** | No | Zeros | Real data | Zeros | Historical data |
| **Access settings** | Yes | Yes | Yes | Yes | Yes |

### 9.4 Status Transitions

| From | To | Trigger | Side Effects |
|------|----|---------|-------------|
| (none) | registered | Partner creates auth account | Partner row may not exist yet |
| registered | draft | Partner completes onboarding wizard and submits | Admin receives notification "Nouveau partenaire en attente" |
| draft | available | Admin clicks "Approuver" | Partner notified "Votre fiche est en ligne !". Fiche becomes visible on public app. |
| draft | deleted | Admin clicks "Rejeter" (with reason) | Partner notified with rejection reason. Partner can edit and re-submit. |
| deleted | draft | Partner edits fiche and re-submits | Admin receives notification again |
| available | suspended | Admin clicks "Suspendre" (with reason) | Partner notified. Fiche hidden from public app. Active boosts paused. |
| suspended | available | Admin clicks "Reactiver" | Partner notified. Fiche visible again. |

### 9.5 UI Banners by Status

| Status | Banner Color | Banner Message | Action Button |
|--------|-------------|----------------|---------------|
| **Draft** (pending) | Yellow/Warning | "Votre fiche est en cours de validation par notre equipe. Vous serez notifie par email des que la verification sera terminee." | — |
| **Deleted** (rejected) | Red/Destructive | "Votre fiche a ete rejetee. Motif : {rejectionReason}. Veuillez corriger les points mentionnes et re-soumettre." | "Modifier ma fiche" -> `/ma-fiche` |
| **Suspended** | Red/Destructive | "Votre compte est actuellement suspendu. Votre fiche n'est plus visible par les clients. Si vous pensez qu'il s'agit d'une erreur, contactez-nous." | "Contacter le support" (mailto) |

---

## Appendix A: File Structure

```
src/
├── config/
│   ├── stripe.ts                    # Stripe frontend config (packs, plans)
│   ├── navigation.ts                # Sidebar navigation structure
│   └── categories.ts                # Service categories constant (10 items)
├── components/
│   ├── partner-onboarding-wizard.tsx # Multi-step onboarding wizard
│   ├── credit-balance.tsx           # Balance display + CTA
│   ├── credit-pack-selector.tsx     # Pack selection cards
│   ├── boost-type-selector.tsx      # Boost vs push selector
│   ├── campaign-targeting-form.tsx   # Push campaign filters
│   ├── partner-kpi-card.tsx         # Dashboard KPI card
│   ├── review-response-form.tsx     # Inline review response
│   ├── fiche-preview.tsx            # Partner profile preview
│   └── status-banner.tsx            # Status-dependent banner
├── pages/
│   ├── onboarding.tsx               # Onboarding wizard page
│   ├── dashboard.tsx                # Dashboard page
│   ├── ma-fiche/
│   │   ├── index.tsx                # Profile edit page
│   │   └── preview.tsx              # Profile preview page
│   ├── avis.tsx                     # Reviews page
│   ├── bons-plans/
│   │   ├── index.tsx                # Bons plans list
│   │   ├── nouveau.tsx              # Create bon plan
│   │   └── [id].tsx                 # Edit bon plan
│   ├── evenements/
│   │   ├── index.tsx                # Events list
│   │   ├── nouveau.tsx              # Create event
│   │   └── [id].tsx                 # Edit event
│   ├── credits.tsx                  # Credits page
│   ├── boosts/
│   │   ├── index.tsx                # Boosts list
│   │   ├── nouveau.tsx              # Create boost
│   │   └── [id].tsx                 # Boost detail
│   └── parametres.tsx               # Settings page
└── hooks/
    ├── use-partner.ts               # Get current partner data
    ├── use-partner-status.ts        # Status-gated logic
    └── use-credits.ts               # Credit balance + purchase helpers
```

---

## Appendix B: Service Categories Constant

```typescript
// src/config/categories.ts

export const SERVICE_CATEGORIES = [
  { id: "demenagement", label: "Demenagement" },
  { id: "logement", label: "Logement" },
  { id: "internet_telecom", label: "Internet / Telecom" },
  { id: "menage", label: "Menage" },
  { id: "bricolage_plomberie", label: "Bricolage / Plomberie" },
  { id: "cours_traduction", label: "Cours d'espagnol / Traduction" },
  { id: "sante", label: "Sante" },
  { id: "juridique_fiscal", label: "Juridique / Fiscal" },
  { id: "assurance_banque", label: "Assurance / Banque" },
  { id: "autres", label: "Autres" },
] as const;
```

---

## Appendix C: Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `VITE_SUPABASE_URL` | Supabase project URL | `https://xxx.supabase.co` |
| `VITE_SUPABASE_ANON_KEY` | Supabase anonymous key | `eyJ...` |
| `VITE_STRIPE_PUBLIC_KEY` | Stripe publishable key | `pk_test_...` / `pk_live_...` |
| `VITE_APP_URL` | App base URL | `https://partners.w2m.com` |

**Server-side (Edge Functions):**

| Variable | Description |
|----------|-------------|
| `STRIPE_SECRET_KEY` | Stripe secret key |
| `STRIPE_WEBHOOK_SECRET` | Stripe webhook signing secret |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase service role key (for admin operations) |
