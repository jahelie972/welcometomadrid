# Welcome to Madrid — Admin App — Low-Level Design (LLD)

> **App:** admin.w2m.com
> **Preset:** `admin` (sidebar navigation, dashboard-focused)
> **Target:** Web desktop
> **Backend:** Supabase (shared with Public + Partners apps)
> **Hosting:** Vercel
> **HLD Reference:** See `HLD.md` for full platform specification

---

## 1. App Configuration

### General

| Key | Value |
|-----|-------|
| **App name** | W2M Admin |
| **Domain** | admin.w2m.com |
| **Builder** | Vite |
| **Preset** | `admin` |
| **Backend** | Supabase |
| **PWA** | No |
| **i18n** | FR / EN / ES (hardcode French first, translate later) |
| **Default locale** | `fr` |

### Auth Configuration

| Key | Value |
|-----|-------|
| **Provider** | Email + Password |
| **Self-registration** | No |
| **Account creation** | Manual — super admin creates accounts directly in Supabase Auth or via `dndev make-admin --super` |
| **Session** | Supabase session with JWT, auto-refresh |
| **Auth guard** | All routes require authenticated user with `super` role in `app_metadata` (framework handles auth automatically) |

### Role Resolution

The admin app reads the user role from `auth.users.raw_app_meta_data.role`:

| `app_metadata.role` | Resolved Role | Access Level |
|----------------------|---------------|--------------|
| `"super"` | `super` | Full platform management: partners, content, moderation, configuration |
| Any other / missing | Rejected | Framework handles auth automatically, shows "Unauthorized" error |

> **Note:** `admin` role = validated partners (used in partners app). Only `super` has access to the admin app.

```ts
// Role check logic (pseudo-code)
const role = session.user.app_metadata?.role;
if (role !== 'super') {
  // Framework handles redirect after authentication automatically
}
```

---

## 2. Theme Definition

### Base Theme

| Property | Value | Rationale |
|----------|-------|-----------|
| **Base** | SaaS Default (clean, professional) | Consistent with platform aesthetic |
| **Primary color** | `#1E40AF` (blue-800) | Distinguished from Partners app; conveys authority/trust |
| **Secondary color** | `#6366F1` (indigo-500) | Accent for interactive elements |
| **Danger color** | `#DC2626` (red-600) | Reject, suspend, delete actions |
| **Warning color** | `#F59E0B` (amber-500) | Pending states, attention badges |
| **Success color** | `#16A34A` (green-600) | Approve, active states |
| **Neutral** | `#64748B` (slate-500) | Muted text, borders |
| **Background** | `#F8FAFC` (slate-50) | Light canvas |
| **Sidebar background** | `#0F172A` (slate-900) | Dark sidebar for admin apps |
| **Border radius** | `0.5rem` | Clean, modern feel |
| **Font** | Inter | SaaS standard |

### Status Color Mapping

| Status | Color | Usage |
|--------|-------|-------|
| `draft` | `amber-500` | Partner pending validation, campaign pending approval |
| `available` | `green-600` | Partner approved, campaign active, review visible |
| `deleted` | `red-600` | Partner rejected, campaign rejected, review hidden |
| `suspended` | `slate-400` | Partner suspended (custom status) |
| `approved` | `blue-600` | Campaign approved (transitional, custom status) |
| `expired` | `slate-300` | Campaign expired, bon plan expired (custom status) |
| `completed` | `blue-600` | Campaign completed (custom status) |

---

## 3. Pages — Full Routing Table

### 3.0 HomePage (Morphing / Redirect Pattern)

#### `/` — HomePage

| Property | Value |
|----------|-------|
| **Route** | `/` |
| **File** | `src/pages/home.tsx` |
| **PageMeta** | `{ namespace: "home" }` |
| **Pattern** | Morphing HomePage (SaaS App Pattern) |
| **Auth** | **None** — HomePage is never auth-guarded. It is the entry point for unauthenticated users. |
| **Description** | Shows login form when not authenticated. Redirects to `/dashboard` when authenticated. |

**Framework pattern:** HomePage IS the login. Do NOT create a separate LoginPage.

```tsx
import { useAuth } from '@donotdev/auth';
import { useNavigate } from '@donotdev/router';
import { useEffect } from 'react';

export default function HomePage() {
  const { user } = useAuth('user');
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      navigate('/dashboard', { replace: true });
    }
  }, [user, navigate]);

  // Not authenticated → render login form
  return (
    <LoginForm />
  );
}

export const meta: PageMeta = {
  namespace: 'home',
};
```

**Behavior:**
- Unauthenticated: displays the login form (email + password). No self-registration — admin accounts are created manually.
- Authenticated: immediately redirects to `/dashboard` via `useNavigate`.
- There is NO separate `/login` route. HomePage IS the login.

---

### 3.1 Dashboard

#### `/dashboard` — DashboardPage

| Property | Value |
|----------|-------|
| **Route** | `/dashboard` |
| **File** | `src/pages/dashboard.tsx` |
| **PageMeta** | `{ namespace: "dashboard", icon: "LayoutDashboard", auth: "admin", hideFromMenu: false }` |
| **Pattern** | Dashboard |
| **Components** | `KPIPlatformCard` (x6), `DashboardChart`, `PendingBadge` summary |
| **Description** | Platform overview with key metrics and trend charts. |

**KPI Cards displayed:**

| KPI | Source | Calculation |
|-----|--------|-------------|
| Utilisateurs inscrits | `users` table | `COUNT(*)` |
| Partenaires actifs | `partners` table | `COUNT(*) WHERE status = 'available'` |
| Clics contact aujourd'hui | `contact_clicks` table | `COUNT(*) WHERE timestamp >= today` |
| Clics contact cette semaine | `contact_clicks` table | `COUNT(*) WHERE timestamp >= start_of_week` |
| Clics contact ce mois | `contact_clicks` table | `COUNT(*) WHERE timestamp >= start_of_month` |
| Revenus push (crédits vendus) | `credit_transactions` table | `SUM(amount) WHERE type = 'purchase'` over period |
| Avis en attente de modération | `reviews` table | `COUNT(*) WHERE reported_by IS NOT NULL AND status = 'available'` |

**Charts:**
- Line chart: contact clicks per day over last 30 days
- Bar chart: new user registrations per week over last 12 weeks

**Quick links:**
- Pending partner validations count (link to `/partenaires/validation`)
- Pending campaign approvals count (link to `/campagnes/validation`)
- Reported reviews count (link to `/avis/moderation`)

---

### 3.2 Partner Pages

#### `/partenaires` — PartnersListPage

| Property | Value |
|----------|-------|
| **Route** | `/partenaires` |
| **File** | `src/pages/partenaires/index.tsx` |
| **PageMeta** | `{ namespace: "partners", icon: "Building2", auth: "admin", hideFromMenu: false }` |
| **Pattern** | List |
| **Components** | `EntityList` / `DataTable`, `PartnerStatusBadge`, search bar, status filter |
| **Description** | Full list of all partners across all statuses. Filterable by `status` (draft, available, deleted, suspended). Searchable by `companyName`, `email`, `nif`. |

**Table columns:**

