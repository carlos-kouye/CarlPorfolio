-- ============================================================================
-- SCRIPT SQL SUPABASE — PORTFOLIO CARLOS KOUYE
-- Copie-colle tout ce script dans Supabase -> SQL Editor -> New Query -> Run
-- ============================================================================

-- 1. Tables du portfolio
CREATE TABLE IF NOT EXISTS public.services (
  id TEXT PRIMARY KEY,
  sort_order INTEGER NOT NULL DEFAULT 1,
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  short_desc TEXT NOT NULL,
  full_desc TEXT NOT NULL DEFAULT '',
  icon TEXT NOT NULL DEFAULT 'code',
  features JSONB NOT NULL DEFAULT '[]'::jsonb,
  technologies JSONB NOT NULL DEFAULT '[]'::jsonb,
  visible BOOLEAN NOT NULL DEFAULT true,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.projects (
  id TEXT PRIMARY KEY,
  service_slug TEXT NOT NULL,
  service_label TEXT NOT NULL,
  sub_category TEXT NOT NULL DEFAULT '',
  title TEXT NOT NULL,
  summary TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  client TEXT NOT NULL DEFAULT '',
  date TEXT NOT NULL DEFAULT '2025',
  duration TEXT NOT NULL DEFAULT '7 jours',
  technologies JSONB NOT NULL DEFAULT '[]'::jsonb,
  challenges JSONB NOT NULL DEFAULT '[]'::jsonb,
  results JSONB NOT NULL DEFAULT '[]'::jsonb,
  image_url TEXT NOT NULL DEFAULT '',
  gallery JSONB NOT NULL DEFAULT '[]'::jsonb,
  live_url TEXT NOT NULL DEFAULT '',
  featured BOOLEAN NOT NULL DEFAULT false,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.articles (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  category TEXT NOT NULL,
  excerpt TEXT NOT NULL,
  content TEXT NOT NULL,
  date TEXT NOT NULL DEFAULT '',
  read_time TEXT NOT NULL DEFAULT '5 min',
  image_url TEXT NOT NULL DEFAULT '',
  featured BOOLEAN NOT NULL DEFAULT false,
  published BOOLEAN NOT NULL DEFAULT true,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.offers (
  id TEXT PRIMARY KEY,
  category TEXT NOT NULL,
  tier TEXT NOT NULL,
  title TEXT NOT NULL,
  price TEXT NOT NULL,
  currency TEXT NOT NULL DEFAULT 'FCFA',
  description TEXT NOT NULL DEFAULT '',
  features JSONB NOT NULL DEFAULT '[]'::jsonb,
  popular BOOLEAN NOT NULL DEFAULT false,
  sort_order INTEGER NOT NULL DEFAULT 1,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.contact_messages (
  id TEXT PRIMARY KEY,
  first_name TEXT NOT NULL,
  last_name TEXT NOT NULL,
  email TEXT NOT NULL,
  requested_service TEXT NOT NULL DEFAULT 'Non précisé',
  budget TEXT NOT NULL DEFAULT 'À discuter',
  message TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'nouveau' CHECK (status IN ('nouveau', 'lu', 'repondu', 'archive')),
  admin_note TEXT NOT NULL DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.site_visits (
  id TEXT PRIMARY KEY,
  path TEXT NOT NULL,
  date_key TEXT NOT NULL,
  device TEXT NOT NULL CHECK (device IN ('desktop', 'mobile', 'tablet')),
  referrer TEXT NOT NULL DEFAULT 'Accès direct',
  session_id TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.newsletter_subscribers (
  id TEXT PRIMARY KEY,
  email TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 2. Activer la sécurité RLS (Row Level Security) sur toutes les tables
ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.articles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.offers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_visits ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.newsletter_subscribers ENABLE ROW LEVEL SECURITY;

-- 2b. Permissions PostgreSQL explicites (indispensable pour éviter "permission denied for table ...")
GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT SELECT ON public.services, public.projects, public.articles, public.offers TO anon, authenticated;
GRANT INSERT ON public.contact_messages, public.site_visits, public.newsletter_subscribers TO anon, authenticated;
GRANT ALL ON public.services, public.projects, public.articles, public.offers, public.contact_messages, public.site_visits, public.newsletter_subscribers TO authenticated;

-- 3. Règles publiques (visiteurs anonymes)
DROP POLICY IF EXISTS "public_read_services" ON public.services;
CREATE POLICY "public_read_services" ON public.services
  FOR SELECT TO anon, authenticated USING (visible = true);

DROP POLICY IF EXISTS "public_read_projects" ON public.projects;
CREATE POLICY "public_read_projects" ON public.projects
  FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "public_read_articles" ON public.articles;
CREATE POLICY "public_read_articles" ON public.articles
  FOR SELECT TO anon, authenticated USING (published = true);

DROP POLICY IF EXISTS "public_read_offers" ON public.offers;
CREATE POLICY "public_read_offers" ON public.offers
  FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "public_insert_contact" ON public.contact_messages;
CREATE POLICY "public_insert_contact" ON public.contact_messages
  FOR INSERT TO anon, authenticated WITH CHECK (status = 'nouveau');

DROP POLICY IF EXISTS "public_insert_visits" ON public.site_visits;
CREATE POLICY "public_insert_visits" ON public.site_visits
  FOR INSERT TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "public_insert_newsletter" ON public.newsletter_subscribers;
CREATE POLICY "public_insert_newsletter" ON public.newsletter_subscribers
  FOR INSERT TO anon, authenticated WITH CHECK (true);

-- 4. Règles Admin (utilisateur connecté dans Supabase Auth)
-- IMPORTANT : Dans Supabase -> Authentication -> Sign In / Providers -> Email,
-- désactive "Enable Signups" (ou crée uniquement ton compte dans Authentication -> Users)
-- pour qu'aucun visiteur ne puisse s'inscrire !
DROP POLICY IF EXISTS "admin_all_services" ON public.services;
CREATE POLICY "admin_all_services" ON public.services
  FOR ALL TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "admin_all_projects" ON public.projects;
CREATE POLICY "admin_all_projects" ON public.projects
  FOR ALL TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "admin_all_articles" ON public.articles;
CREATE POLICY "admin_all_articles" ON public.articles
  FOR ALL TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "admin_all_offers" ON public.offers;
CREATE POLICY "admin_all_offers" ON public.offers
  FOR ALL TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "admin_all_messages" ON public.contact_messages;
CREATE POLICY "admin_all_messages" ON public.contact_messages
  FOR ALL TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "admin_all_visits" ON public.site_visits;
CREATE POLICY "admin_all_visits" ON public.site_visits
  FOR ALL TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "admin_all_newsletter" ON public.newsletter_subscribers;
CREATE POLICY "admin_all_newsletter" ON public.newsletter_subscribers
  FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- 5. Stockage des photos importées depuis l'espace Admin
INSERT INTO storage.buckets (id, name, public)
VALUES ('portfolio-media', 'portfolio-media', true)
ON CONFLICT (id) DO UPDATE SET public = true;

DROP POLICY IF EXISTS "public_read_portfolio_media" ON storage.objects;
CREATE POLICY "public_read_portfolio_media" ON storage.objects
  FOR SELECT TO anon, authenticated USING (bucket_id = 'portfolio-media');

DROP POLICY IF EXISTS "admin_upload_portfolio_media" ON storage.objects;
CREATE POLICY "admin_upload_portfolio_media" ON storage.objects
  FOR INSERT TO authenticated WITH CHECK (bucket_id = 'portfolio-media');

DROP POLICY IF EXISTS "admin_update_portfolio_media" ON storage.objects;
CREATE POLICY "admin_update_portfolio_media" ON storage.objects
  FOR UPDATE TO authenticated USING (bucket_id = 'portfolio-media') WITH CHECK (bucket_id = 'portfolio-media');

DROP POLICY IF EXISTS "admin_delete_portfolio_media" ON storage.objects;
CREATE POLICY "admin_delete_portfolio_media" ON storage.objects
  FOR DELETE TO authenticated USING (bucket_id = 'portfolio-media');
