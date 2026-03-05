-- Auto-generated entity tables (Do not edit by hand; re-run SQL generator.)

CREATE TABLE IF NOT EXISTS "bon_plans" (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  created_by_id uuid,
  updated_by_id uuid,
  status text NOT NULL DEFAULT 'available',
  partner_id text,
  title text,
  description text,
  image text,
  category text,
  valid_from date,
  valid_until date,
  conditions text,
  is_sponsored boolean
);

ALTER TABLE "bon_plans" ALTER COLUMN id SET DEFAULT gen_random_uuid();
ALTER TABLE "bon_plans" ALTER COLUMN created_at SET DEFAULT now();
ALTER TABLE "bon_plans" ALTER COLUMN updated_at SET DEFAULT now();
ALTER TABLE "bon_plans" ALTER COLUMN status SET DEFAULT 'available';

CREATE TABLE IF NOT EXISTS "checklist_templates" (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  created_by_id uuid,
  updated_by_id uuid,
  status text NOT NULL DEFAULT 'available',
  title text,
  description text,
  target_profiles jsonb,
  category text,
  steps jsonb,
  sort_order numeric
);

ALTER TABLE "checklist_templates" ALTER COLUMN id SET DEFAULT gen_random_uuid();
ALTER TABLE "checklist_templates" ALTER COLUMN created_at SET DEFAULT now();
ALTER TABLE "checklist_templates" ALTER COLUMN updated_at SET DEFAULT now();
ALTER TABLE "checklist_templates" ALTER COLUMN status SET DEFAULT 'available';

CREATE TABLE IF NOT EXISTS "contact_clicks" (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  created_by_id uuid,
  updated_by_id uuid,
  status text NOT NULL DEFAULT 'available',
  partner_id text,
  user_id text,
  contact_type text
);

ALTER TABLE "contact_clicks" ALTER COLUMN id SET DEFAULT gen_random_uuid();
ALTER TABLE "contact_clicks" ALTER COLUMN created_at SET DEFAULT now();
ALTER TABLE "contact_clicks" ALTER COLUMN updated_at SET DEFAULT now();
ALTER TABLE "contact_clicks" ALTER COLUMN status SET DEFAULT 'available';

CREATE TABLE IF NOT EXISTS "credit_transactions" (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  created_by_id uuid,
  updated_by_id uuid,
  status text NOT NULL DEFAULT 'available',
  partner_id text,
  type text,
  amount numeric,
  balance_after numeric,
  description text,
  stripe_session_id text,
  push_campaign_id text
);

ALTER TABLE "credit_transactions" ALTER COLUMN id SET DEFAULT gen_random_uuid();
ALTER TABLE "credit_transactions" ALTER COLUMN created_at SET DEFAULT now();
ALTER TABLE "credit_transactions" ALTER COLUMN updated_at SET DEFAULT now();
ALTER TABLE "credit_transactions" ALTER COLUMN status SET DEFAULT 'available';

CREATE TABLE IF NOT EXISTS "events" (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  created_by_id uuid,
  updated_by_id uuid,
  status text NOT NULL DEFAULT 'available',
  partner_id text,
  title text,
  description text,
  image text,
  event_date timestamptz,
  location text,
  event_type text,
  max_capacity numeric,
  rsvp_count numeric
);

ALTER TABLE "events" ALTER COLUMN id SET DEFAULT gen_random_uuid();
ALTER TABLE "events" ALTER COLUMN created_at SET DEFAULT now();
ALTER TABLE "events" ALTER COLUMN updated_at SET DEFAULT now();
ALTER TABLE "events" ALTER COLUMN status SET DEFAULT 'available';

CREATE TABLE IF NOT EXISTS "neighborhoods" (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  created_by_id uuid,
  updated_by_id uuid,
  status text NOT NULL DEFAULT 'available',
  name text,
  zone text,
  description text,
  vibe text,
  rent_min numeric,
  rent_max numeric,
  score_family numeric,
  score_transport numeric,
  score_nightlife numeric,
  score_green numeric,
  amenities jsonb,
  images jsonb,
  sort_order numeric
);