| Column | Field | Sortable |
|--------|-------|----------|
| Nom | `companyName` | Yes |
| Email | `email` | No |
| Catégories | `categories` (badges) | No |
| Statut | `status` (PartnerStatusBadge) | Yes |
| Note | `averageRating` (stars) | Yes |
| Crédits | `creditBalance` | Yes |
| Inscrit le | `created_at` | Yes |

**Actions per row:** View detail (link to `/partenaires/:id`)

---

#### `/partenaires/validation` — PartnerValidationPage

| Property | Value |
|----------|-------|
| **Route** | `/partenaires/validation` |
| **File** | `src/pages/partenaires/validation.tsx` |
| **PageMeta** | `{ namespace: "partners-validation", icon: "UserCheck", auth: "admin", hideFromMenu: false }` |
| **Pattern** | List (filtered) |
| **Components** | `EntityList` / `DataTable`, `PartnerStatusBadge`, `ValidationActionBar` |
| **Description** | Filtered list showing only partners with `status = 'draft'`. Each row has quick approve/reject actions. Badge count in sidebar navigation. |

**Table columns:**

| Column | Field |
|--------|-------|
| Nom | `companyName` |
| Email | `email` |
| NIF | `nif` |
| Catégories | `categories` |
| Soumis le | `created_at` |
| Actions | Approve / Reject buttons |

**Actions:**
- "Approuver" button: sets `status = 'available'`, triggers notification to partner
- "Rejeter" button: opens reason modal (required), sets `status = 'deleted'` + `rejectionReason`, triggers notification

---

#### `/partenaires/:id` — PartnerDetailPage

| Property | Value |
|----------|-------|
| **Route** | `/partenaires/:id` |
| **File** | `src/pages/partenaires/[id].tsx` |
| **PageMeta** | `{ namespace: "partner-detail", icon: "Building2", auth: "admin", hideFromMenu: true }` |
| **Pattern** | Detail |
| **Components** | `PartnerStatusBadge`, `ValidationActionBar`, detail sections, `EntityList` (reviews sub-list) |
| **Description** | Full partner profile with all fields. Admin action bar depends on current status. |

**Sections displayed:**
1. **Header**: Company name, logo, status badge, registration date
2. **Informations entreprise**: NIF, email, phone, WhatsApp, website, languages, schedule
3. **Description & Services**: Rich text description, services array with prices
4. **Zones & Catégories**: Selected neighborhoods, service categories
5. **Photos**: Gallery of uploaded photos
6. **Statistiques**: Total views, total clicks, average rating, review count, credit balance
7. **Avis récents**: Last 5 reviews for this partner (link to full list)
8. **Historique crédits**: Last 10 credit transactions
9. **Campagnes**: Active/recent campaigns for this partner

**Admin actions (contextual by status):**

| Current Status | Available Actions |
|----------------|-------------------|
| `draft` | Approve, Reject (with reason) |
| `available` | Suspend (with reason) |
| `deleted` | (partner must re-submit; admin can view rejection reason) |
| `suspended` | Reactivate |

---

### 3.3 User Pages

#### `/utilisateurs` — UsersListPage

| Property | Value |
|----------|-------|
| **Route** | `/utilisateurs` |
| **File** | `src/pages/utilisateurs/index.tsx` |
| **PageMeta** | `{ namespace: "users", icon: "Users", auth: "admin", hideFromMenu: false }` |
| **Pattern** | List |
| **Components** | `EntityList` / `DataTable`, search bar |
| **Description** | List of all registered public app users (clients). Searchable by `displayName`, `email`. |

**Table columns:**

| Column | Field | Sortable |
|--------|-------|----------|
| Nom | `displayName` | Yes |
| Email | `email` | No |
| Situation | `situation` | Yes |
| Statut | `status` (salarié, freelance, etc.) | Yes |
| Onboarding | `onboardingCompleted` (check/cross) | Yes |
| Inscrit le | `created_at` | Yes |

**Actions per row:** View detail (link to `/utilisateurs/:id`)

---

#### `/utilisateurs/:id` — UserDetailPage

| Property | Value |
|----------|-------|
| **Route** | `/utilisateurs/:id` |
| **File** | `src/pages/utilisateurs/[id].tsx` |
| **PageMeta** | `{ namespace: "user-detail", icon: "User", auth: "admin", hideFromMenu: true }` |
| **Pattern** | Detail |
| **Components** | Detail sections, `EntityList` (checklists sub-list) |
| **Description** | Full user profile detail with their checklists and activity summary. Read-only for admin (no edit). |

**Sections displayed:**
1. **Profil**: Display name, email, avatar, situation, arrival date, budget, work area, children, pets, status
2. **Onboarding**: Completed yes/no, date
3. **Checklists**: List of user's checklists with progress bars
4. **Avis postés**: Reviews this user has written
5. **Événements**: Events this user has RSVP'd to
6. **Favoris**: Count of saved favorites

---

### 3.4 Review Pages

#### `/avis` — ReviewsListPage

| Property | Value |
|----------|-------|
| **Route** | `/avis` |
| **File** | `src/pages/avis/index.tsx` |
| **PageMeta** | `{ namespace: "reviews", icon: "MessageSquare", auth: "admin", hideFromMenu: false }` |
| **Pattern** | List |
| **Components** | `EntityList` / `DataTable`, status filter, rating filter |
| **Description** | Complete list of all reviews on the platform. Filterable by status (available, deleted), by rating (1-5), by reported (has reports / no reports). |

**Table columns:**

| Column | Field | Sortable |
|--------|-------|----------|
| Auteur | `authorName` | Yes |
| Partenaire | `partnerId` (resolved to `companyName`) | Yes |
| Note | `rating` (stars) | Yes |
| Commentaire | `comment` (truncated) | No |
| Statut | `status` (available/deleted badge) | Yes |
| Signalements | `reportedBy` (count) | Yes |
| Date | `created_at` | Yes |

**Actions per row:** View in moderation, Hide/Show toggle

---

#### `/avis/moderation` — ReviewModerationPage

| Property | Value |
|----------|-------|
| **Route** | `/avis/moderation` |
| **File** | `src/pages/avis/moderation.tsx` |
| **PageMeta** | `{ namespace: "reviews-moderation", icon: "ShieldAlert", auth: "admin", hideFromMenu: false }` |
| **Pattern** | List (card-based) |
| **Components** | `ReviewModerationCard` list, filters |
| **Description** | Card-based view of reviews needing attention: reported reviews (`reportedBy` is non-empty AND `status = 'available'`). Badge count in sidebar. Each card shows full review content with Keep/Hide actions. |

**ReviewModerationCard content:**
- Partner name + link
- Author name
- Rating (stars)
- Full comment text
- Report count + report reasons (if captured)
- Date posted
- Partner response (if any)
- **Actions:** "Garder" (keep available) / "Masquer" (set status to `deleted`)

**On "Masquer":**
- `review.status` set to `deleted`
- Triggers recalculation of `partner.averageRating` and `partner.reviewCount`
- Review removed from moderation queue

**On "Garder":**
- Clears the `reportedBy` array (review is validated as appropriate)
- Review removed from moderation queue

---

