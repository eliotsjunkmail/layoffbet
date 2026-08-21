-- User acquisition + per-user company views (added after launch).
-- The app degrades gracefully until these tables exist (missing-table = no-op), so applying
-- this migration simply turns the tracking on. Run in the Supabase SQL editor.

-- How each new user (anonymous or registered) first found the site: the external referrer,
-- the URL they landed on, and any UTM campaign tags. One row per user (first-touch kept).
create table if not exists public.user_acquisition (
  user_id      text primary key,
  referrer     text,
  landing_url  text,
  utm_source   text,
  utm_medium   text,
  utm_campaign text,
  created_at   timestamptz not null default now()
);

-- The set of companies each user has viewed. One row per (user_id, company_id); first view kept.
create table if not exists public.user_company_views (
  user_id    text not null,
  company_id text not null,
  created_at timestamptz not null default now(),
  primary key (user_id, company_id)
);

create index if not exists user_company_views_company_idx on public.user_company_views (company_id);
create index if not exists user_acquisition_source_idx on public.user_acquisition (utm_source);
