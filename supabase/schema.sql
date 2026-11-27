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

create index if not exists offer_records_item_date_idx
  on public.offer_records (item_id, offer_date desc);

alter table public.offer_records enable row level security;
grant select on public.offer_records to anon, authenticated;
grant insert on public.offer_records to authenticated;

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