### 3.5 Campaign Pages

#### `/campagnes` — CampaignsListPage

| Property | Value |
|----------|-------|
| **Route** | `/campagnes` |
| **File** | `src/pages/campagnes/index.tsx` |
| **PageMeta** | `{ namespace: "campaigns", icon: "Megaphone", auth: "admin", hideFromMenu: false }` |
| **Pattern** | List |
| **Components** | `EntityList` / `DataTable`, status filter, type filter |
| **Description** | All push campaigns and boosts on the platform. Filterable by `status` and `type` (boost_list, push_notification). |

**Table columns:**

| Column | Field | Sortable |
|--------|-------|----------|
| Partenaire | `partnerId` (resolved to `companyName`) | Yes |
| Type | `type` (badge: boost / push) | Yes |
| Message | `message` (truncated) | No |
| Crédits | `creditCost` | Yes |
| Statut | `status` (color-coded badge) | Yes |
| Impressions | `impressions` | Yes |
| Clics | `clicks` | Yes |
| Date | `created_at` | Yes |

**Actions per row:** View detail (link to `/campagnes/:id`)

---

#### `/campagnes/validation` — CampaignValidationPage

| Property | Value |
|----------|-------|
| **Route** | `/campagnes/validation` |
| **File** | `src/pages/campagnes/validation.tsx` |
| **PageMeta** | `{ namespace: "campaigns-validation", icon: "CheckCircle", auth: "admin", hideFromMenu: false }` |
| **Pattern** | List (card-based) |
| **Components** | `CampaignApprovalCard` list |
| **Description** | Pending push campaigns awaiting admin approval. Only shows campaigns with `type = 'push_notification'` AND `status = 'draft'`. Badge count in sidebar. |

**CampaignApprovalCard content:**
- Partner name + link
- Campaign message (full text)
- Target filters: zone, category, profile type (visual preview)
- Estimated audience size (computed from filters)
- Credit cost
- Submission date
- **Actions:** "Approuver" / "Rejeter" (with reason modal)

---

#### `/campagnes/:id` — CampaignDetailPage

| Property | Value |
|----------|-------|
| **Route** | `/campagnes/:id` |
| **File** | `src/pages/campagnes/[id].tsx` |
| **PageMeta** | `{ namespace: "campaign-detail", icon: "Megaphone", auth: "admin", hideFromMenu: true }` |
| **Pattern** | Detail |
| **Components** | `CampaignApprovalCard`, `ValidationActionBar`, stats section |
| **Description** | Full campaign detail with stats (impressions, clicks) and admin action bar for pending campaigns. |

**Sections displayed:**
1. **Header**: Partner name, campaign type badge, status badge, dates
2. **Contenu**: Full message, target filters visualization
3. **Statistiques** (if active/completed): Impressions, clicks, click rate, timeline
4. **Actions** (if pending): Approve / Reject with reason

---

### 3.6 Neighborhood Pages

#### `/quartiers` — NeighborhoodsListPage

| Property | Value |
|----------|-------|
| **Route** | `/quartiers` |
| **File** | `src/pages/quartiers/index.tsx` |
| **PageMeta** | `{ namespace: "neighborhoods", icon: "MapPin", auth: "admin", hideFromMenu: false }` |
| **Pattern** | List (CRUD) |
| **Components** | `EntityList` / `DataTable`, "Nouveau quartier" button |
| **Description** | CRUD table of all neighborhoods. Sortable, with zone filter. Link to create and edit. |

**Table columns:**

| Column | Field | Sortable |
|--------|-------|----------|
| Nom | `name` | Yes |
| Zone | `zone` (madrid_center / suburb badge) | Yes |
| Loyer | `rentMin` - `rentMax` | Yes |
| Scores | scoreFamily / scoreTransport / scoreNightlife / scoreGreen (mini icons) | No |
| Statut | `status` (draft / available) | Yes |
| Ordre | `sortOrder` | Yes |

**Actions per row:** Edit (link to `/quartiers/:id`), Delete (super only, with confirmation)
**Page actions:** "+ Nouveau quartier" button (link to `/quartiers/nouveau`)

---

#### `/quartiers/nouveau` — CreateNeighborhoodPage

| Property | Value |
|----------|-------|
| **Route** | `/quartiers/nouveau` |
| **File** | `src/pages/quartiers/nouveau.tsx` |
| **PageMeta** | `{ namespace: "neighborhood-create", icon: "MapPin", auth: "admin", hideFromMenu: true }` |
| **Pattern** | Form (create) |
| **Components** | `EntityFormRenderer` |
| **Description** | Create form for a new neighborhood. All Neighborhood entity fields. Save as draft or publish directly. |

**Form fields:** name, zone (select), description (richtext), vibe, rentMin, rentMax, scoreFamily (1-5 slider), scoreTransport, scoreNightlife, scoreGreen, amenities (tags input), images (file upload, max 5), sortOrder, status (draft/available)

---

#### `/quartiers/:id` — EditNeighborhoodPage

| Property | Value |
|----------|-------|
| **Route** | `/quartiers/:id` |
| **File** | `src/pages/quartiers/[id].tsx` |
| **PageMeta** | `{ namespace: "neighborhood-edit", icon: "MapPin", auth: "admin", hideFromMenu: true }` |
| **Pattern** | Form (edit) |
| **Components** | `EntityFormRenderer` |
| **Description** | Edit form for an existing neighborhood. Same fields as create. Prefilled with current values. |

---

### 3.7 Checklist Pages

#### `/checklists` — ChecklistsListPage

| Property | Value |
|----------|-------|
| **Route** | `/checklists` |
| **File** | `src/pages/checklists/index.tsx` |
| **PageMeta** | `{ namespace: "checklists", icon: "ClipboardList", auth: "admin", hideFromMenu: false }` |
| **Pattern** | List (CRUD) |
| **Components** | `EntityList` / `DataTable`, category filter, "Nouveau template" button |
| **Description** | CRUD table of checklist templates. Filterable by category, target profiles. |

**Table columns:**

| Column | Field | Sortable |
|--------|-------|----------|
| Titre | `title` | Yes |
| Catégorie | `category` (badge) | Yes |
| Profils cibles | `targetProfiles` (badges) | No |
| Étapes | `steps` (count) | No |
| Statut | `status` (draft / available) | Yes |
| Ordre | `sortOrder` | Yes |

**Actions per row:** Edit (link to `/checklists/:id`), Delete (super only)
**Page actions:** "+ Nouveau template" button

---

#### `/checklists/nouveau` — CreateChecklistPage

| Property | Value |
|----------|-------|
| **Route** | `/checklists/nouveau` |
| **File** | `src/pages/checklists/nouveau.tsx` |
| **PageMeta** | `{ namespace: "checklist-create", icon: "ClipboardList", auth: "admin", hideFromMenu: true }` |
| **Pattern** | Form (create) |
| **Components** | `EntityFormRenderer`, steps array editor (custom) |
| **Description** | Create form for a checklist template. Includes a dynamic steps array editor where admin can add/remove/reorder steps. |

**Form fields:** title, description, targetProfiles (multiselect), category (select), steps (array: [{order, title, description, links}]), sortOrder, status (draft/available)