ALTER TABLE "neighborhoods" ALTER COLUMN id SET DEFAULT gen_random_uuid();
ALTER TABLE "neighborhoods" ALTER COLUMN created_at SET DEFAULT now();
ALTER TABLE "neighborhoods" ALTER COLUMN updated_at SET DEFAULT now();
ALTER TABLE "neighborhoods" ALTER COLUMN status SET DEFAULT 'available';

CREATE TABLE IF NOT EXISTS "partners" (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  created_by_id uuid,
  updated_by_id uuid,
  status text NOT NULL DEFAULT 'available',
  user_id text,
  company_name text,
  nif text,
  description text,
  logo text,
  categories jsonb,
  zones jsonb,
  languages jsonb,
  phone text,
  email text,
  whatsapp text,
  website text,
  services jsonb,
  photos jsonb,
  schedule text,
  average_rating numeric,
  review_count numeric,
  total_views numeric,
  total_clicks numeric,
  rejection_reason text,
  subscription_plan text,
  subscription_status text,
  credit_balance numeric,
  boost_active boolean,
  boost_expires_at timestamptz
);

ALTER TABLE "partners" ALTER COLUMN id SET DEFAULT gen_random_uuid();
ALTER TABLE "partners" ALTER COLUMN created_at SET DEFAULT now();
ALTER TABLE "partners" ALTER COLUMN updated_at SET DEFAULT now();
ALTER TABLE "partners" ALTER COLUMN status SET DEFAULT 'available';

CREATE TABLE IF NOT EXISTS "push_campaigns" (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  created_by_id uuid,
  updated_by_id uuid,
  status text NOT NULL DEFAULT 'available',
  partner_id text,
  type text,
  credit_cost numeric,
  message text,
  target_filters jsonb,
  rejection_reason text,
  starts_at timestamptz,
  expires_at timestamptz,
  impressions numeric,
  clicks numeric
);

ALTER TABLE "push_campaigns" ALTER COLUMN id SET DEFAULT gen_random_uuid();
ALTER TABLE "push_campaigns" ALTER COLUMN created_at SET DEFAULT now();
ALTER TABLE "push_campaigns" ALTER COLUMN updated_at SET DEFAULT now();
ALTER TABLE "push_campaigns" ALTER COLUMN status SET DEFAULT 'available';

CREATE TABLE IF NOT EXISTS "reviews" (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  created_by_id uuid,
  updated_by_id uuid,
  status text NOT NULL DEFAULT 'available',
  partner_id text,
  user_id text,
  author_name text,
  rating numeric,
  comment text,
  reported_by jsonb,
  partner_response text,
  partner_response_at timestamptz
);

ALTER TABLE "reviews" ALTER COLUMN id SET DEFAULT gen_random_uuid();
ALTER TABLE "reviews" ALTER COLUMN created_at SET DEFAULT now();
ALTER TABLE "reviews" ALTER COLUMN updated_at SET DEFAULT now();
ALTER TABLE "reviews" ALTER COLUMN status SET DEFAULT 'available';

CREATE TABLE IF NOT EXISTS "rsvps" (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  created_by_id uuid,
  updated_by_id uuid,
  status text NOT NULL DEFAULT 'available',
  event_id text,
  user_id text
);

ALTER TABLE "rsvps" ALTER COLUMN id SET DEFAULT gen_random_uuid();
ALTER TABLE "rsvps" ALTER COLUMN created_at SET DEFAULT now();
ALTER TABLE "rsvps" ALTER COLUMN updated_at SET DEFAULT now();
ALTER TABLE "rsvps" ALTER COLUMN status SET DEFAULT 'available';

CREATE TABLE IF NOT EXISTS "users" (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  created_by_id uuid,
  updated_by_id uuid,
  status text NOT NULL DEFAULT 'available',
  email text,
  display_name text,
  avatar_url text,
  situation text,
  arrival_date date,
  budget_min numeric,
  budget_max numeric,
  work_area text,
  has_children boolean,
  children_ages jsonb,
  has_pets boolean,
  professional_status text,
  onboarding_completed boolean
);

