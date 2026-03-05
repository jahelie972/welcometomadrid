# Welcome to Madrid — App Specification (HLD)

> **This is the contract.** Complete spec = deterministic build. Incomplete spec = wasted work.
> **Do NOT start coding until this document is complete and validated.**

---

## 1. Identity

| Field | Value |
|-------|-------|
| **App Name** | Welcome to Madrid (W2M) |
| **One-Line Description** | Plateforme tout-en-un d'accompagnement pour les francophones qui s'installent à Madrid |
| **Primary User** | Français / francophones qui déménagent à Madrid (clients) |
| **Secondary Users** | Prestataires de services locaux (partenaires), équipe de gestion (admin) |
| **Core Value** | Centraliser toutes les infos et services nécessaires pour s'installer à Madrid sans stress |
| **Aesthetic Essence** | SaaS (Default) |

### Architecture

3 separate apps, 1 shared Supabase backend:

| App | Domain | Preset | Auth | Target |
|-----|--------|--------|------|--------|
| **Public** | welcometomadrid.com | `landing` | Google / Apple | PWA mobile-first |
| **Partners** | partners.w2m.com | `admin` | Email + Password | Web desktop-first |
| **Admin** | admin.w2m.com | `admin` | Email + Password + manual super | Web desktop |

**Stack:** Vercel hosting + Supabase (PostgreSQL, Auth, Edge Functions, Storage)
**i18n:** FR / EN / ES (code in French, translate later)

---

## 2. User Journeys

### Journey 1: Client — Onboarding & Plan de Relocation

**Actor:** Client (nouveau à Madrid)
**Goal:** Créer son profil et recevoir un plan de relocation personnalisé
**Trigger:** Première ouverture de l'app

**Steps:**
1. Client ouvre welcometomadrid.com → page d'accueil présentant la proposition de valeur
2. Client clique "Commencer" → auth Google ou Apple
3. Wizard d'onboarding s'affiche : situation (solo/couple/famille), date d'arrivée, budget logement, zone de travail, enfants (oui/non + âges), animaux, statut (salarié/freelance/étudiant/retraité/digital nomad)
4. Basé sur le profil, l'app génère une sélection de checklists recommandées (ex: famille → "Inscription école" incluse, freelance → "Devenir autónomo" incluse)
5. Client peut cherry-pick parmi les templates, retirer ceux qui ne l'intéressent pas, ajouter ses propres tâches
6. Client arrive sur son dashboard personnel avec ses checklists, sa progression, et des raccourcis vers les quartiers et les partenaires

**Success:** Le client a un plan personnalisé avec des tâches actionables
**Failure:** Client quitte le wizard → sauvegarde partielle, peut reprendre plus tard

---

### Journey 2: Client — Découvrir un quartier

**Actor:** Client
**Goal:** Comprendre quel quartier correspond à son profil
**Trigger:** Client clique sur "Quartiers" dans la navigation

**Steps:**
1. Client voit la liste des 25 quartiers avec mini-fiche (nom, zone, ambiance en un mot, fourchette de loyer)
2. Client peut filtrer par zone (Madrid centre / banlieue) et trier par critère (loyer, score famille, score nightlife, score transport)
3. Client clique sur un quartier → fiche détaillée : description, ambiance, loyer moyen, scores (famille, transport, nightlife, vert), commodités clés, photos
4. En bas de la fiche quartier, section "Partenaires dans ce quartier" avec les prestataires actifs dans la zone

**Success:** Client identifie 2-3 quartiers qui lui correspondent
**Failure:** Aucun quartier ne matche → call-to-action "Contactez-nous"

---

### Journey 3: Client — Trouver et contacter un partenaire

**Actor:** Client
**Goal:** Trouver un prestataire et le contacter
**Trigger:** Client clique sur "Services" ou arrive depuis une fiche quartier