**Steps editor:** Each step has: order (drag-to-reorder), title (required), description (optional), links (array of URLs, optional). Add step button, remove step button, drag handles for reordering.

---

#### `/checklists/:id` — EditChecklistPage

| Property | Value |
|----------|-------|
| **Route** | `/checklists/:id` |
| **File** | `src/pages/checklists/[id].tsx` |
| **PageMeta** | `{ namespace: "checklist-edit", icon: "ClipboardList", auth: "admin", hideFromMenu: true }` |
| **Pattern** | Form (edit) |
| **Components** | `EntityFormRenderer`, steps array editor |
| **Description** | Edit form for a checklist template. Same as create, prefilled. |

---

### 3.8 Bons Plans Pages

#### `/bons-plans` — BonsPlansListPage

| Property | Value |
|----------|-------|
| **Route** | `/bons-plans` |
| **File** | `src/pages/bons-plans/index.tsx` |
| **PageMeta** | `{ namespace: "bons-plans", icon: "Tag", auth: "admin", hideFromMenu: false }` |
| **Pattern** | List |
| **Components** | `EntityList` / `DataTable`, status filter, category filter, source filter (partner / admin) |
| **Description** | All bons plans across the platform, both partner-created and admin editorial. Filterable by status, category, and source. |

**Table columns:**

| Column | Field | Sortable |
|--------|-------|----------|
| Titre | `title` | Yes |
| Source | `partnerId` (partner name or "Admin") | Yes |
| Catégorie | `category` (badge) | Yes |
| Validité | `validFrom` - `validUntil` | Yes |
| Sponsorisé | `isSponsored` (check/cross) | Yes |
| Statut | `status` (available/expired/deleted badge) | Yes |

**Actions per row:** Edit (link to edit page), Hide/Show toggle, Delete (super only)
**Page actions:** "+ Nouveau bon plan" button (admin editorial)

---

#### `/bons-plans/nouveau` — CreateBonPlanPage

| Property | Value |
|----------|-------|
| **Route** | `/bons-plans/nouveau` |
| **File** | `src/pages/bons-plans/nouveau.tsx` |
| **PageMeta** | `{ namespace: "bon-plan-create", icon: "Tag", auth: "admin", hideFromMenu: true }` |
| **Pattern** | Form (create) |
| **Components** | `EntityFormRenderer` |
| **Description** | Create form for an admin editorial bon plan. `partnerId` is left null (admin-created). |

**Form fields:** title (max 100 chars), description (richtext), image (file upload), category (select from 10 service categories), validFrom (date), validUntil (date, must be >= validFrom), conditions (text), status (available/deleted)

---

### 3.9 Event Pages

#### `/evenements` — EventsListPage

| Property | Value |
|----------|-------|
| **Route** | `/evenements` |
| **File** | `src/pages/evenements/index.tsx` |
| **PageMeta** | `{ namespace: "events", icon: "Calendar", auth: "admin", hideFromMenu: false }` |
| **Pattern** | List |
| **Components** | `EntityList` / `DataTable`, status filter, type filter, source filter |
| **Description** | All events on the platform (partner + admin). Filterable by status, event type, and source. |

**Table columns:**

| Column | Field | Sortable |
|--------|-------|----------|
| Titre | `title` | Yes |
| Source | `partnerId` (partner name or "Admin") | Yes |
| Type | `eventType` (badge) | Yes |
| Date | `eventDate` | Yes |
| Lieu | `location` | No |
| RSVP | `rsvpCount` / `maxCapacity` | Yes |
| Statut | `status` (available/past/cancelled/deleted badge) | Yes |

**Actions per row:** Edit, Hide/Cancel, Delete (super only)
**Page actions:** "+ Nouvel événement" button (admin community event)

---

#### `/evenements/nouveau` — CreateEventPage

| Property | Value |
|----------|-------|
| **Route** | `/evenements/nouveau` |
| **File** | `src/pages/evenements/nouveau.tsx` |
| **PageMeta** | `{ namespace: "event-create", icon: "Calendar", auth: "admin", hideFromMenu: true }` |
| **Pattern** | Form (create) |
| **Components** | `EntityFormRenderer` |
| **Description** | Create form for an admin community event. `partnerId` is left null. |

**Form fields:** title (max 100 chars), description (richtext), image (file upload), eventDate (datetime-local, future only), location (text address), eventType (select), maxCapacity (number, optional), status (available/deleted)

---

### 3.10 Settings

#### `/parametres` — SettingsPage

| Property | Value |
|----------|-------|
| **Route** | `/parametres` |
| **File** | `src/pages/parametres/index.tsx` |
| **PageMeta** | `{ namespace: "settings", icon: "Settings", auth: "super", hideFromMenu: false }` |
| **Pattern** | Form / Settings |
| **Components** | Settings sections |
| **Description** | Platform settings and super admin management. |

**Sections:**
1. **Mon compte**: Current super admin's email, password change
2. **Gestion des super admins**: List of super admin accounts, ability to promote/demote (only via SQL or `dndev make-admin --super`)
3. **Configuration plateforme**: Service categories list (read-only for MVP, editable V2), notification settings

---

## 4. Navigation Structure

### Sidebar Layout

```
[W2M Admin Logo]

Section 1: PRINCIPAL
  - Dashboard                    /dashboard              LayoutDashboard

Section 2: VALIDATION
  - Partenaires en attente       /partenaires/validation  UserCheck        [badge: pending count]
  - Campagnes en attente         /campagnes/validation    CheckCircle      [badge: pending count]
  - Modération avis              /avis/moderation         ShieldAlert      [badge: reported count]

Section 3: UTILISATEURS
  - Utilisateurs                 /utilisateurs            Users
  - Partenaires                  /partenaires             Building2

Section 4: CONTENU
  - Quartiers                    /quartiers               MapPin
  - Checklists                   /checklists              ClipboardList
  - Bons Plans                   /bons-plans              Tag
  - Événements                   /evenements              Calendar

Section 5: CAMPAGNES
  - Toutes les campagnes         /campagnes               Megaphone

Section 6: CONFIGURATION
  - Paramètres                   /parametres              Settings

[User avatar + name]
[Déconnexion]
```

### Badge Counts

Badges on sidebar items are fetched on app load and refreshed every 60 seconds (polling):

| Sidebar Item | Badge Query |
|--------------|-------------|
| Partenaires en attente | `SELECT COUNT(*) FROM partners WHERE status = 'draft'` |
| Campagnes en attente | `SELECT COUNT(*) FROM push_campaigns WHERE type = 'push_notification' AND status = 'draft'` |
| Modération avis | `SELECT COUNT(*) FROM reviews WHERE array_length(reported_by, 1) > 0 AND status = 'available'` |

Badges display as a colored dot with number. If count is 0, badge is hidden.

---

## 5. Entities Used

The admin app interacts with the following entities. Access mode indicates what operations the admin app performs.

### Full CRUD (Create + Read + Update + Delete)