ALTER TABLE "users" ALTER COLUMN id SET DEFAULT gen_random_uuid();
ALTER TABLE "users" ALTER COLUMN created_at SET DEFAULT now();
ALTER TABLE "users" ALTER COLUMN updated_at SET DEFAULT now();
ALTER TABLE "users" ALTER COLUMN status SET DEFAULT 'available';

CREATE TABLE IF NOT EXISTS "user_checklists" (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  created_by_id uuid,
  updated_by_id uuid,
  status text NOT NULL DEFAULT 'available',
  user_id text,
  template_id text,
  title text,
  steps jsonb,
  progress numeric,
  is_custom boolean
);

ALTER TABLE "user_checklists" ALTER COLUMN id SET DEFAULT gen_random_uuid();
ALTER TABLE "user_checklists" ALTER COLUMN created_at SET DEFAULT now();
ALTER TABLE "user_checklists" ALTER COLUMN updated_at SET DEFAULT now();
ALTER TABLE "user_checklists" ALTER COLUMN status SET DEFAULT 'available';

CREATE TABLE IF NOT EXISTS "user_favorites" (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  created_by_id uuid,
  updated_by_id uuid,
  status text NOT NULL DEFAULT 'available',
  user_id text,
  target_type text,
  target_id text
);

ALTER TABLE "user_favorites" ALTER COLUMN id SET DEFAULT gen_random_uuid();
ALTER TABLE "user_favorites" ALTER COLUMN created_at SET DEFAULT now();
ALTER TABLE "user_favorites" ALTER COLUMN updated_at SET DEFAULT now();
ALTER TABLE "user_favorites" ALTER COLUMN status SET DEFAULT 'available';


-- RLS Policies for bon_plans
-- Access rules: read=guest, create=admin, update=admin, delete=admin
ALTER TABLE "bon_plans" ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if they exist (idempotent re-runs)
DROP POLICY IF EXISTS "bon_plans_select" ON "bon_plans";
DROP POLICY IF EXISTS "bon_plans_insert" ON "bon_plans";
DROP POLICY IF EXISTS "bon_plans_update" ON "bon_plans";
DROP POLICY IF EXISTS "bon_plans_delete" ON "bon_plans";

-- Create policies
CREATE POLICY "bon_plans_select" ON "bon_plans"
  FOR SELECT USING ((status NOT IN ('draft', 'deleted') OR (auth.jwt()->'app_metadata'->>'role') IN ('admin', 'super')));

CREATE POLICY "bon_plans_insert" ON "bon_plans"
  FOR INSERT WITH CHECK ((auth.jwt()->'app_metadata'->>'role') IN ('admin', 'super'));

CREATE POLICY "bon_plans_update" ON "bon_plans"
  FOR UPDATE USING ((auth.jwt()->'app_metadata'->>'role') IN ('admin', 'super'));

CREATE POLICY "bon_plans_delete" ON "bon_plans"
  FOR DELETE USING ((auth.jwt()->'app_metadata'->>'role') IN ('admin', 'super'));


-- RLS Policies for checklist_templates
-- Access rules: read=guest, create=super, update=super, delete=super
ALTER TABLE "checklist_templates" ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if they exist (idempotent re-runs)
DROP POLICY IF EXISTS "checklist_templates_select" ON "checklist_templates";
DROP POLICY IF EXISTS "checklist_templates_insert" ON "checklist_templates";
DROP POLICY IF EXISTS "checklist_templates_update" ON "checklist_templates";
DROP POLICY IF EXISTS "checklist_templates_delete" ON "checklist_templates";

-- Create policies
CREATE POLICY "checklist_templates_select" ON "checklist_templates"
  FOR SELECT USING ((status NOT IN ('draft', 'deleted') OR (auth.jwt()->'app_metadata'->>'role') IN ('admin', 'super')));

CREATE POLICY "checklist_templates_insert" ON "checklist_templates"
  FOR INSERT WITH CHECK ((auth.jwt()->'app_metadata'->>'role') = 'super');

CREATE POLICY "checklist_templates_update" ON "checklist_templates"
  FOR UPDATE USING ((auth.jwt()->'app_metadata'->>'role') = 'super');