**Steps:**
1. Client voit les 14 catégories de services (Déménagement, Logement, Internet/Télécom, Ménage, Bricolage/Plomberie, Cours d'espagnol/Traduction, Santé, Juridique/Fiscal, Assurance/Banque, Gastronomie, Culture & Loisirs, Transport, Éducation, Autres)
2. Client clique sur une catégorie → liste de partenaires (cards avec nom, photo, langues, zone, note moyenne, nombre d'avis)
3. Les partenaires avec boost actif apparaissent en haut de la liste (badge "En avant")
4. Client clique sur un partenaire → fiche détaillée : description complète, services, tarifs indicatifs, langues, zone, horaires, photos, avis clients
5. Client clique sur "Contacter via WhatsApp" ou "Envoyer un email" → deep link avec message pré-rempli i18n : "Bonjour, je vous ai trouvé sur Welcome to Madrid. [nom_service]"
6. L'app enregistre un événement "clic contact" (type: whatsapp/email, partner_id, user_id, timestamp)

**Success:** Client contacte le partenaire par WhatsApp ou email
**Failure:** Aucun partenaire dans la catégorie → message "Nous cherchons des partenaires, revenez bientôt"

---

### Journey 4: Client — Consulter et poster un avis

**Actor:** Client authentifié
**Goal:** Lire les avis d'un partenaire ou en laisser un
**Trigger:** Client est sur la fiche d'un partenaire

**Steps:**
1. Section "Avis" sur la fiche partenaire : note moyenne, nombre d'avis, liste des avis récents
2. Chaque avis affiche : auteur (prénom + initiale), note (1-5 étoiles), commentaire, date
3. Client clique "Laisser un avis" → formulaire (note 1-5 étoiles + commentaire texte, 500 chars max)
4. Avis soumis → visible immédiatement (modération a posteriori par admin)
5. Le partenaire reçoit une notification "Nouvel avis"

**Success:** Avis publié et visible
**Failure:** Client non authentifié → le framework gère l'authentification automatiquement

---

### Journey 5: Client — Bons plans

**Actor:** Client
**Goal:** Découvrir des offres et bons plans
**Trigger:** Client clique sur "Bons plans" dans la navigation

**Steps:**
1. Liste chronologique de bons plans (cards : titre, image, partenaire, catégorie, date de validité)
2. Client peut filtrer par catégorie de service
3. Client clique sur un bon plan → détail : description complète, conditions, dates de validité, lien vers la fiche partenaire
4. Client peut "sauvegarder" un bon plan (favoris locaux)
5. Les bons plans issus de push campaigns payantes sont marqués "Sponsorisé"

**Success:** Client découvre une offre utile et contacte le partenaire
**Failure:** Aucun bon plan actif → message "Revenez bientôt"

---

### Journey 6: Client — Événements

**Actor:** Client
**Goal:** Trouver des événements pour s'intégrer
**Trigger:** Client clique sur "Événements" dans la navigation

**Steps:**
1. Calendrier / liste d'événements à venir (cards : titre, date, lieu, organisateur, nombre de RSVP)
2. Client peut filtrer par type (networking, apéro, activité enfants, sport, culture)
3. Client clique sur un événement → détail : description, lieu (adresse), date/heure, organisateur (partenaire ou admin), places restantes (optionnel)
4. Client clique "J'y participe" → RSVP enregistré, événement ajouté à sa liste perso
5. Client peut annuler son RSVP

**Success:** Client s'inscrit à un événement
**Failure:** Événement complet → "Liste d'attente" ou message informatif

---

### Journey 7: Partenaire — Onboarding & Création de fiche

**Actor:** Partenaire (prestataire de services)
**Goal:** Créer son compte et sa fiche publique
**Trigger:** Partenaire visite partners.w2m.com

**Steps:**
1. Page d'accueil "Rejoignez Welcome to Madrid" → le framework gère l'inscription automatiquement
2. Partenaire crée un compte (email + mot de passe)
3. Formulaire de profil entreprise : nom, NIF/CIF, description, logo, catégories de services (multi-select parmi les 10), zone d'intervention (multi-select quartiers), langues parlées (FR/ES/EN), coordonnées (téléphone, email, WhatsApp, site web)
4. Construction de la fiche publique : photos (jusqu'à 10), description détaillée de chaque service, tarifs indicatifs, horaires
5. Partenaire soumet sa fiche pour validation → statut "En attente de validation"
6. Admin reçoit notification → valide ou rejette avec motif
7. Si validé → fiche visible sur welcometomadrid.com. Si rejeté → partenaire reçoit feedback, peut re-soumettre

**Success:** Fiche partenaire validée et visible par les clients
**Failure:** Rejet → feedback clair et possibilité de re-soumettre

---

### Journey 8: Partenaire — Consulter ses stats & leads

**Actor:** Partenaire validé
**Goal:** Voir combien de clients voient sa fiche et le contactent
**Trigger:** Partenaire ouvre son dashboard

**Steps:**
1. Dashboard affiche KPIs : vues de fiche (période), clics contact (WhatsApp + email), nombre d'avis, note moyenne
2. Graphique d'évolution sur les 30 derniers jours
3. Liste des clics contacts récents (date, type de contact — anonymisé côté client)
4. Section "Avis" : liste des avis reçus, possibilité de répondre publiquement

**Success:** Partenaire comprend sa performance et son ROI
**Failure:** Aucune donnée → message encourageant + suggestions (compléter la fiche, ajouter des photos)

---

### Journey 9: Partenaire — Publier un bon plan ou événement

**Actor:** Partenaire validé
**Goal:** Créer du contenu visible par les clients
**Trigger:** Partenaire clique "Nouveau bon plan" ou "Nouvel événement"

**Steps:**
1. Formulaire bon plan : titre, description, image, catégorie, date de début/fin de validité, conditions
2. OU formulaire événement : titre, description, image, date/heure, lieu (adresse), type, capacité max (optionnel)
3. Partenaire soumet → contenu publié sur welcometomadrid.com (pas de validation admin nécessaire pour les partenaires validés)
4. Le contenu apparaît dans les sections "Bons plans" et "Événements" de l'app client

**Success:** Contenu visible par les clients
**Failure:** Champs manquants → validation côté formulaire

---

### Journey 10: Partenaire — Acheter et utiliser des push/boosts

**Actor:** Partenaire validé
**Goal:** Augmenter sa visibilité via des boosts payants
**Trigger:** Partenaire clique "Booster ma visibilité"

**Steps:**
1. Page "Crédits" affiche le solde de crédits actuel et les options d'achat :
   - 5 crédits → 40€
   - 10 crédits → 70€
   - 20 crédits → 120€
2. Partenaire achète des crédits → paiement Stripe → crédits ajoutés au wallet
3. Partenaire choisit un type de boost :
   - **Boost liste** (1-2 crédits) : fiche remonte en haut de sa catégorie pendant 7 jours. Self-service, instantané.
   - **Campagne push** (3-5 crédits) : notification ciblée envoyée aux clients. Partenaire rédige le message, sélectionne les filtres (catégorie, zone, type de profil). Soumis à validation admin.
4. Si boost liste → activation immédiate, crédits débités
5. Si campagne push → soumise pour validation admin → si approuvée, envoyée + crédits débités. Si refusée → feedback + crédits non débités
6. Dashboard push : historique des campagnes, vues générées, clics

**Success:** Boost actif, visibilité accrue, leads supplémentaires
**Failure:** Pas assez de crédits → redirection vers achat. Campagne refusée → feedback

---

### Journey 11: Admin — Valider un partenaire

**Actor:** Admin
**Goal:** Vérifier et approuver un nouveau partenaire
**Trigger:** Notification "Nouveau partenaire en attente"

**Steps:**
1. Admin ouvre la file de validation → liste des partenaires en attente
2. Admin clique sur un partenaire → voit tous les détails (infos société, NIF, description, photos, services, zone)
3. Admin vérifie les informations, consulte si besoin le site web du partenaire
4. Admin clique "Approuver" → partenaire notifié, fiche mise en ligne
5. OU admin clique "Rejeter" → champ de motif obligatoire → partenaire notifié avec le motif

**Success:** Partenaire validé ou rejeté avec feedback
**Failure:** Informations insuffisantes → admin rejette avec demande de compléments

---

### Journey 12: Admin — Modérer les avis

**Actor:** Admin
**Goal:** Gérer les avis signalés ou inappropriés
**Trigger:** Avis signalé par un partenaire ou un utilisateur, ou review manuelle

**Steps:**
1. Admin ouvre la file de modération → avis signalés ou récents
2. Admin voit l'avis (auteur, note, texte, partenaire concerné, date, motif du signalement)
3. Admin décide : "Garder" (valide) ou "Masquer" (inapproprié)
4. Si masqué → note moyenne du partenaire recalculée → auteur de l'avis notifié (optionnel)

**Success:** Avis inappropriés retirés
**Failure:** Aucun avis signalé → rien à faire

---

### Journey 13: Admin — Approuver une campagne push

**Actor:** Admin
**Goal:** Valider une campagne push partenaire avant envoi
**Trigger:** Notification "Nouvelle campagne push en attente"

**Steps:**
1. Admin ouvre la file de campagnes → campagnes en attente
2. Admin voit le contenu : message, ciblage (zone, profil, catégorie), partenaire, coût en crédits
3. Admin vérifie que le contenu est approprié et le ciblage cohérent
4. Admin clique "Approuver" → campagne envoyée aux clients ciblés, crédits débités
5. OU admin clique "Rejeter" → motif obligatoire → partenaire notifié, crédits non débités

**Success:** Campagne envoyée ou rejetée avec feedback
**Failure:** Contenu inapproprié → rejet avec explication

---

### Journey 14: Admin — Dashboard & Gestion contenu

**Actor:** Admin / Super Admin
**Goal:** Piloter la plateforme et gérer le contenu éditorial
**Trigger:** Admin ouvre admin.w2m.com

**Steps:**
1. Dashboard : KPIs (clients inscrits, partenaires actifs, clics contact aujourd'hui/semaine/mois, revenus push, avis en attente)
2. Gestion des quartiers : CRUD sur les 25 fiches quartiers (nom, description, scores, photos)
3. Gestion des checklists : CRUD sur les templates de checklists (titre, catégorie de profil, étapes)
4. Gestion des bons plans admin : publier des bons plans éditoriaux (pas liés à un partenaire)
5. Gestion des événements admin : publier des événements communautaires
6. Vue des utilisateurs : liste, recherche, détail du profil
7. Vue des partenaires : liste, recherche, statut, détail, suspendre/réactiver

**Success:** Admin a une vue claire de la plateforme et peut gérer tout le contenu
**Failure:** N/A

---

## 3. Preset Selection

| App | Preset | Justification |
|-----|--------|---------------|
| **Public** | `landing` | Marketing + contenu public, navigation simple, mobile-first |
| **Partners** | `admin` | Dashboard avec sidebar, CRUD-heavy, gestion de fiche |
| **Admin** | `admin` | Dashboard avec sidebar, CRUD-heavy, modération, KPIs |

---

## 4. Auth & Roles

### Public App (welcometomadrid.com)

| Question | Answer |
|----------|--------|
| **Auth required?** | Optionnel (browse libre, auth pour checklists/avis/RSVP/favoris) |
| **Providers** | Google, Apple |
| **Self-registration?** | Yes |

### Partners App (partners.w2m.com)

| Question | Answer |
|----------|--------|
| **Auth required?** | Yes |
| **Providers** | Email + Password |
| **Self-registration?** | Yes (puis validation admin) |

### Admin App (admin.w2m.com)

| Question | Answer |
|----------|--------|
| **Auth required?** | Yes |
| **Providers** | Email + Password |
| **Self-registration?** | No (comptes créés manuellement, super status via `app_metadata` Supabase) |

### Roles (Supabase DB-level)

| Role | DB Value | Description | Apps |
|------|----------|-------------|------|
| Guest | `guest` | Non connecté | Public (browse only) |
| End-user | `user` | Connecté (Google/Apple) | Public (checklists, avis, RSVP, favoris) |
| Validated Partner | `admin` | Partenaire validé (promu par super) | Partners (gérer fiche, stats, bons plans, événements, crédits, boosts) |
| Platform Owner | `super` | Super Admin (comptes créés manuellement) | Admin (tout gérer, modérer, approuver, configurer) |

**Partner validation flow:**
1. User s'inscrit sur partners.w2m.com → rôle `user`
2. Remplit la fiche Partner (entity Partner, `create: 'user'`) → statut `draft`
3. Super review dans admin.w2m.com → promeut le user en `admin` + passe la fiche en `available`
4. Le partenaire (maintenant `admin`) peut créer BonPlans, Events, PushCampaigns — tout commence en `draft`
5. Super peut approuver le contenu → `available` (visible au public)

> **Note:** `owner` et `partner_owner` ne sont PAS des rôles DB. La notion de propriétaire est gérée par RLS row-level (`user_id = auth.uid()` ou `partner_id`). L'entity `access` utilise uniquement `guest | user | admin | super`.

---

## 5. Billing

| Question | Answer |
|----------|--------|
| **Billing enabled?** | Yes (Partners App uniquement) |
| **Model** | Subscription + Usage-based (crédits) |
| **Provider** | Stripe |

### Plans (actifs à partir du 1er janvier 2027)

| Plan | Prix | Features |
|------|------|----------|
| **Free** | 0€ (jusqu'au 01/01/2027) | Fiche visible, contacts, stats de base, achat de push possible |
| **Starter** | 39€/mois | Fiche visible, 1-2 catégories, stats de base, achat de push à plein tarif |
| **Pro** | 89€/mois | Fiche enrichie, catégories illimitées, stats avancées, crédits push mensuels inclus, meilleur positionnement par défaut |

### Crédits Push (disponibles immédiatement)

| Pack | Prix | Crédits |
|------|------|---------|
| Small | 40€ | 5 crédits |
| Medium | 70€ | 10 crédits |
| Large | 120€ | 20 crédits |

### Coût des push

| Type | Crédits | Comportement |
|------|---------|-------------|
| **Boost liste** | 1-2 | Top de catégorie pendant 7 jours. Self-service, instantané. |
| **Campagne push** | 3-5 | Notification ciblée aux clients. Validation admin requise. |

---

## 6. Entities

### Entity: User (Public App)

| Field | Type | Required | Visibility | Validation |
|-------|------|----------|------------|------------|
| id | string | yes | technical | auto (Supabase auth.uid) |
| email | email | yes | technical | from auth provider |
| displayName | text | yes | user | from auth provider |
| avatarUrl | url | no | user | from auth provider |
| situation | select | no | user | solo / couple / famille |
| arrivalDate | date | no | user | |
| budgetMin | number | no | user | |
| budgetMax | number | no | user | |
| workArea | text | no | user | quartier ou zone |
| hasChildren | boolean | no | user | |
| childrenAges | array | no | user | si hasChildren |
| hasPets | boolean | no | user | |
| professionalStatus | select | no | user | salarié / freelance / étudiant / retraité / digital_nomad |
| onboardingCompleted | boolean | yes | technical | default: false |
| status | select | no | admin | framework: draft / available / deleted |

**States:** `draft` (new) → `available` (onboarded)

**Permissions:**
| Action | Role | Conditions |
|--------|------|------------|
| Create | `user` | auto at auth signup |
| Read | `user` | own profile only (RLS: `user_id = auth.uid()`) |
| Update | `user` | own profile only (RLS) |
| Delete | `super` | |

---

### Entity: Neighborhood

| Field | Type | Required | Visibility | Validation |
|-------|------|----------|------------|------------|
| id | string | yes | guest | auto |
| name | text | yes | guest | unique |
| zone | select | yes | guest | madrid_center / suburb |
| description | richtext | yes | guest | |
| vibe | text | yes | guest | 1 phrase ambiance |
| rentMin | number | yes | guest | €/mois |
| rentMax | number | yes | guest | €/mois |
| scoreFamily | number | yes | guest | 1-5 |
| scoreTransport | number | yes | guest | 1-5 |
| scoreNightlife | number | yes | guest | 1-5 |
| scoreGreen | number | yes | guest | 1-5 |
| amenities | array | no | guest | commodités clés |
| images | images | no | guest | max 5 |
| sortOrder | number | no | admin | pour tri manuel |

**States:** `draft` → `published`

**Relationships:** Has many: Partner (via zones)

**Permissions:**
| Action | Role | Conditions |
|--------|------|------------|
| Create | `super` | platform content |
| Read | `guest` | published only |
| Update | `super` | |
| Delete | `super` | |

---

### Entity: ChecklistTemplate

| Field | Type | Required | Visibility | Validation |
|-------|------|----------|------------|------------|
| id | string | yes | guest | auto |
| title | text | yes | guest | |
| description | text | no | guest | |
| targetProfiles | multiselect | yes | admin | solo / couple / famille / salarié / freelance / étudiant / retraité / digital_nomad |
| category | select | yes | guest | administratif / logement / quotidien / social / finance |
| steps | array | yes | guest | [{order, title, description, links}] |
| sortOrder | number | no | admin | |

**States:** `draft` → `published`

**Permissions:**
| Action | Role | Conditions |
|--------|------|------------|
| Create | `super` | platform content |
| Read | `guest` | published only |
| Update | `super` | |
| Delete | `super` | |

---

### Entity: UserChecklist (instance d'un template par user)

| Field | Type | Required | Visibility | Validation |
|-------|------|----------|------------|------------|
| id | string | yes | owner | auto |
| userId | reference | yes | technical | → User |
| templateId | reference | no | technical | → ChecklistTemplate (null si custom) |
| title | text | yes | owner | |
| steps | array | yes | owner | [{order, title, description, links, completed, completedAt}] |
| progress | number | yes | owner | 0-100 calculé |
| isCustom | boolean | yes | technical | true si créée par l'user |

**States:** `in_progress` → `completed`

**Relationships:**
- Belongs to: User (via userId)
- Belongs to: ChecklistTemplate (via templateId, optionnel)

**Permissions:**
| Action | Role | Conditions |
|--------|------|------------|
| Create | `user` | own only |
| Read | `user` | own only (RLS: `user_id = auth.uid()`) |
| Update | `user` | own only (RLS) |
| Delete | `user` | own only (RLS) |

---

### Entity: Partner

| Field | Type | Required | Visibility | Validation |
|-------|------|----------|------------|------------|
| id | string | yes | guest | auto |
| userId | reference | yes | technical | → auth.uid du partenaire |
| companyName | text | yes | guest | |
| nif | text | yes | admin | NIF/CIF espagnol |
| description | richtext | yes | guest | |
| logo | image | no | guest | |
| categories | multiselect | yes | guest | 14 catégories de services |
| zones | multiselect | yes | guest | liste des quartiers |
| languages | multiselect | yes | guest | FR / ES / EN |
| phone | tel | no | guest | |
| email | email | yes | guest | |
| whatsapp | tel | no | guest | |
| website | url | no | guest | |
| services | array | yes | guest | [{name, description, priceRange}] |
| photos | images | no | guest | max 10 |
| schedule | text | no | guest | horaires texte libre |
| averageRating | number | no | guest | calculé, 0-5 |
| reviewCount | number | no | guest | calculé |
| totalViews | number | no | admin | compteur |
| totalClicks | number | no | admin | compteur |
| rejectionReason | text | no | admin | si rejeté |
| status | select | yes | admin | framework: draft / available / deleted + custom: suspended |
| subscriptionPlan | select | yes | admin | free / starter / pro |
| subscriptionStatus | select | yes | admin | active / expired / cancelled |
| creditBalance | number | yes | admin | nombre de crédits push |
| boostActive | boolean | no | guest | true si boost en cours |
| boostExpiresAt | timestamp | no | admin | fin du boost |

**States:** `draft` (pending) → `available` (approved) → `suspended` (réversible) / `deleted` (rejected, peut re-soumettre)

**Relationships:**
- Has many: Review
- Has many: BonPlan
- Has many: Event
- Has many: PushCampaign
- Has many: ContactClick

**Permissions:**
| Action | Role | Conditions |
|--------|------|------------|
| Create | `user` | à l'inscription partenaire (avant validation) |
| Read (public fields) | `guest` | approved only (`status = available`) |
| Read (all fields) | `admin` | own Partner row (RLS: `user_id = auth.uid()`) |
| Update | `user` | own Partner row only (RLS) — before validation (`draft`) |
| Update | `admin` | own Partner row (RLS) — after validation |
| Delete | `super` | |

---

### Entity: Review

| Field | Type | Required | Visibility | Validation |
|-------|------|----------|------------|------------|
| id | string | yes | guest | auto |
| partnerId | reference | yes | guest | → Partner |
| userId | reference | yes | technical | → User |
| authorName | text | yes | guest | prénom + initiale |
| rating | number | yes | guest | 1-5 |
| comment | textarea | yes | guest | max 500 chars |
| status | select | yes | admin | framework: draft / available / deleted |
| reportedBy | array | no | admin | user IDs qui ont signalé |
| partnerResponse | textarea | no | guest | réponse du partenaire |
| partnerResponseAt | timestamp | no | guest | |

**States:** `available` (visible) → `deleted` (hidden by admin)

**Relationships:**
- Belongs to: Partner (via partnerId)
- Belongs to: User (via userId)

**Permissions:**
| Action | Role | Conditions |
|--------|------|------------|
| Create | `user` | 1 avis par user par partenaire |
| Read | `guest` | visible only |
| Update | `admin` | partner: répondre (`partnerResponse`) sur ses propres avis (RLS: `partner_id`). super: modération (status) |
| Delete | `super` | |

---

### Entity: BonPlan

| Field | Type | Required | Visibility | Validation |
|-------|------|----------|------------|------------|
| id | string | yes | guest | auto |
| partnerId | reference | no | guest | → Partner (null si admin-created) |
| title | text | yes | guest | max 100 chars |
| description | richtext | yes | guest | |
| image | image | no | guest | |
| category | select | yes | guest | 14 catégories de services |
| validFrom | date | yes | guest | |
| validUntil | date | yes | guest | |
| conditions | text | no | guest | conditions texte libre |
| isSponsored | boolean | no | guest | true si issu d'une campagne push |
| status | select | yes | admin | framework: draft / available / deleted + custom: expired |

**States:** `available` (active) → `expired` (auto quand validUntil passé) / `deleted` (hidden)

**Relationships:**
- Belongs to: Partner (via partnerId, optionnel)

**Permissions:**
| Action | Role | Conditions |
|--------|------|------------|
| Create | `admin` | partner (validated = `admin` role): lié à sa fiche. super: éditorial |
| Read | `guest` | active only |
| Update | `admin` | own only (RLS: `partner_id`). super: tout |
| Delete | `admin` | own only (RLS). super: tout |

---

### Entity: Event

| Field | Type | Required | Visibility | Validation |
|-------|------|----------|------------|------------|
| id | string | yes | guest | auto |
| partnerId | reference | no | guest | → Partner (null si admin-created) |
| title | text | yes | guest | max 100 chars |
| description | richtext | yes | guest | |
| image | image | no | guest | |
| eventDate | datetime-local | yes | guest | |
| location | text | yes | guest | adresse texte |
| eventType | select | yes | guest | networking / apero / enfants / sport / culture / autre |
| maxCapacity | number | no | guest | null = illimité |
| rsvpCount | number | no | guest | calculé |
| status | select | yes | admin | framework: draft / available / deleted + custom: past / cancelled |

**States:** `available` (upcoming) → `past` (auto quand date passée) / `cancelled` / `deleted` (hidden)

**Relationships:**
- Belongs to: Partner (via partnerId, optionnel)
- Has many: RSVP

**Permissions:**
| Action | Role | Conditions |
|--------|------|------------|
| Create | `admin` | partner (validated): lié à sa fiche. super: éditorial |
| Read | `guest` | upcoming + past only |
| Update | `admin` | own only (RLS: `partner_id`). super: tout |
| Delete | `admin` | own only (RLS). super: tout |

---

### Entity: RSVP

| Field | Type | Required | Visibility | Validation |
|-------|------|----------|------------|------------|
| id | string | yes | technical | auto |
| eventId | reference | yes | technical | → Event |
| userId | reference | yes | technical | → User |
| status | select | yes | technical | framework: draft / available / deleted |

**States:** `available` (confirmed) ↔ `deleted` (cancelled)

**Relationships:**
- Belongs to: Event (via eventId)
- Belongs to: User (via userId)

**Permissions:**
| Action | Role | Conditions |
|--------|------|------------|
| Create | `user` | 1 RSVP par user par event |
| Read | `user` | own only (RLS: `user_id = auth.uid()`) |
| Update | `user` | own only (RLS) — annuler/re-confirmer |
| Delete | `super` | |

---

### Entity: ContactClick

| Field | Type | Required | Visibility | Validation |
|-------|------|----------|------------|------------|
| id | string | yes | technical | auto |
| partnerId | reference | yes | technical | → Partner |
| userId | reference | no | technical | → User (null si guest) |
| contactType | select | yes | technical | whatsapp / email / phone / website |
| timestamp | timestamp | yes | technical | auto |

**Permissions:**
| Action | Role | Conditions |
|--------|------|------------|
| Create | `guest` | au clic contact |
| Read | `admin` | partner: own clicks (RLS: `partner_id`). super: tout |
| Update | `super` | |
| Delete | `super` | |

---

### Entity: CreditTransaction

| Field | Type | Required | Visibility | Validation |
|-------|------|----------|------------|------------|
| id | string | yes | technical | auto |
| partnerId | reference | yes | admin | → Partner |
| type | select | yes | admin | purchase / spend / refund / monthly_grant |
| amount | number | yes | admin | positif ou négatif |
| balanceAfter | number | yes | admin | solde après transaction |
| description | text | yes | admin | ex: "Achat 10 crédits", "Boost liste 7 jours" |
| stripeSessionId | text | no | admin | si purchase |
| pushCampaignId | reference | no | admin | → PushCampaign si spend |

**Permissions:**
| Action | Role | Conditions |
|--------|------|------------|
| Create | `super` | system-created via Edge Functions (service role) |
| Read | `admin` | partner: own transactions (RLS: `partner_id`). super: tout |
| Update | `super` | |
| Delete | `super` | |

---

### Entity: PushCampaign

| Field | Type | Required | Visibility | Validation |
|-------|------|----------|------------|------------|
| id | string | yes | admin | auto |
| partnerId | reference | yes | admin | → Partner |
| type | select | yes | admin | boost_list / push_notification |
| creditCost | number | yes | admin | crédits consommés |
| status | select | yes | admin | framework: draft / available / deleted + custom: approved / completed / expired |
| message | text | no | admin | contenu du push (si push_notification) |
| targetFilters | array | no | admin | [{field, value}] zone, catégorie, profil |
| rejectionReason | text | no | admin | si rejeté |
| startsAt | timestamp | no | admin | |
| expiresAt | timestamp | no | admin | |
| impressions | number | no | admin | vues générées |
| clicks | number | no | admin | clics générés |

**States:**
- boost_list: `draft` (pending) → `available` (active) → `expired` (self-service)
- push_notification: `draft` (pending) → `approved` → `available` (active) → `completed` / `deleted` (rejected)

**Relationships:**
- Belongs to: Partner (via partnerId)

**Permissions:**
| Action | Role | Conditions |
|--------|------|------------|
| Create | `admin` | partner (validated) only |
| Read | `admin` | partner: own campaigns (RLS: `partner_id`). super: tout |
| Update | `admin` | partner: own draft campaigns. super: approve/reject |
| Delete | `super` | |

---

### Entity: UserFavorite

| Field | Type | Required | Visibility | Validation |
|-------|------|----------|------------|------------|
| id | string | yes | technical | auto |
| userId | reference | yes | technical | → User |
| targetType | select | yes | technical | partner / bon_plan |
| targetId | reference | yes | technical | → Partner ou BonPlan |

**Permissions:**
| Action | Role | Conditions |
|--------|------|------------|
| Create | `user` | own only |
| Read | `user` | own only (RLS: `user_id = auth.uid()`) |
| Update | `user` | own only (RLS) |
| Delete | `user` | own only (RLS) |

---

## 7. Business Rules

### Partner Rules

1. **Visibilité conditionnelle :** Un partenaire n'est visible sur l'app client QUE si `status = available` ET (`subscriptionStatus = active` OU date < 01/01/2027)
2. **Limite de catégories (Starter) :** Plan Starter = max 2 catégories. Plan Pro = illimité. Free (avant 2027) = illimité.
3. **Boost exclusif :** Un seul boost liste actif par partenaire à la fois.
4. **Campagne push :** Validation admin obligatoire avant envoi. Crédits débités APRÈS approbation, pas à la soumission.
5. **Re-soumission :** Un partenaire rejeté peut modifier sa fiche et re-soumettre pour validation.

### Review Rules

1. **Unicité :** 1 seul avis par utilisateur par partenaire. L'user peut modifier son avis existant.
2. **Recalcul auto :** `Partner.averageRating` et `Partner.reviewCount` recalculés à chaque création/modification/masquage d'avis.
3. **Modération a posteriori :** Les avis sont visibles immédiatement. Admin peut masquer.
4. **Droit de réponse :** Le partenaire peut répondre UNE fois à chaque avis.

### Credit Rules

1. **Solde minimum :** Un boost/campagne ne peut être lancé que si le solde de crédits est suffisant.
2. **Remboursement :** Si une campagne push est rejetée, les crédits sont remboursés automatiquement (transaction type = refund).
3. **Pro monthly grant :** Les partenaires Pro reçoivent X crédits gratuits le 1er de chaque mois (à définir).

### Event Rules

1. **RSVP unique :** 1 RSVP par user par event.
2. **Capacité :** Si maxCapacity défini et rsvpCount >= maxCapacity → RSVP fermé (message informatif).
3. **Expiration auto :** Events passés → status = past automatiquement.

### BonPlan Rules

1. **Expiration auto :** BonPlans dont validUntil < today → status = expired automatiquement.

### Validation Rules

| Entity | Field | Rule |
|--------|-------|------|
| Review | rating | 1-5, entier |
| Review | comment | max 500 chars, non vide |
| Partner | nif | format NIF/CIF espagnol |
| Partner | categories | min 1, max 2 (Starter), illimité (Pro/Free) |
| BonPlan | validUntil | >= validFrom |
| Event | eventDate | future seulement (création) |

### Automatic Calculations

| When | Calculate | Formula/Logic |
|------|-----------|---------------|
| Review created/updated/hidden | Partner.averageRating | avg(visible reviews ratings) |
| Review created/updated/hidden | Partner.reviewCount | count(visible reviews) |
| ContactClick created | Partner.totalViews / totalClicks | increment counter |
| RSVP created/cancelled | Event.rsvpCount | count(confirmed RSVPs) |
| UserChecklist step completed | UserChecklist.progress | (completed steps / total steps) * 100 |
| CreditTransaction created | Partner.creditBalance | previous balance + transaction amount |

### Notifications/Triggers

| Event | Action | Recipients |
|-------|--------|------------|
| Partner submits fiche | Notification "Nouveau partenaire en attente" | Admin |
| Admin approves partner | Notification "Votre fiche est en ligne !" | Partner |
| Admin rejects partner | Notification + motif | Partner |
| New review on partner | Notification "Nouvel avis (X étoiles)" | Partner |
| Review reported | Avis ajouté à la file de modération | Admin |
| Push campaign submitted | Notification "Nouvelle campagne en attente" | Admin |
| Push campaign approved | Notification + campagne envoyée | Partner + Clients ciblés |
| Push campaign rejected | Notification + motif + remboursement crédits | Partner |
| Event upcoming (J-1) | Rappel | Users avec RSVP confirmed |
| Checklist step deadline (si date définie) | Rappel | User |
| New bon plan in user's favorite categories | Notification | Users concernés |

---

## 8. Pages

### Public App (welcometomadrid.com) — Preset: landing

#### Public Pages (no auth required)

| Route | Page | Purpose | From Journey |
|-------|------|---------|--------------|
| `/` | HomePage | Landing page, proposition de valeur, CTA inscription. Auth is in the header (no embedded auth form). No separate login page. | J1 |
| `/quartiers` | NeighborhoodsPage | Liste des 25 quartiers avec filtres | J2 |
| `/quartiers/:id` | NeighborhoodDetailPage | Fiche détaillée d'un quartier | J2 |
| `/services` | ServicesPage | Les 10 catégories de services | J3 |
| `/services/:category` | ServiceCategoryPage | Liste des partenaires d'une catégorie | J3 |
| `/partenaires/:id` | PartnerDetailPage | Fiche détaillée partenaire + avis | J3, J4 |
| `/bons-plans` | BonsPlansPage | Liste des bons plans actifs | J5 |
| `/bons-plans/:id` | BonPlanDetailPage | Détail d'un bon plan | J5 |
| `/evenements` | EventsPage | Calendrier / liste des événements | J6 |
| `/evenements/:id` | EventDetailPage | Détail d'un événement + RSVP | J6 |
| `/mentions-legales` | LegalNoticePage | Mentions légales | — |
| `/confidentialite` | PrivacyPage | Politique de confidentialité | — |
| `/conditions` | TermsPage | CGU | — |

#### Protected Pages (auth required)

| Route | Page | Purpose | From Journey |
|-------|------|---------|--------------|
| `/onboarding` | OnboardingWizardPage | Wizard profil + sélection checklists | J1 |
| `/mon-plan` | MyPlanPage | Dashboard perso : checklists, progression | J1 |
| `/mon-plan/:checklistId` | ChecklistDetailPage | Détail d'une checklist, cocher les étapes | J1 |
| `/mes-favoris` | FavoritesPage | Partenaires et bons plans sauvegardés | J3, J5 |
| `/mes-evenements` | MyEventsPage | Événements auxquels je participe | J6 |
| `/profil` | ProfilePage | Mon profil, modifier mes infos | J1 |

---

### Partners App (partners.w2m.com) — Preset: admin

| Route | Page | Purpose | From Journey |
|-------|------|---------|--------------|
| `/` | HomePage | **Morphing pattern:** landing page with embedded auth form (login/register) when not authenticated. Redirects to `/dashboard` or `/onboarding` when authenticated. No separate login/register pages. | J7 |
| `/onboarding` | PartnerOnboardingPage | Compléter la fiche entreprise | J7 |
| `/dashboard` | DashboardPage | KPIs : vues, clics, avis, crédits | J8 |
| `/ma-fiche` | MyProfilePage | Éditer ma fiche publique | J7 |
| `/ma-fiche/preview` | ProfilePreviewPage | Prévisualiser comme un client | J7 |
| `/avis` | ReviewsPage | Mes avis reçus + répondre | J8 |
| `/bons-plans` | MyBonsPlansPage | CRUD mes bons plans | J9 |
| `/bons-plans/nouveau` | CreateBonPlanPage | Créer un bon plan | J9 |
| `/bons-plans/:id` | EditBonPlanPage | Modifier un bon plan | J9 |
| `/evenements` | MyEventsPage | CRUD mes événements | J9 |
| `/evenements/nouveau` | CreateEventPage | Créer un événement | J9 |
| `/evenements/:id` | EditEventPage | Modifier un événement | J9 |
| `/credits` | CreditsPage | Solde, historique, acheter des crédits | J10 |
| `/boosts` | BoostsPage | Lancer un boost ou une campagne | J10 |
| `/boosts/nouveau` | CreateBoostPage | Formulaire boost/campagne | J10 |
| `/boosts/:id` | BoostDetailPage | Détail d'une campagne (stats, statut) | J10 |
| `/parametres` | SettingsPage | Paramètres du compte | — |

---

### Admin App (admin.w2m.com) — Preset: admin

| Route | Page | Purpose | From Journey |
|-------|------|---------|--------------|
| `/` | HomePage | **Morphing pattern:** login form when not authenticated. Redirects to `/dashboard` when authenticated. No separate login page. | J14 |
| `/dashboard` | DashboardPage | KPIs plateforme | J14 |
| `/partenaires` | PartnersListPage | Liste de tous les partenaires | J11 |
| `/partenaires/validation` | PartnerValidationPage | File d'attente des partenaires à valider | J11 |
| `/partenaires/:id` | PartnerDetailPage | Fiche détaillée + actions (approuver/rejeter/suspendre) | J11 |
| `/utilisateurs` | UsersListPage | Liste des clients | J14 |
| `/utilisateurs/:id` | UserDetailPage | Profil détaillé d'un client | J14 |
| `/avis` | ReviewsListPage | Tous les avis | J12 |
| `/avis/moderation` | ReviewModerationPage | Avis signalés à modérer | J12 |
| `/campagnes` | CampaignsListPage | Toutes les campagnes push | J13 |
| `/campagnes/validation` | CampaignValidationPage | Campagnes push en attente d'approbation | J13 |
| `/campagnes/:id` | CampaignDetailPage | Détail campagne + approve/reject | J13 |
| `/quartiers` | NeighborhoodsListPage | CRUD quartiers | J14 |
| `/quartiers/nouveau` | CreateNeighborhoodPage | Créer un quartier | J14 |
| `/quartiers/:id` | EditNeighborhoodPage | Modifier un quartier | J14 |
| `/checklists` | ChecklistsListPage | CRUD templates de checklists | J14 |
| `/checklists/nouveau` | CreateChecklistPage | Créer un template | J14 |
| `/checklists/:id` | EditChecklistPage | Modifier un template | J14 |
| `/bons-plans` | BonsPlansListPage | Tous les bons plans (partenaires + admin) | J14 |
| `/bons-plans/nouveau` | CreateBonPlanPage | Créer un bon plan éditorial | J14 |
| `/evenements` | EventsListPage | Tous les événements | J14 |
| `/evenements/nouveau` | CreateEventPage | Créer un événement communautaire | J14 |
| `/parametres` | SettingsPage | Paramètres plateforme | — |

---

## 9. Features

| Feature | Needed | Details |
|---------|--------|---------|
| **i18n** | Yes | FR / EN / ES — code en français, traduction plus tard |
| **PWA** | Yes | Public app uniquement (welcometomadrid.com) |
| **Real-time** | No | Pas nécessaire pour MVP — polling ou refresh suffisant |
| **File uploads** | Yes | Partner: logo, photos (max 10). Neighborhoods: images. BonPlans/Events: image |
| **Email notifications** | Yes | Validation partenaire, approbation campagne, rappels events |
| **Push notifications** | Yes | Campagnes push, rappels événements, nouveaux bons plans |
| **Search** | Yes | Partners (par nom, catégorie, zone), Bons Plans (par titre), Events (par titre) |
| **Export (CSV/PDF)** | No | Pas pour MVP |
| **Stripe billing** | Yes | Partners: achat crédits (one-time), subscriptions (à partir de 01/2027) |
| **OAuth** | Yes | Public app: Google + Apple |
| **Deep links** | Yes | WhatsApp + email pre-filled messages |
| **Favorites** | Yes | Public app: sauvegarde locale de partenaires et bons plans |
| **Ratings** | Yes | Reviews sur les partenaires (1-5 étoiles) |

---

## 10. Edge Cases & Error Handling

| Scenario | Handling |
|----------|----------|
| User submits invalid data | Validation côté formulaire (valibot) + feedback inline |
| Network connection lost | Toast "Connexion perdue", retry auto pour les actions critiques |
| Partner submits fiche with missing required fields | Formulaire bloque la soumission, highlight des champs |
| User tries to RSVP event at capacity | Message "Événement complet", bouton RSVP désactivé |
| User tries to review without auth | Le framework gère l'authentification automatiquement, retour à la fiche après |
| User tries to review same partner twice | Message "Vous avez déjà laissé un avis", option de modifier |
| Partner tries boost with insufficient credits | Message "Crédits insuffisants", lien vers achat |
| Admin rejects partner without reason | Champ motif obligatoire |
| Bon plan / event expired | Auto-archivé, non visible dans les listes actives |
| Stripe payment fails | Message d'erreur clair, retry possible |
| Partner subscription expires (post-2027) | Fiche masquée de l'app client, notification partenaire |
| Concurrent review moderation | Last-write-wins (rare, acceptable) |

---

## 11. Design Decisions & Overrides

| Target (Page/Feature) | Override Description | Rationale |
|-----------------------|----------------------|-----------|
| Public App — Navigation | Navigation bottom bar mobile (quartiers, services, bons plans, événements, mon plan) | PWA mobile-first, pas de sidebar |
| Public App — Partner contact | Pas de chat in-app, deep link WhatsApp/email uniquement | Simplicité, pas de coût serveur, usage local espagnol |
| Public App — Browse without auth | Tout le contenu visible sans connexion (quartiers, partenaires, bons plans, events) | Maximiser l'acquisition, auth uniquement pour actions perso |
| Partners App — Fiche builder | UX guidée type wizard multi-étapes, pas un formulaire géant | Meilleure complétion, partenaires pas forcément tech-savvy |
| Push campaigns — Admin gate | Campagnes push = validation admin obligatoire | Protection des users, qualité du contenu envoyé |
| Credits — No subscription required for push | Partenaires peuvent acheter des crédits même sans abonnement (avant 2027) | Monétisation immédiate pendant la période gratuite |

---

## 12. MVP / V2 / V3 Scope

### MVP (Launch)

**Public App:**
- Landing page + auth Google/Apple
- Onboarding wizard + profile-based checklist selection
- 25 fiches quartiers statiques
- Partner directory (10 catégories) + fiches détaillées
- WhatsApp/email deep links avec message pré-rempli + click tracking
- Reviews sur partenaires (create, read, report)
- Bons plans board (liste, détail, favoris)
- Events calendar (liste, détail, RSVP)
- Mon plan (checklists perso, progression, tâches custom)
- Favoris (partenaires, bons plans)
- Notifications (push + email pour rappels et nouveautés)

**Partners App:**
- Auth email + password
- Onboarding wizard pour construire sa fiche
- Dashboard stats (vues, clics, avis)
- CRUD bons plans et événements
- Gestion des avis (voir, répondre)
- Achat de crédits (Stripe)
- Boost liste (self-service) + campagne push (soumission)

**Admin App:**
- Auth email + password + super admin manual
- Dashboard KPIs
- Validation partenaires (pending → approved/rejected)
- Modération avis
- Approbation campagnes push
- CRUD quartiers, checklists, bons plans éditoriaux, événements communautaires
- Liste utilisateurs et partenaires

### V2 (Post-launch, quand traction)

- Groupes / discussions thématiques (familles, étudiants, freelances)
- Comparateur de quartiers avancé (side-by-side)
- Recherche de logements (agrégation ou partenaires)
- Calendrier perso (tâches + events + rendez-vous)
- Devis instantané pour certains services
- Partner: catalogue structuré avec prix/durées/options
- Partner: disponibilités (slots horaires, congés)
- Partner: historique revenus avec export CSV/PDF
- Admin: CMS complet pour quartiers et checklists
- Admin: système de tickets support
- Admin: impersonation (voir app comme un user)
- Abonnements partenaires (Starter/Pro à partir de 01/2027)

### V3 (Différenciation)

- Recommandations intelligentes (partenaires/quartiers basés sur profil)
- Fiches quartiers avancées avec carte interactive (Mapbox)
- Programme de parrainage gamifié
- Segmentation avancée pour push (cohortes, comportement)
- Cross-promo entre partenaires
- Partner: statistiques avancées (taux conversion, temps de réponse)
- Partner: outils marketing (codes promo, campagnes planifiées)
- Partner: sous-comptes multi-utilisateurs
- Admin: KPIs avancés (funnels, cohortes, MRR, churn, LTV)
- Admin: alertes automatiques
- Admin: A/B testing
- Expansion multi-ville (Barcelone, Valence)

---

## 13. Native vs Custom Analysis

### Native (DoNotDev framework handles)

| Feature | Package | Notes |
|---------|---------|-------|
| Entity definitions (SSOT) | `@donotdev/core` | defineEntity for all 12 entities |
| CRUD operations | `@donotdev/crud` | useCrud, useCrudList, EntityList, EntityFormRenderer |
| Auth (Google, Apple, Email) | `@donotdev/auth` | useAuth, MultipleAuthProviders, AuthGuard |
| Stripe billing (credits + subscriptions) | `@donotdev/billing` | useStripeBilling, checkout, portal |
| File uploads (photos, logos) | `@donotdev/crud` | useFileUpload, image/images field types |
| i18n (FR/EN/ES) | `@donotdev/core` | i18next pre-configured |
| PWA | Vite plugin | pre-configured |
| Role-based access | `@donotdev/auth` | PageMeta.auth, entity visibility |
| Layout (admin sidebar, landing) | `@donotdev/ui` | Presets: landing, admin |
| Forms (all entities) | `@donotdev/crud` | EntityFormRenderer auto-generated |
| Lists (all entities) | `@donotdev/crud` | EntityList, EntityCardList |
| Search | `@donotdev/crud` | entity.search.fields |
| Routing + guards | `@donotdev/ui` | useNavigate, AuthGuard, PageMeta |
| Supabase adapter | `@donotdev/supabase` | SupabaseCrudAdapter, migrations, RLS |
| Edge Functions | `@donotdev/functions` | createSupabaseCrudFunctions |

### Custom (we build)

| Feature | Complexity | Notes |
|---------|-----------|-------|
| Onboarding wizard (multi-step) | Medium | Custom UI, profile-based checklist generation logic |
| Checklist progress tracker | Medium | Custom UI for step-by-step with checkboxes, progress bar |
| Neighborhood fiches (static seed) | Low | Seed data + display pages |
| WhatsApp/email deep links | Low | URL construction with i18n message template |
| Click tracking (ContactClick) | Low | Edge function to log clicks |
| Review system (rating widget) | Medium | Star rating component, average calculation |
| Bons Plans board (feed layout) | Low | EntityCardList with date filters |
| Events calendar (list + RSVP) | Medium | Calendar view, RSVP toggle, capacity check |
| Partner fiche builder (wizard) | Medium | Multi-step form for partners to build their page |
| Partner dashboard (stats/charts) | Medium | Aggregated queries, simple charts |
| Credit wallet (balance, history) | Medium | Custom UI + Stripe one-time payments + Edge Function logic |
| Boost system (activation, expiry) | Medium | Edge Function: activate boost, cron for expiry |
| Push campaign system | High | Campaign creation form, admin approval workflow, notification dispatch |
| Admin dashboard (KPIs) | Medium | Aggregated queries, charts |
| Admin validation queues | Low | Filtered EntityList with action buttons |
| Notification system | High | Edge Functions + push service (FCM or Supabase Realtime) |
| Seed data (neighborhoods, checklists) | Low | SQL seed scripts or Edge Function |

---

## Validation Checklist

Before starting Phase 1, ALL must be checked:

### Completeness
- [x] Every user journey has numbered steps
- [x] Every entity has fields, states, permissions defined
- [x] Every business rule is explicit (not implied)
- [x] Every page is linked to a journey
- [x] No "TBD", "TODO", or empty fields

### Clarity
- [x] Can explain app to someone unfamiliar in 2 minutes
- [x] Can trace any page back to a user journey
- [x] Can answer "who can do X to Y?" for any entity/action
- [x] Can answer "what happens when Z fails?" for common scenarios

### User Validation
- [ ] User has reviewed this spec
- [ ] User has confirmed it's complete
- [ ] User has no outstanding questions

---

**All boxes checked? Proceed to Phase 1: SCAFFOLD.**