| Entity | Table Name | Operations | Notes |
|--------|-----------|------------|-------|
| **Neighborhood** | `neighborhoods` | Create, Read (all), Update, Delete (super) | Admin manages all neighborhood content |
| **ChecklistTemplate** | `checklist_templates` | Create, Read (all), Update, Delete (super) | Admin manages all checklist templates |
| **BonPlan** | `bons_plans` | Create (admin editorial), Read (all), Update, Delete (super) | Admin creates editorial bons plans + manages all |
| **Event** | `events` | Create (admin community), Read (all), Update, Delete (super) | Admin creates community events + manages all |

### Read + Update (no Create, no Delete)

| Entity | Table Name | Operations | Notes |
|--------|-----------|------------|-------|
| **Partner** | `partners` | Read (all statuses), Update (status, rejectionReason, suspend/reactivate) | Admin validates, suspends, reactivates partners |
| **Review** | `reviews` | Read (all), Update (status: available/deleted, clear reportedBy) | Admin moderates reviews |
| **PushCampaign** | `push_campaigns` | Read (all), Update (status: approve/reject, rejectionReason) | Admin approves/rejects campaigns |

### Read Only

| Entity | Table Name | Operations | Notes |
|--------|-----------|------------|-------|
| **User** | `users` | Read (all) | Admin views user profiles, no edit |
| **UserChecklist** | `user_checklists` | Read (all) | Admin views user checklists in user detail |
| **ContactClick** | `contact_clicks` | Read (aggregated) | Dashboard KPIs, partner stats |
| **CreditTransaction** | `credit_transactions` | Read (all) | View in partner detail, dashboard revenue KPI |
| **RSVP** | `rsvps` | Read (aggregated) | Event detail RSVP counts |
| **UserFavorite** | `user_favorites` | Read (aggregated) | User detail favorites count |

### Entity Field Reference (Admin-Relevant Fields)

For full entity field definitions, refer to `HLD.md` Section 6. The admin app specifically uses:

**Partner — Admin writable fields:**
- `status`: draft → available / deleted / suspended
- `rejectionReason`: text (required on reject)

**Review — Admin writable fields:**
- `status`: available → deleted
- `reportedBy`: cleared on "keep" action

**PushCampaign — Admin writable fields:**
- `status`: draft → approved / deleted
- `rejectionReason`: text (required on reject)

---

## 6. Custom Components Needed

### 6.1 ValidationActionBar

**Purpose:** Reusable action bar for approve/reject workflows.
**Used on:** PartnerValidationPage, PartnerDetailPage, CampaignValidationPage, CampaignDetailPage

```tsx
interface ValidationActionBarProps {
  onApprove: () => void;
  onReject: (reason: string) => void;
  isLoading: boolean;
  requiresReason: boolean; // always true for reject
  approveLabel?: string;   // default: "Approuver"
  rejectLabel?: string;    // default: "Rejeter"
}
```

**Behavior:**
- "Approuver" button (green): immediate action on click (with confirmation dialog)
- "Rejeter" button (red): opens a modal with a required textarea for rejection reason, then confirm
- Loading state disables both buttons

---

### 6.2 PendingBadge

**Purpose:** Count badge for sidebar navigation items showing pending items.
**Used on:** Sidebar navigation items (Validation section)

```tsx
interface PendingBadgeProps {
  count: number;
  variant?: 'warning' | 'danger'; // warning = amber, danger = red
}
```

**Behavior:**
- Displays a small circular badge with count number
- Hidden when count is 0
- Amber for pending items, red for reported/urgent items

---

### 6.3 KPIPlatformCard

**Purpose:** Metric card for the dashboard showing a KPI value with optional trend.
**Used on:** DashboardPage

```tsx
interface KPIPlatformCardProps {
  title: string;          // e.g., "Utilisateurs inscrits"
  value: number | string; // e.g., 1234
  icon: string;           // Lucide icon name
  trend?: {
    value: number;        // percentage change
    direction: 'up' | 'down' | 'neutral';
    period: string;       // e.g., "vs semaine dernière"
  };
  linkTo?: string;        // optional navigation link
}
```

---

### 6.4 ReviewModerationCard

**Purpose:** Card displaying a review for moderation with keep/hide actions.
**Used on:** ReviewModerationPage

```tsx
interface ReviewModerationCardProps {
  review: Review;
  partnerName: string;
  onKeep: (reviewId: string) => void;
  onHide: (reviewId: string) => void;
  isLoading: boolean;
}
```

**Content layout:**
- Top: Partner name (link), date, report count (red badge)
- Middle: Author name, star rating, full comment text
- Bottom (if exists): Partner response in a quoted block
- Actions: "Garder" (outline green button), "Masquer" (solid red button)

---

### 6.5 CampaignApprovalCard

**Purpose:** Card displaying a push campaign for approval with targeting preview.
**Used on:** CampaignValidationPage, CampaignDetailPage (if pending)

```tsx
interface CampaignApprovalCardProps {
  campaign: PushCampaign;
  partnerName: string;
  estimatedAudience: number;
  onApprove: (campaignId: string) => void;
  onReject: (campaignId: string, reason: string) => void;
  isLoading: boolean;
}
```

**Content layout:**
- Top: Partner name (link), campaign type badge, credit cost, submission date
- Middle: Campaign message (full text in a preview box styled like a push notification)
- Targeting section: Visual tags for each filter (zone, category, profile type)
- Estimated audience count
- Actions: ValidationActionBar embedded

---

### 6.6 PartnerStatusBadge

**Purpose:** Color-coded badge showing partner validation status.
**Used on:** PartnersListPage, PartnerValidationPage, PartnerDetailPage

```tsx
interface PartnerStatusBadgeProps {
  status: 'draft' | 'available' | 'deleted' | 'suspended';
}
```

**Color mapping:**
| Status | Color | Label |
|--------|-------|-------|
| `draft` | amber/yellow | "En attente" |
| `available` | green | "Approuvé" |
| `deleted` | red | "Rejeté" |
| `suspended` | gray | "Suspendu" |

---

### 6.7 DashboardChart

**Purpose:** Simple chart component for dashboard trends (line chart, bar chart).
**Used on:** DashboardPage

```tsx
interface DashboardChartProps {
  type: 'line' | 'bar';
  title: string;
  data: { label: string; value: number }[];
  color?: string;
  height?: number;
}
```

**Implementation:** Use a lightweight chart library (e.g., `recharts` or `chart.js` via `react-chartjs-2`). Keep it simple — no complex interactivity needed for MVP.

---

### 6.8 StatusBadge (Generic)

**Purpose:** Generic color-coded badge for any entity status.
**Used on:** Multiple list pages

```tsx
interface StatusBadgeProps {
  status: string;
  colorMap: Record<string, { color: string; label: string }>;
}
```

---

### 6.9 ReasonModal

**Purpose:** Modal dialog with required textarea for rejection/suspension reasons.
**Used on:** Triggered by ValidationActionBar reject action

```tsx
interface ReasonModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (reason: string) => void;
  title: string;       // e.g., "Motif du rejet"
  placeholder: string; // e.g., "Expliquez la raison du rejet..."
  confirmLabel: string; // e.g., "Confirmer le rejet"
  isLoading: boolean;
}
```