CREATE POLICY "checklist_templates_delete" ON "checklist_templates"
  FOR DELETE USING ((auth.jwt()->'app_metadata'->>'role') = 'super');


-- RLS Policies for contact_clicks
-- Access rules: read=admin, create=guest, update=super, delete=super
ALTER TABLE "contact_clicks" ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if they exist (idempotent re-runs)
DROP POLICY IF EXISTS "contact_clicks_select" ON "contact_clicks";
DROP POLICY IF EXISTS "contact_clicks_insert" ON "contact_clicks";
DROP POLICY IF EXISTS "contact_clicks_update" ON "contact_clicks";
DROP POLICY IF EXISTS "contact_clicks_delete" ON "contact_clicks";

-- Create policies
CREATE POLICY "contact_clicks_select" ON "contact_clicks"
  FOR SELECT USING ((auth.jwt()->'app_metadata'->>'role') IN ('admin', 'super'));

CREATE POLICY "contact_clicks_insert" ON "contact_clicks"
  FOR INSERT WITH CHECK (true);

CREATE POLICY "contact_clicks_update" ON "contact_clicks"
  FOR UPDATE USING ((auth.jwt()->'app_metadata'->>'role') = 'super');

CREATE POLICY "contact_clicks_delete" ON "contact_clicks"
  FOR DELETE USING ((auth.jwt()->'app_metadata'->>'role') = 'super');


-- RLS Policies for credit_transactions
-- Access rules: read=admin, create=super, update=super, delete=super
ALTER TABLE "credit_transactions" ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if they exist (idempotent re-runs)
DROP POLICY IF EXISTS "credit_transactions_select" ON "credit_transactions";
DROP POLICY IF EXISTS "credit_transactions_insert" ON "credit_transactions";
DROP POLICY IF EXISTS "credit_transactions_update" ON "credit_transactions";
DROP POLICY IF EXISTS "credit_transactions_delete" ON "credit_transactions";

-- Create policies
CREATE POLICY "credit_transactions_select" ON "credit_transactions"
  FOR SELECT USING ((auth.jwt()->'app_metadata'->>'role') IN ('admin', 'super'));

CREATE POLICY "credit_transactions_insert" ON "credit_transactions"
  FOR INSERT WITH CHECK ((auth.jwt()->'app_metadata'->>'role') = 'super');

CREATE POLICY "credit_transactions_update" ON "credit_transactions"
  FOR UPDATE USING ((auth.jwt()->'app_metadata'->>'role') = 'super');

CREATE POLICY "credit_transactions_delete" ON "credit_transactions"
  FOR DELETE USING ((auth.jwt()->'app_metadata'->>'role') = 'super');


-- RLS Policies for events
-- Access rules: read=guest, create=admin, update=admin, delete=admin
ALTER TABLE "events" ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if they exist (idempotent re-runs)
DROP POLICY IF EXISTS "events_select" ON "events";
DROP POLICY IF EXISTS "events_insert" ON "events";
DROP POLICY IF EXISTS "events_update" ON "events";
DROP POLICY IF EXISTS "events_delete" ON "events";

-- Create policies
CREATE POLICY "events_select" ON "events"
  FOR SELECT USING ((status NOT IN ('draft', 'deleted') OR (auth.jwt()->'app_metadata'->>'role') IN ('admin', 'super')));

CREATE POLICY "events_insert" ON "events"
  FOR INSERT WITH CHECK ((auth.jwt()->'app_metadata'->>'role') IN ('admin', 'super'));

CREATE POLICY "events_update" ON "events"
  FOR UPDATE USING ((auth.jwt()->'app_metadata'->>'role') IN ('admin', 'super'));

CREATE POLICY "events_delete" ON "events"
  FOR DELETE USING ((auth.jwt()->'app_metadata'->>'role') IN ('admin', 'super'));


-- RLS Policies for neighborhoods
-- Access rules: read=guest, create=super, update=super, delete=super
ALTER TABLE "neighborhoods" ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if they exist (idempotent re-runs)
DROP POLICY IF EXISTS "neighborhoods_select" ON "neighborhoods";
DROP POLICY IF EXISTS "neighborhoods_insert" ON "neighborhoods";
DROP POLICY IF EXISTS "neighborhoods_update" ON "neighborhoods";
DROP POLICY IF EXISTS "neighborhoods_delete" ON "neighborhoods";

