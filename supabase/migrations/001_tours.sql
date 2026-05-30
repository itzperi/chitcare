-- Peri tours schema
create extension if not exists "pgcrypto";

create type tour_status as enum ('processing', 'ready', 'failed');

create table if not exists public.tours (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  status tour_status not null default 'processing',
  is_public boolean not null default true,
  floor_plan_path text,
  floor_plan_url text,
  parsed_plan jsonb,
  scene_json jsonb,
  metadata jsonb default '{}'::jsonb,
  error_message text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists tours_slug_idx on public.tours (slug);
create index if not exists tours_status_idx on public.tours (status);

alter table public.tours enable row level security;

-- Public read for published tours
create policy "Public can read ready tours"
  on public.tours for select
  using (is_public = true and status = 'ready');

-- Service role handles inserts/updates via API routes

-- Storage bucket for floor plans (create in Supabase dashboard or via API)
-- insert into storage.buckets (id, name, public) values ('plans', 'plans', false);
