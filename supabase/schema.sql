create table if not exists public.app_admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table public.app_admins enable row level security;
revoke all on public.app_admins from anon, authenticated;

create or replace function public.is_app_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.app_admins
    where user_id = auth.uid()
  );
$$;

revoke all on function public.is_app_admin() from public;
grant execute on function public.is_app_admin() to authenticated;

create table if not exists public.establishments (
  id uuid primary key default gen_random_uuid(),
  osm_type text,
  osm_id bigint,
  name text not null check (length(trim(name)) > 0),
  brand text,
  address text,
  city text,
  region text,
  country_code text not null default 'BR',
  latitude double precision not null check (latitude between -90 and 90),
  longitude double precision not null check (longitude between -180 and 180),
  active boolean not null default true,
  first_seen_at timestamptz not null default now(),
  last_seen_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check ((osm_type is null) = (osm_id is null))
);

create unique index if not exists establishments_osm_object_idx
  on public.establishments (osm_type, osm_id)
  where osm_type is not null and osm_id is not null;

create index if not exists establishments_location_idx
  on public.establishments (latitude, longitude)
  where active;

create table if not exists public.store_sources (
  id uuid primary key default gen_random_uuid(),
  establishment_id uuid not null references public.establishments (id),
  channel text not null check (channel in (
    'website', 'catalog', 'ecommerce', 'flyer', 'instagram', 'facebook',
    'email', 'whatsapp', 'mobile_app', 'other'
  )),
  source_url text not null check (source_url ~ '^https?://'),
  official_status text not null default 'unverified' check (official_status in (
    'unverified', 'verified', 'not_official'
  )),
  access_mode text not null default 'manual' check (access_mode in (
    'public_page', 'official_api', 'authorized_submission', 'manual'
  )),
  authorization_status text not null default 'not_required' check (authorization_status in (
    'not_required', 'pending', 'granted', 'revoked'
  )),
  enabled boolean not null default true,
  poll_interval_minutes integer check (poll_interval_minutes is null or poll_interval_minutes >= 60),
  last_checked_at timestamptz,
  last_error text,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (establishment_id, channel, source_url)
);

create index if not exists store_sources_enabled_channel_idx
  on public.store_sources (channel, last_checked_at)
  where enabled;

create table if not exists public.collection_runs (
  id uuid primary key default gen_random_uuid(),
  establishment_id uuid references public.establishments (id),
  source_id uuid references public.store_sources (id),
  trigger_type text not null default 'regional_search' check (trigger_type in (
    'regional_search', 'schedule', 'retry', 'manual_admin'
  )),
  status text not null default 'queued' check (status in (
    'queued', 'running', 'succeeded', 'partial', 'failed', 'skipped'
  )),
  started_at timestamptz,
  finished_at timestamptz,
  records_seen integer not null default 0 check (records_seen >= 0),
  candidates_created integer not null default 0 check (candidates_created >= 0),
  error_summary text,
  created_at timestamptz not null default now()
);

create index if not exists collection_runs_status_created_idx
  on public.collection_runs (status, created_at desc);

create table if not exists public.price_candidates (
  id uuid primary key default gen_random_uuid(),
  establishment_id uuid not null references public.establishments (id),
  source_id uuid not null references public.store_sources (id),
  collection_run_id uuid references public.collection_runs (id),
  external_ref text,
  item_id text,
  raw_product_name text not null,
  brand text,
  advertised_price numeric(12, 4) not null check (advertised_price > 0),
  package_quantity numeric(12, 4) check (package_quantity is null or package_quantity > 0),
  package_unit text,
  normalized_price numeric(12, 4) check (normalized_price is null or normalized_price > 0),
  normalized_unit text,
  published_at timestamptz,
  valid_until date,
  source_url text not null check (source_url ~ '^https?://'),
  extraction_method text not null check (extraction_method in (
    'official_api', 'structured_data', 'catalog_parser', 'flyer_ocr',
    'social_api', 'authorized_submission', 'manual'
  )),
  confidence numeric(4, 3) check (confidence is null or confidence between 0 and 1),
  status text not null default 'pending' check (status in (
    'pending', 'verified', 'rejected', 'expired'
  )),
  captured_at timestamptz not null default now(),
  reviewed_at timestamptz,
  created_at timestamptz not null default now()
);

create unique index if not exists price_candidates_source_external_ref_idx
  on public.price_candidates (source_id, external_ref)
  where external_ref is not null;

create index if not exists price_candidates_store_published_idx
  on public.price_candidates (establishment_id, published_at desc);

create index if not exists price_candidates_status_published_idx
  on public.price_candidates (status, published_at desc);

create table if not exists public.offer_records (
  id text primary key,
  item_id text not null,
  price numeric(12, 4) not null check (price > 0),
  store text not null check (length(trim(store)) > 0),
  offer_date date not null,
  valid_until date,
  source_type text not null default 'manual',
  brand text,
  size text,
  price_unit text not null,
  detail text,
  source_url text check (source_url is null or source_url ~ '^https?://'),
  created_at timestamptz not null default now()
);

alter table public.offer_records
  add column if not exists establishment_id uuid references public.establishments (id),
  add column if not exists source_id uuid references public.store_sources (id),
  add column if not exists source_ref text,
  add column if not exists published_at timestamptz,
  add column if not exists captured_at timestamptz not null default now(),
  add column if not exists package_price numeric(12, 4) check (package_price is null or package_price > 0),
  add column if not exists package_quantity numeric(12, 4) check (package_quantity is null or package_quantity > 0),
  add column if not exists package_unit text;

create index if not exists offer_records_item_date_idx
  on public.offer_records (item_id, offer_date desc);

create index if not exists offer_records_establishment_date_idx
  on public.offer_records (establishment_id, offer_date desc);

create unique index if not exists offer_records_source_ref_idx
  on public.offer_records (source_id, source_ref)
  where source_id is not null and source_ref is not null;

alter table public.establishments enable row level security;
grant select on public.establishments to anon, authenticated;
grant select, insert, update on public.establishments to service_role;

drop policy if exists "Anyone can read establishments" on public.establishments;
create policy "Anyone can read establishments"
  on public.establishments for select
  to anon, authenticated
  using (active);

alter table public.store_sources enable row level security;
grant select on public.store_sources to anon, authenticated;
grant select, insert, update on public.store_sources to service_role;

drop policy if exists "Anyone can read enabled public source metadata" on public.store_sources;
create policy "Anyone can read enabled public source metadata"
  on public.store_sources for select
  to anon, authenticated
  using (enabled and authorization_status in ('not_required', 'granted'));

alter table public.collection_runs enable row level security;
revoke all on public.collection_runs from anon, authenticated;
grant select, insert, update on public.collection_runs to service_role;

alter table public.price_candidates enable row level security;
revoke all on public.price_candidates from anon, authenticated;
grant select, insert, update on public.price_candidates to service_role;

alter table public.offer_records enable row level security;
grant select on public.offer_records to anon, authenticated;
grant insert on public.offer_records to authenticated;
grant select, insert on public.offer_records to service_role;

drop policy if exists "Anyone can read public offers" on public.offer_records;
create policy "Anyone can read public offers"
  on public.offer_records for select
  to anon, authenticated
  using (true);

drop policy if exists "Admins can add offers" on public.offer_records;
create policy "Admins can add offers"
  on public.offer_records for insert
  to authenticated
  with check (public.is_app_admin());

-- After creating the administrator in Supabase Auth, add their UUID here in SQL Editor:
-- insert into public.app_admins (user_id) values ('YOUR_AUTH_USER_UUID');
