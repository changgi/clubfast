-- ============================================================================
-- clubfast — 0001 init
-- Shared Supabase project (shipfast-ai · ref oxmahiukcsptjjrufuaz, ap-northeast-2).
-- Every table, function and index uses the `club_` prefix so it stays isolated
-- from the shipfast-ai / dramafast tables in the same database.
-- ============================================================================

create extension if not exists pgcrypto;

-- ----------------------------------------------------------------------------
-- Tables
-- ----------------------------------------------------------------------------

create table if not exists public.club_clubs (
  slug text primary key,
  season_label text not null default '시즌 1',
  phase text not null default 'preorder' check (phase in ('preorder', 'open', 'closed')),
  tone text not null default 'pine' check (tone in ('pine', 'ink', 'sand', 'ember')),
  title jsonb not null,
  summary jsonb not null,
  description jsonb not null,
  host_name text not null,
  host_role jsonb not null,
  host_bio jsonb not null,
  price_krw integer not null default 243000,
  price_usd numeric(10, 2) not null default 169,
  capacity_min integer not null default 7,
  capacity_max integer not null default 15,
  seats_taken integer not null default 0,
  preorder_target integer not null default 20,
  preorder_count integer not null default 0,
  preorder_confirmed_at timestamptz,
  starts_on date,
  schedule jsonb not null,
  location jsonb not null,
  curriculum jsonb not null default '[]'::jsonb,
  outcomes jsonb not null default '[]'::jsonb,
  audience jsonb not null default '[]'::jsonb,
  qa jsonb not null default '[]'::jsonb,
  member_roles jsonb not null default '[]'::jsonb,
  sort integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.club_events (
  slug text primary key,
  kind text not null check (kind in ('oneday', 'member')),
  tone text not null default 'sand' check (tone in ('pine', 'ink', 'sand', 'ember')),
  title jsonb not null,
  summary jsonb not null,
  host_name text not null,
  starts_at timestamptz not null,
  location jsonb not null,
  price_krw integer not null default 39000,
  price_usd numeric(10, 2) not null default 27,
  capacity integer not null default 12,
  seats_taken integer not null default 0,
  sort integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.club_preorders (
  id uuid primary key default gen_random_uuid(),
  club_slug text not null references public.club_clubs (slug) on update cascade on delete cascade,
  email text not null check (position('@' in email) > 1),
  name text,
  source text not null default 'web' check (source in ('web', 'seed')),
  created_at timestamptz not null default now()
);

create unique index if not exists club_preorders_club_email_key on public.club_preorders (club_slug, lower(email));
create index if not exists club_preorders_club_idx on public.club_preorders (club_slug);

create table if not exists public.club_applications (
  id uuid primary key default gen_random_uuid(),
  club_slug text not null references public.club_clubs (slug) on update cascade on delete cascade,
  user_id uuid references auth.users (id) on delete set null,
  name text not null,
  email text not null check (position('@' in email) > 1),
  note text,
  status text not null default 'pending' check (status in ('pending', 'confirmed', 'cancelled')),
  source text not null default 'web' check (source in ('web', 'seed')),
  amount_krw integer not null default 243000,
  created_at timestamptz not null default now(),
  confirmed_at timestamptz
);

create index if not exists club_applications_club_idx on public.club_applications (club_slug);
create index if not exists club_applications_email_idx on public.club_applications (lower(email));

create table if not exists public.club_event_orders (
  id uuid primary key default gen_random_uuid(),
  event_slug text not null references public.club_events (slug) on update cascade on delete cascade,
  user_id uuid references auth.users (id) on delete set null,
  name text not null,
  email text not null check (position('@' in email) > 1),
  status text not null default 'pending' check (status in ('pending', 'confirmed', 'cancelled')),
  source text not null default 'web' check (source in ('web', 'seed')),
  amount_krw integer not null default 39000,
  created_at timestamptz not null default now(),
  confirmed_at timestamptz
);

create index if not exists club_event_orders_event_idx on public.club_event_orders (event_slug);
create index if not exists club_event_orders_email_idx on public.club_event_orders (lower(email));

create table if not exists public.club_hosts (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null check (position('@' in email) > 1),
  topic text not null,
  bio text,
  link text,
  status text not null default 'received' check (status in ('received', 'reviewing', 'accepted', 'declined')),
  created_at timestamptz not null default now()
);

create table if not exists public.club_polar_events (
  event_id text primary key,
  type text not null,
  club_slug text,
  event_slug text,
  processed_at timestamptz not null default now(),
  payload jsonb not null default '{}'::jsonb
);

-- ----------------------------------------------------------------------------
-- Row level security
--   · public read: club_clubs, club_events
--   · own read (signed-in, by JWT email): applications, preorders, event orders
--   · no client write policy anywhere — writes go through service-role routes
-- ----------------------------------------------------------------------------

alter table public.club_clubs enable row level security;
alter table public.club_events enable row level security;
alter table public.club_preorders enable row level security;
alter table public.club_applications enable row level security;
alter table public.club_event_orders enable row level security;
alter table public.club_hosts enable row level security;
alter table public.club_polar_events enable row level security;

drop policy if exists "club_clubs public read" on public.club_clubs;
create policy "club_clubs public read" on public.club_clubs
  for select to anon, authenticated using (true);

drop policy if exists "club_events public read" on public.club_events;
create policy "club_events public read" on public.club_events
  for select to anon, authenticated using (true);

drop policy if exists "club_applications own read" on public.club_applications;
create policy "club_applications own read" on public.club_applications
  for select to authenticated
  using (lower(email) = lower(coalesce(auth.jwt() ->> 'email', '')));

drop policy if exists "club_preorders own read" on public.club_preorders;
create policy "club_preorders own read" on public.club_preorders
  for select to authenticated
  using (lower(email) = lower(coalesce(auth.jwt() ->> 'email', '')));

drop policy if exists "club_event_orders own read" on public.club_event_orders;
create policy "club_event_orders own read" on public.club_event_orders
  for select to authenticated
  using (lower(email) = lower(coalesce(auth.jwt() ->> 'email', '')));

-- ----------------------------------------------------------------------------
-- Triggers — counters and seat reservations
-- ----------------------------------------------------------------------------

create or replace function public.club_preorders_after_insert()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  update public.club_clubs
     set preorder_count = preorder_count + 1,
         preorder_confirmed_at = case
           when preorder_confirmed_at is null and preorder_count + 1 >= preorder_target then now()
           else preorder_confirmed_at
         end
   where slug = new.club_slug;
  return new;
end;
$$;

drop trigger if exists club_preorders_after_insert on public.club_preorders;
create trigger club_preorders_after_insert
  after insert on public.club_preorders
  for each row execute function public.club_preorders_after_insert();

-- A web application holds one seat while pending/confirmed. Seed rows never move the counter.
create or replace function public.club_applications_seats_after_insert()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if new.source = 'web' and new.status in ('pending', 'confirmed') then
    update public.club_clubs set seats_taken = seats_taken + 1 where slug = new.club_slug;
  end if;
  return new;
end;
$$;

drop trigger if exists club_applications_seats_after_insert on public.club_applications;
create trigger club_applications_seats_after_insert
  after insert on public.club_applications
  for each row execute function public.club_applications_seats_after_insert();

create or replace function public.club_applications_seats_after_update()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if new.source = 'web' and old.status in ('pending', 'confirmed') and new.status = 'cancelled' then
    update public.club_clubs
       set seats_taken = greatest(seats_taken - 1, 0)
     where slug = new.club_slug;
  end if;
  return new;
end;
$$;

drop trigger if exists club_applications_seats_after_update on public.club_applications;
create trigger club_applications_seats_after_update
  after update on public.club_applications
  for each row execute function public.club_applications_seats_after_update();

create or replace function public.club_event_orders_seats_after_insert()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if new.source = 'web' and new.status in ('pending', 'confirmed') then
    update public.club_events set seats_taken = seats_taken + 1 where slug = new.event_slug;
  end if;
  return new;
end;
$$;

drop trigger if exists club_event_orders_seats_after_insert on public.club_event_orders;
create trigger club_event_orders_seats_after_insert
  after insert on public.club_event_orders
  for each row execute function public.club_event_orders_seats_after_insert();

create or replace function public.club_event_orders_seats_after_update()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if new.source = 'web' and old.status in ('pending', 'confirmed') and new.status = 'cancelled' then
    update public.club_events
       set seats_taken = greatest(seats_taken - 1, 0)
     where slug = new.event_slug;
  end if;
  return new;
end;
$$;

drop trigger if exists club_event_orders_seats_after_update on public.club_event_orders;
create trigger club_event_orders_seats_after_update
  after update on public.club_event_orders
  for each row execute function public.club_event_orders_seats_after_update();

-- ----------------------------------------------------------------------------
-- RPCs — called by the Next.js server routes with the service role
-- ----------------------------------------------------------------------------

create or replace function public.club_preorder(
  p_slug text,
  p_email text,
  p_name text default null
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_club public.club_clubs%rowtype;
begin
  select * into v_club from public.club_clubs where slug = p_slug for update;
  if not found then
    raise exception 'club_not_found';
  end if;

  insert into public.club_preorders (club_slug, email, name, source)
  values (p_slug, lower(p_email), nullif(p_name, ''), 'web')
  on conflict (club_slug, lower(email)) do nothing;

  select * into v_club from public.club_clubs where slug = p_slug;
  return jsonb_build_object(
    'count', v_club.preorder_count,
    'target', v_club.preorder_target,
    'confirmed', v_club.preorder_confirmed_at is not null
  );
end;
$$;

create or replace function public.club_apply(
  p_slug text,
  p_email text,
  p_name text,
  p_note text default null,
  p_user_id uuid default null
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_club public.club_clubs%rowtype;
  v_id uuid;
  v_left integer;
begin
  select * into v_club from public.club_clubs where slug = p_slug for update;
  if not found then
    raise exception 'club_not_found';
  end if;

  if not (
    v_club.phase = 'open'
    or v_club.preorder_confirmed_at is not null
    or v_club.preorder_count >= v_club.preorder_target
  ) then
    raise exception 'not_open';
  end if;

  if v_club.seats_taken >= v_club.capacity_max then
    raise exception 'sold_out';
  end if;

  insert into public.club_applications (club_slug, user_id, name, email, note, status, source, amount_krw)
  values (p_slug, p_user_id, p_name, lower(p_email), nullif(p_note, ''), 'pending', 'web', v_club.price_krw)
  returning id into v_id;

  select capacity_max - seats_taken into v_left from public.club_clubs where slug = p_slug;
  return jsonb_build_object('id', v_id, 'seats_left', v_left);
end;
$$;

create or replace function public.club_event_order(
  p_slug text,
  p_email text,
  p_name text,
  p_user_id uuid default null
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_event public.club_events%rowtype;
  v_id uuid;
  v_left integer;
begin
  select * into v_event from public.club_events where slug = p_slug for update;
  if not found then
    raise exception 'event_not_found';
  end if;

  if v_event.kind <> 'oneday' then
    raise exception 'not_ticketed';
  end if;

  if v_event.seats_taken >= v_event.capacity then
    raise exception 'sold_out';
  end if;

  insert into public.club_event_orders (event_slug, user_id, name, email, status, source, amount_krw)
  values (p_slug, p_user_id, p_name, lower(p_email), 'pending', 'web', v_event.price_krw)
  returning id into v_id;

  select capacity - seats_taken into v_left from public.club_events where slug = p_slug;
  return jsonb_build_object('id', v_id, 'seats_left', v_left);
end;
$$;

-- Only the service role (Next.js server routes) may call the write RPCs.
revoke all on function public.club_preorder(text, text, text) from public, anon, authenticated;
revoke all on function public.club_apply(text, text, text, text, uuid) from public, anon, authenticated;
revoke all on function public.club_event_order(text, text, text, uuid) from public, anon, authenticated;
grant execute on function public.club_preorder(text, text, text) to service_role;
grant execute on function public.club_apply(text, text, text, text, uuid) to service_role;
grant execute on function public.club_event_order(text, text, text, uuid) to service_role;

-- ----------------------------------------------------------------------------
-- Public "just joined" feed — masked names only, no emails
-- ----------------------------------------------------------------------------

create or replace function public.club_mask_name(p_name text)
returns text
language sql
immutable
as $$
  select case
    when p_name is null or length(p_name) <= 1 then coalesce(p_name, '')
    when length(p_name) = 2 then substr(p_name, 1, 1) || '*'
    else substr(p_name, 1, 1) || repeat('*', length(p_name) - 2) || substr(p_name, length(p_name), 1)
  end;
$$;

create or replace function public.club_recent_applications(p_limit integer default 8)
returns table (display_name text, title jsonb, created_at timestamptz, kind text)
language sql
stable
security definer
set search_path = public
as $$
  select public.club_mask_name(a.name) as display_name, c.title, a.created_at, 'season'::text as kind
    from public.club_applications a
    join public.club_clubs c on c.slug = a.club_slug
   where a.status <> 'cancelled'
  union all
  select public.club_mask_name(o.name) as display_name, e.title, o.created_at, 'oneday'::text as kind
    from public.club_event_orders o
    join public.club_events e on e.slug = o.event_slug
   where o.status <> 'cancelled'
   order by created_at desc
   limit greatest(1, least(coalesce(p_limit, 8), 20));
$$;

revoke all on function public.club_recent_applications(integer) from public;
grant execute on function public.club_recent_applications(integer) to anon, authenticated;

-- RLS helper tables are only reachable through the service role.
revoke all on table public.club_hosts from anon, authenticated;
revoke all on table public.club_polar_events from anon, authenticated;