**Behavior:**
- Textarea is required (minimum 10 characters)
- Confirm button is disabled while textarea is empty or too short
- Escape or click outside to cancel

---

## 7. Edge Functions Called

The admin app calls the following Supabase Edge Functions:

### 7.1 `admin-validate-partner`

**Trigger:** Admin clicks Approve or Reject on a partner.
**Method:** POST
**Auth:** Requires `super` role in JWT.

```ts
// Request
{
  partnerId: string;
  action: 'approve' | 'reject';
  reason?: string; // required if action = 'reject'
}

// Response
{
  success: boolean;
  partner: Partner; // updated partner object
}
```

**Side effects:**
- Updates `partners.status`
- If reject: sets `partners.rejection_reason`
- Sends notification to partner (email + in-app)
- Logs action in audit trail

---

### 7.2 `admin-suspend-partner`

**Trigger:** Admin clicks Suspend or Reactivate on an approved/suspended partner.
**Method:** POST
**Auth:** Requires `super` role in JWT.

```ts
// Request
{
  partnerId: string;
  action: 'suspend' | 'reactivate';
  reason?: string; // required if action = 'suspend'
}

// Response
{
  success: boolean;
  partner: Partner;
}
```

**Side effects:**
- Updates `partners.status` to `suspended` or `available`
- If suspend: partner fiche hidden from public app
- If reactivate: partner fiche visible again
- Sends notification to partner

---

### 7.3 `admin-moderate-review`

**Trigger:** Admin clicks Keep or Hide on a reported review.
**Method:** POST
**Auth:** Requires `super` role in JWT.

```ts
// Request
{
  reviewId: string;
  action: 'keep' | 'hide';
}

// Response
{
  success: boolean;
  review: Review;
}
```

**Side effects:**
- If hide: sets `reviews.status = 'deleted'`, triggers recalculation of `partner.averageRating` and `partner.reviewCount`
- If keep: clears `reviews.reported_by` array (validates the review)

---

### 7.4 `admin-approve-campaign`

**Trigger:** Admin clicks Approve or Reject on a pending push campaign.
**Method:** POST
**Auth:** Requires `super` role in JWT.

```ts
// Request
{
  campaignId: string;
  action: 'approve' | 'reject';
  reason?: string; // required if action = 'reject'
}

// Response
{
  success: boolean;
  campaign: PushCampaign;
}
```

**Side effects:**
- If approve:
  - Sets `push_campaigns.status = 'approved'` then `'available'`
  - Debits credits from partner's `creditBalance`
  - Creates `CreditTransaction` with type = `'spend'`
  - Dispatches push notification to targeted users
  - Sends confirmation notification to partner
- If reject:
  - Sets `push_campaigns.status = 'deleted'`
  - Sets `push_campaigns.rejection_reason`
  - Credits are NOT debited (they were never charged at submission)
  - Sends rejection notification to partner with reason

---

### 7.5 `admin-get-dashboard-stats`

**Trigger:** DashboardPage load.
**Method:** GET
**Auth:** Requires `super` role in JWT.

```ts
// Response
{
  totalUsers: number;
  activePartners: number;
  clicksToday: number;
  clicksThisWeek: number;
  clicksThisMonth: number;
  pushRevenue: number; // total credit purchases value
  pendingPartners: number;
  pendingCampaigns: number;
  reportedReviews: number;
  clicksTimeline: { date: string; count: number }[]; // last 30 days
  usersTimeline: { week: string; count: number }[];   // last 12 weeks
}
```

**Notes:** This function performs aggregated queries that would be expensive as individual client queries. Consolidating into a single edge function improves performance and security.

---

### 7.6 `admin-get-pending-counts`

**Trigger:** App load + polling every 60 seconds (for sidebar badges).
**Method:** GET
**Auth:** Requires `super` role in JWT.

```ts
// Response
{
  pendingPartners: number;
  pendingCampaigns: number;
  reportedReviews: number;
}
```

---

### 7.7 `admin-validate-partner` (super only)

**Trigger:** Super admin validates a partner application in admin app.
**Method:** POST
**Auth:** Requires `super` role in JWT.

```ts
// Request
{
  action: 'approve' | 'reject';
  partnerId: string;
  rejectionReason?: string; // if reject
}

// Response
{
  success: boolean;
  message: string;
}
```

**Side effects:**
- If approve: Promotes the partner's auth user to `admin` role (`app_metadata.role = 'admin'`), sets Partner status to `available`
- If reject: Sets Partner status to `deleted`, sets `rejectionReason`. User stays `user` role and can resubmit.

---

## 8. Admin Roles & Permissions

### Role Model (Platform-Wide)

| Role | DB Value | Who | App Access |
|------|----------|-----|------------|
| Guest | `guest` | Non connecté | Public (browse) |
| End-user | `user` | Connecté (Google/Apple) | Public (checklists, avis, RSVP, favoris) + Partners (inscription, fiche draft) |
| Validated Partner | `admin` | Partenaire validé (promu par super) | Partners (gérer fiche, stats, bons plans, événements, crédits, boosts) |
| Platform Owner | `super` | Super Admin | Admin (tout gérer, modérer, approuver, configurer) |

> **Admin app = `super` only.** The `admin` role is for validated partners in the partners app.

### Permission Matrix (Admin App — Super Only)

| Action | `super` |
|--------|---------|
| View dashboard | Yes |
| Approve/reject/suspend partners | Yes |
| Delete partner | Yes |
| Promote user to `admin` (validate partner) | Yes |
| View all users | Yes |
| Moderate reviews (keep/hide/delete) | Yes |
| Approve/reject campaigns | Yes |
| Delete campaign | Yes |
| Create/edit/delete neighborhoods | Yes |
| Create/edit/delete checklist templates | Yes |
| Create/edit/delete bons plans (editorial) | Yes |
| Create/edit/delete events (community) | Yes |
| Platform configuration | Yes |

### How Roles Are Set

1. **Initial super admin:** Created manually by running:
   ```bash
   dndev make-admin --email admin@w2m.com --super
   ```
   This creates a Supabase auth user and sets `raw_app_meta_data = { "role": "super" }`.

2. **Partner validation (user → admin):** Super validates a partner application in admin app, which promotes the user to `admin` role:
   ```sql
   UPDATE auth.users
   SET raw_app_meta_data = raw_app_meta_data || '{"role": "admin"}'::jsonb
   WHERE id = '<partner-user-id>';
   ```

3. **Additional super admins:** Only via direct SQL update or `dndev make-admin --super`:
   ```sql
   UPDATE auth.users
   SET raw_app_meta_data = raw_app_meta_data || '{"role": "super"}'::jsonb
   WHERE email = 'new-super@w2m.com';
   ```

### Auth Guard Implementation

Every page in the admin app is wrapped in an auth guard that:

1. Checks for a valid Supabase session
2. Reads `session.user.app_metadata.role`
3. Rejects if role is not `super`

```ts
// PageMeta auth values used:
// auth: "super"  → requires role = 'super' only
// auth: false    → no auth required (framework handles auth automatically)
```

---

## 9. Moderation Workflows

### 9.1 Partner Validation Workflow

**Trigger:** A partner submits their profile on partners.w2m.com.