-- Create policies
CREATE POLICY "neighborhoods_select" ON "neighborhoods"
  FOR SELECT USING ((status NOT IN ('draft', 'deleted') OR (auth.jwt()->'app_metadata'->>'role') IN ('admin', 'super')));

CREATE POLICY "neighborhoods_insert" ON "neighborhoods"
  FOR INSERT WITH CHECK ((auth.jwt()->'app_metadata'->>'role') = 'super');

CREATE POLICY "neighborhoods_update" ON "neighborhoods"
  FOR UPDATE USING ((auth.jwt()->'app_metadata'->>'role') = 'super');

CREATE POLICY "neighborhoods_delete" ON "neighborhoods"
  FOR DELETE USING ((auth.jwt()->'app_metadata'->>'role') = 'super');


-- RLS Policies for partners
-- Access rules: read=guest, create=user, update=user, delete=super
ALTER TABLE "partners" ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if they exist (idempotent re-runs)
DROP POLICY IF EXISTS "partners_select" ON "partners";
DROP POLICY IF EXISTS "partners_insert" ON "partners";
DROP POLICY IF EXISTS "partners_update" ON "partners";
DROP POLICY IF EXISTS "partners_delete" ON "partners";

-- Create policies
CREATE POLICY "partners_select" ON "partners"
  FOR SELECT USING ((status NOT IN ('draft', 'deleted') OR (auth.jwt()->'app_metadata'->>'role') IN ('admin', 'super')));

CREATE POLICY "partners_insert" ON "partners"
  FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "partners_update" ON "partners"
  FOR UPDATE USING (auth.uid() IS NOT NULL);

CREATE POLICY "partners_delete" ON "partners"
  FOR DELETE USING ((auth.jwt()->'app_metadata'->>'role') = 'super');


-- RLS Policies for push_campaigns
-- Access rules: read=admin, create=admin, update=admin, delete=super
ALTER TABLE "push_campaigns" ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if they exist (idempotent re-runs)
DROP POLICY IF EXISTS "push_campaigns_select" ON "push_campaigns";
DROP POLICY IF EXISTS "push_campaigns_insert" ON "push_campaigns";
DROP POLICY IF EXISTS "push_campaigns_update" ON "push_campaigns";
DROP POLICY IF EXISTS "push_campaigns_delete" ON "push_campaigns";

-- Create policies
CREATE POLICY "push_campaigns_select" ON "push_campaigns"
  FOR SELECT USING ((auth.jwt()->'app_metadata'->>'role') IN ('admin', 'super'));

CREATE POLICY "push_campaigns_insert" ON "push_campaigns"
  FOR INSERT WITH CHECK ((auth.jwt()->'app_metadata'->>'role') IN ('admin', 'super'));

CREATE POLICY "push_campaigns_update" ON "push_campaigns"
  FOR UPDATE USING ((auth.jwt()->'app_metadata'->>'role') IN ('admin', 'super'));

CREATE POLICY "push_campaigns_delete" ON "push_campaigns"
  FOR DELETE USING ((auth.jwt()->'app_metadata'->>'role') = 'super');


-- RLS Policies for reviews
-- Access rules: read=guest, create=user, update=admin, delete=super
ALTER TABLE "reviews" ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if they exist (idempotent re-runs)
DROP POLICY IF EXISTS "reviews_select" ON "reviews";
DROP POLICY IF EXISTS "reviews_insert" ON "reviews";
DROP POLICY IF EXISTS "reviews_update" ON "reviews";
DROP POLICY IF EXISTS "reviews_delete" ON "reviews";

-- Create policies
CREATE POLICY "reviews_select" ON "reviews"
  FOR SELECT USING ((status NOT IN ('draft', 'deleted') OR (auth.jwt()->'app_metadata'->>'role') IN ('admin', 'super')));

CREATE POLICY "reviews_insert" ON "reviews"
  FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "reviews_update" ON "reviews"
  FOR UPDATE USING ((auth.jwt()->'app_metadata'->>'role') IN ('admin', 'super'));