```
Partner submits fiche
        │
        ▼
  ┌─────────────┐
  │    DRAFT     │  ← visible in /partenaires/validation
  └──────┬──────┘
         │
    Admin reviews
         │
    ┌────┴────┐
    ▼         ▼
┌─────────┐ ┌─────────┐
│AVAILABLE│ │ DELETED │
└────┬────┘ └────┬────┘
     │           │
     │           │  Partner receives feedback
     │           │  Partner can edit + re-submit
     │           │          │
     │           │          ▼
     │           │    ┌─────────────┐
     │           │    │    DRAFT    │  (re-enters queue)
     │           │    └─────────────┘
     │
     │  Partner fiche visible on public app
     │
     ▼
┌───────────┐
│ SUSPENDED │  ← Admin can suspend at any time
└─────┬─────┘
      │
      │  Admin can reactivate
      ▼
┌─────────┐
│AVAILABLE│
└─────────┘
```

**State transitions:**

| From | To | Action | Actor | Requires Reason |
|------|----|--------|-------|-----------------|
| `draft` | `available` | Approve | admin, super | No |
| `draft` | `deleted` | Reject | admin, super | Yes (mandatory) |
| `deleted` | `draft` | Re-submit | partner (via partners app) | No |
| `available` | `suspended` | Suspend | admin, super | Yes (mandatory) |
| `suspended` | `available` | Reactivate | admin, super | No |

**Notifications sent:**

| Transition | Notification | Recipient |
|------------|-------------|-----------|
| draft → available | "Votre fiche est en ligne !" | Partner (email + in-app) |
| draft → deleted | "Votre fiche a été rejetée" + reason | Partner (email + in-app) |
| available → suspended | "Votre fiche a été suspendue" + reason | Partner (email + in-app) |
| suspended → available | "Votre fiche est de nouveau en ligne" | Partner (email + in-app) |

**Data changes on approve:**
- `partners.status = 'available'`
- Partner fiche becomes visible on welcometomadrid.com (subject to subscription rules)

**Data changes on reject:**
- `partners.status = 'deleted'`
- `partners.rejection_reason = <admin-provided reason>`
- Partner fiche not visible on public app

**Data changes on suspend:**
- `partners.status = 'suspended'`
- Partner fiche hidden from public app
- Active boosts paused (not cancelled — resume on reactivate)

**Data changes on reactivate:**
- `partners.status = 'available'`
- Partner fiche visible again
- Paused boosts resumed (if not expired)

---

### 9.2 Review Moderation Workflow

**Trigger:** A user or partner reports a review on welcometomadrid.com or partners.w2m.com.

```
Review posted (status = available)
        │
        ▼
  User or partner reports review
        │
        ▼
  ┌─────────────────────┐
  │  AVAILABLE + REPORTED │  ← visible in /avis/moderation
  │  (reportedBy filled) │
  └──────────┬──────────┘
             │
        Admin reviews
             │
        ┌────┴────┐
        ▼         ▼
  ┌──────────┐ ┌────────┐
  │  KEEP    │ │  HIDE  │
  │(validated)│ │(deleted)│
  └──────────┘ └────────┘
       │            │
       │            ├── review.status = 'deleted'
       │            ├── partner.averageRating recalculated
       │            └── partner.reviewCount decremented
       │
       └── reportedBy cleared
           review stays available
```

**State transitions:**

| From | To | Action | Actor |
|------|----|--------|-------|
| `available` (reported) | `available` (reports cleared) | Keep | admin, super |
| `available` (reported) | `deleted` | Hide | admin, super |

**Moderation queue criteria:**
- `reviews.status = 'available'` AND `array_length(reviews.reported_by, 1) > 0`

**Data changes on Keep:**
- `reviews.reported_by = []` (cleared)
- Review remains visible on public app
- No rating recalculation needed

**Data changes on Hide:**
- `reviews.status = 'deleted'`
- Review no longer visible on public app
- `partner.averageRating` recalculated: `AVG(rating) WHERE partner_id = X AND status = 'available'`
- `partner.reviewCount` recalculated: `COUNT(*) WHERE partner_id = X AND status = 'available'`

**Edge case:** If a review has no reports but admin wants to hide it from `/avis` list page, they can still use the hide action. The moderation page only shows reported reviews, but the full reviews list allows hiding any review.

---

### 9.3 Campaign Approval Workflow

**Trigger:** A partner submits a push_notification campaign on partners.w2m.com.

```
Partner submits push campaign
(type = push_notification)
Credits NOT debited at submission
        │
        ▼
  ┌─────────────┐
  │    DRAFT     │  ← visible in /campagnes/validation
  └──────┬──────┘
         │
    Admin reviews
    (message content + targeting)
         │
    ┌────┴────┐
    ▼         ▼
┌────────┐ ┌─────────┐
│APPROVED│ │ DELETED │
└────┬───┘ └────┬────┘
     │          │
     │          ├── campaign.rejection_reason = <reason>
     │          ├── Credits NOT debited (never were)
     │          └── Partner notified with reason
     │
     ├── Credits debited from partner.creditBalance
     ├── CreditTransaction created (type: 'spend')
     ├── campaign.status → 'available'
     ├── Push notification dispatched to targeted users
     └── Partner notified of approval
     │
     ▼
┌───────────┐
│ AVAILABLE │
└─────┬─────┘
      │  (campaign runs its course)
      ▼
┌───────────┐
│ COMPLETED │
└───────────┘
```

**Important: Credits are debited ONLY on approval, NOT at submission.** This is a core business rule from the HLD.

**State transitions:**

| From | To | Action | Actor | Requires Reason |
|------|----|--------|-------|-----------------|
| `draft` | `approved` → `available` | Approve | admin, super | No |
| `draft` | `deleted` | Reject | admin, super | Yes (mandatory) |
| `available` | `completed` | Auto (campaign finished) | system | No |
| `available` | `expired` | Auto (expiry date passed) | system | No |

**Validation queue criteria:**
- `push_campaigns.type = 'push_notification'` AND `push_campaigns.status = 'draft'`

**Note:** `boost_list` campaigns are self-service (instant activation) and do NOT go through admin validation. They never appear in the validation queue.

**Data changes on Approve:**
1. `push_campaigns.status = 'approved'` then immediately `'available'`
2. `push_campaigns.starts_at = NOW()`
3. `partner.credit_balance -= campaign.credit_cost`
4. New `CreditTransaction` created:
   - `type = 'spend'`
   - `amount = -campaign.credit_cost`
   - `balance_after = partner.credit_balance` (new balance)
   - `push_campaign_id = campaign.id`
   - `description = "Campagne push: <campaign title/message truncated>"`
5. Push notification dispatched to users matching `target_filters`
6. Notification sent to partner: "Votre campagne a été approuvée et envoyée"

**Data changes on Reject:**
1. `push_campaigns.status = 'deleted'`
2. `push_campaigns.rejection_reason = <admin-provided reason>`
3. No credit debit (credits were never charged)
4. Notification sent to partner: "Votre campagne a été rejetée" + reason