CREATE POLICY "reviews_delete" ON "reviews"
  FOR DELETE USING ((auth.jwt()->'app_metadata'->>'role') = 'super');


-- RLS Policies for rsvps
-- Access rules: read=user, create=user, update=user, delete=super
ALTER TABLE "rsvps" ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if they exist (idempotent re-runs)
DROP POLICY IF EXISTS "rsvps_select" ON "rsvps";
DROP POLICY IF EXISTS "rsvps_insert" ON "rsvps";
DROP POLICY IF EXISTS "rsvps_update" ON "rsvps";
DROP POLICY IF EXISTS "rsvps_delete" ON "rsvps";

-- Create policies
CREATE POLICY "rsvps_select" ON "rsvps"
  FOR SELECT USING ((auth.uid() IS NOT NULL) AND (status NOT IN ('draft', 'deleted') OR (auth.jwt()->'app_metadata'->>'role') IN ('admin', 'super')));

CREATE POLICY "rsvps_insert" ON "rsvps"
  FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "rsvps_update" ON "rsvps"
  FOR UPDATE USING (auth.uid() IS NOT NULL);

CREATE POLICY "rsvps_delete" ON "rsvps"
  FOR DELETE USING ((auth.jwt()->'app_metadata'->>'role') = 'super');


-- RLS Policies for users
-- Access rules: read=user, create=user, update=user, delete=super
ALTER TABLE "users" ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if they exist (idempotent re-runs)
DROP POLICY IF EXISTS "users_select" ON "users";
DROP POLICY IF EXISTS "users_insert" ON "users";
DROP POLICY IF EXISTS "users_update" ON "users";
DROP POLICY IF EXISTS "users_delete" ON "users";

-- Create policies
CREATE POLICY "users_select" ON "users"
  FOR SELECT USING ((auth.uid() IS NOT NULL) AND (status NOT IN ('draft', 'deleted') OR (auth.jwt()->'app_metadata'->>'role') IN ('admin', 'super')));

CREATE POLICY "users_insert" ON "users"
  FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "users_update" ON "users"
  FOR UPDATE USING (auth.uid() IS NOT NULL);

CREATE POLICY "users_delete" ON "users"
  FOR DELETE USING ((auth.jwt()->'app_metadata'->>'role') = 'super');


-- RLS Policies for user_checklists
-- Access rules: read=user, create=user, update=user, delete=user
ALTER TABLE "user_checklists" ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if they exist (idempotent re-runs)
DROP POLICY IF EXISTS "user_checklists_select" ON "user_checklists";
DROP POLICY IF EXISTS "user_checklists_insert" ON "user_checklists";
DROP POLICY IF EXISTS "user_checklists_update" ON "user_checklists";
DROP POLICY IF EXISTS "user_checklists_delete" ON "user_checklists";

-- Create policies
CREATE POLICY "user_checklists_select" ON "user_checklists"
  FOR SELECT USING ((auth.uid() IS NOT NULL) AND (status NOT IN ('draft', 'deleted') OR (auth.jwt()->'app_metadata'->>'role') IN ('admin', 'super')));

CREATE POLICY "user_checklists_insert" ON "user_checklists"
  FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "user_checklists_update" ON "user_checklists"
  FOR UPDATE USING (auth.uid() IS NOT NULL);

CREATE POLICY "user_checklists_delete" ON "user_checklists"
  FOR DELETE USING (auth.uid() IS NOT NULL);


-- RLS Policies for user_favorites
-- Access rules: read=user, create=user, update=user, delete=user
ALTER TABLE "user_favorites" ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if they exist (idempotent re-runs)
DROP POLICY IF EXISTS "user_favorites_select" ON "user_favorites";
DROP POLICY IF EXISTS "user_favorites_insert" ON "user_favorites";
DROP POLICY IF EXISTS "user_favorites_update" ON "user_favorites";
DROP POLICY IF EXISTS "user_favorites_delete" ON "user_favorites";