**Admin review checklist (displayed as guidance on CampaignApprovalCard):**
- Message content is appropriate and not misleading
- Targeting makes sense (zone matches partner's zones, category matches partner's categories)
- No spam or abusive language
- Credit cost matches campaign type

---

## 10. Supabase RLS (Row Level Security) Policies

The admin app relies on Supabase RLS policies that grant access based on `auth.jwt() -> 'app_metadata' ->> 'role'`:

```sql
-- Example RLS policy for super read access to all partners
CREATE POLICY "super_read_all_partners" ON partners
  FOR SELECT
  TO authenticated
  USING (
    auth.jwt() -> 'app_metadata' ->> 'role' = 'super'
  );

-- Example RLS policy for super update partner status
CREATE POLICY "super_update_partner_status" ON partners
  FOR UPDATE
  TO authenticated
  USING (
    auth.jwt() -> 'app_metadata' ->> 'role' = 'super'
  )
  WITH CHECK (
    auth.jwt() -> 'app_metadata' ->> 'role' = 'super'
  );

-- Example RLS policy for super-only delete
CREATE POLICY "super_delete_partner" ON partners
  FOR DELETE
  TO authenticated
  USING (
    auth.jwt() -> 'app_metadata' ->> 'role' = 'super'
  );
```

All tables follow this pattern. Edge functions use the service role key for operations that require bypassing RLS (e.g., sending notifications, credit transactions, partner validation/promotion).

---

## 11. Data Fetching Strategy

### Client-Side Queries

| Page | Query Strategy | Caching |
|------|---------------|---------|
| DashboardPage | Edge function `admin-get-dashboard-stats` | 5-minute cache, refresh on focus |
| Sidebar badges | Edge function `admin-get-pending-counts` | Poll every 60 seconds |
| List pages | Direct Supabase query with pagination (20 items/page) | No cache (fresh data) |
| Detail pages | Direct Supabase query by ID with joins | No cache |
| Form pages | Direct Supabase query by ID for edit, empty for create | No cache |

### Pagination

All list pages use cursor-based pagination:
- Default page size: 20 items
- "Load more" or page navigation
- Sort order preserved across pages
- Filter changes reset to page 1

### Search

List pages with search use Supabase `ilike` for simple text search:
- Partners: search on `company_name`, `email`, `nif`
- Users: search on `display_name`, `email`
- Other entities: search on `title`

---

## 12. Error Handling

| Scenario | Handling |
|----------|----------|
| Unauthorized access (no admin role) | Framework handles auth automatically, shows toast "Accès non autorisé" |
| Session expired | Auto-refresh via Supabase; if fails, framework handles redirect after authentication |
| Edge function fails | Toast with error message, action button re-enabled |
| Concurrent moderation (two admins act on same item) | Last-write-wins; if status already changed, toast "Cet élément a déjà été traité" |
| Network error | Toast "Erreur réseau", retry button |
| Partner not found (deleted or invalid ID) | 404 page or redirect to list with toast |
| Validation error on forms | Inline field errors via valibot validation |
| Delete confirmation | Modal dialog: "Cette action est irréversible. Confirmer la suppression ?" |

---

## 13. File Structure

```
apps/admin/
├── src/
│   ├── pages/
│   │   ├── dashboard.tsx                      # DashboardPage
│   │   ├── partenaires/
│   │   │   ├── index.tsx                      # PartnersListPage
│   │   │   ├── validation.tsx                 # PartnerValidationPage
│   │   │   └── [id].tsx                       # PartnerDetailPage
│   │   ├── utilisateurs/
│   │   │   ├── index.tsx                      # UsersListPage
│   │   │   └── [id].tsx                       # UserDetailPage
│   │   ├── avis/
│   │   │   ├── index.tsx                      # ReviewsListPage
│   │   │   └── moderation.tsx                 # ReviewModerationPage
│   │   ├── campagnes/
│   │   │   ├── index.tsx                      # CampaignsListPage
│   │   │   ├── validation.tsx                 # CampaignValidationPage
│   │   │   └── [id].tsx                       # CampaignDetailPage
│   │   ├── quartiers/
│   │   │   ├── index.tsx                      # NeighborhoodsListPage
│   │   │   ├── nouveau.tsx                    # CreateNeighborhoodPage
│   │   │   └── [id].tsx                       # EditNeighborhoodPage
│   │   ├── checklists/
│   │   │   ├── index.tsx                      # ChecklistsListPage
│   │   │   ├── nouveau.tsx                    # CreateChecklistPage
│   │   │   └── [id].tsx                       # EditChecklistPage
│   │   ├── bons-plans/
│   │   │   ├── index.tsx                      # BonsPlansListPage
│   │   │   └── nouveau.tsx                    # CreateBonPlanPage
│   │   ├── evenements/
│   │   │   ├── index.tsx                      # EventsListPage
│   │   │   └── nouveau.tsx                    # CreateEventPage
│   │   └── parametres/
│   │       └── index.tsx                      # SettingsPage
│   ├── components/
│   │   ├── ValidationActionBar.tsx
│   │   ├── PendingBadge.tsx
│   │   ├── KPIPlatformCard.tsx
│   │   ├── ReviewModerationCard.tsx
│   │   ├── CampaignApprovalCard.tsx
│   │   ├── PartnerStatusBadge.tsx
│   │   ├── StatusBadge.tsx
│   │   ├── DashboardChart.tsx
│   │   └── ReasonModal.tsx
│   ├── hooks/
│   │   ├── usePendingCounts.ts                # Polling hook for sidebar badges
│   │   ├── useDashboardStats.ts               # Dashboard KPI fetch hook
│   │   └── useAdminRole.ts                    # Role check hook
│   ├── lib/
│   │   └── admin-api.ts                       # Edge function call helpers
│   └── entities/                              # Entity definitions (shared or imported)
├── public/
└── index.html
```

---

## 14. Implementation Priority

Recommended build order for Phase 1 (SCAFFOLD) through Phase 3 (COMPOSE):

### Phase 1 — SCAFFOLD (all page stubs)
All 22 pages stubbed with routing, PageMeta, and empty components.

### Phase 2 — ENTITIES
Entity definitions for all 12 entities (shared across apps).

### Phase 3 — COMPOSE (build order)

| Priority | Pages | Rationale |
|----------|-------|-----------|
| **P0** | Auth configuration | Framework handles auth automatically, must be configured first |
| **P1** | DashboardPage | Core admin landing page |
| **P2** | PartnerValidationPage, PartnerDetailPage | Primary workflow |
| **P3** | PartnersListPage | Complete partner management |
| **P4** | ReviewModerationPage, ReviewsListPage | Second workflow |
| **P5** | CampaignValidationPage, CampaignsListPage, CampaignDetailPage | Third workflow |
| **P6** | NeighborhoodsListPage, CreateNeighborhoodPage, EditNeighborhoodPage | Content CRUD |
| **P7** | ChecklistsListPage, CreateChecklistPage, EditChecklistPage | Content CRUD |
| **P8** | UsersListPage, UserDetailPage | Read-only views |
| **P9** | BonsPlansListPage, CreateBonPlanPage | Content management |
| **P10** | EventsListPage, CreateEventPage | Content management |
| **P11** | SettingsPage | Configuration |