-- Create policies
CREATE POLICY "user_favorites_select" ON "user_favorites"
  FOR SELECT USING ((auth.uid() IS NOT NULL) AND (status NOT IN ('draft', 'deleted') OR (auth.jwt()->'app_metadata'->>'role') IN ('admin', 'super')));

CREATE POLICY "user_favorites_insert" ON "user_favorites"
  FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "user_favorites_update" ON "user_favorites"
  FOR UPDATE USING (auth.uid() IS NOT NULL);

CREATE POLICY "user_favorites_delete" ON "user_favorites"
  FOR DELETE USING (auth.uid() IS NOT NULL);

CREATE OR REPLACE FUNCTION set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;


DROP TRIGGER IF EXISTS bon_plans_updated_at ON "bon_plans";
CREATE TRIGGER bon_plans_updated_at
  BEFORE UPDATE ON "bon_plans"
  FOR EACH ROW
  EXECUTE PROCEDURE set_updated_at();


DROP TRIGGER IF EXISTS checklist_templates_updated_at ON "checklist_templates";
CREATE TRIGGER checklist_templates_updated_at
  BEFORE UPDATE ON "checklist_templates"
  FOR EACH ROW
  EXECUTE PROCEDURE set_updated_at();


DROP TRIGGER IF EXISTS contact_clicks_updated_at ON "contact_clicks";
CREATE TRIGGER contact_clicks_updated_at
  BEFORE UPDATE ON "contact_clicks"
  FOR EACH ROW
  EXECUTE PROCEDURE set_updated_at();


DROP TRIGGER IF EXISTS credit_transactions_updated_at ON "credit_transactions";
CREATE TRIGGER credit_transactions_updated_at
  BEFORE UPDATE ON "credit_transactions"
  FOR EACH ROW
  EXECUTE PROCEDURE set_updated_at();


DROP TRIGGER IF EXISTS events_updated_at ON "events";
CREATE TRIGGER events_updated_at
  BEFORE UPDATE ON "events"
  FOR EACH ROW
  EXECUTE PROCEDURE set_updated_at();


DROP TRIGGER IF EXISTS neighborhoods_updated_at ON "neighborhoods";
CREATE TRIGGER neighborhoods_updated_at
  BEFORE UPDATE ON "neighborhoods"
  FOR EACH ROW
  EXECUTE PROCEDURE set_updated_at();


DROP TRIGGER IF EXISTS partners_updated_at ON "partners";
CREATE TRIGGER partners_updated_at
  BEFORE UPDATE ON "partners"
  FOR EACH ROW
  EXECUTE PROCEDURE set_updated_at();


DROP TRIGGER IF EXISTS push_campaigns_updated_at ON "push_campaigns";
CREATE TRIGGER push_campaigns_updated_at
  BEFORE UPDATE ON "push_campaigns"
  FOR EACH ROW
  EXECUTE PROCEDURE set_updated_at();


DROP TRIGGER IF EXISTS reviews_updated_at ON "reviews";
CREATE TRIGGER reviews_updated_at
  BEFORE UPDATE ON "reviews"
  FOR EACH ROW
  EXECUTE PROCEDURE set_updated_at();


DROP TRIGGER IF EXISTS rsvps_updated_at ON "rsvps";
CREATE TRIGGER rsvps_updated_at
  BEFORE UPDATE ON "rsvps"
  FOR EACH ROW
  EXECUTE PROCEDURE set_updated_at();


DROP TRIGGER IF EXISTS users_updated_at ON "users";
CREATE TRIGGER users_updated_at
  BEFORE UPDATE ON "users"
  FOR EACH ROW
  EXECUTE PROCEDURE set_updated_at();


DROP TRIGGER IF EXISTS user_checklists_updated_at ON "user_checklists";
CREATE TRIGGER user_checklists_updated_at
  BEFORE UPDATE ON "user_checklists"
  FOR EACH ROW
  EXECUTE PROCEDURE set_updated_at();


DROP TRIGGER IF EXISTS user_favorites_updated_at ON "user_favorites";
CREATE TRIGGER user_favorites_updated_at
  BEFORE UPDATE ON "user_favorites"
  FOR EACH ROW
  EXECUTE PROCEDURE set_updated_at();
