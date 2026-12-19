-- AMAN X initial schema
-- Run once in the Supabase SQL editor (free plan is enough).
-- Public visitors can submit service requests and contact messages,
-- and can read products marked public. They cannot read requests,
-- messages, or technicians.
--
-- To re-run on an empty reset, uncomment this block first:
-- drop function if exists public.submit_service_request(text, text, text, text, text, text, text, text, text);
-- drop function if exists public.submit_contact_message(text, text, text, text, text);
-- drop function if exists public.prepare_service_request();
-- drop table if exists public.service_requests;
-- drop table if exists public.contact_messages;
-- drop table if exists public.products;
-- drop table if exists public.technicians;

create extension if not exists pgcrypto;

create table public.technicians (
  id uuid primary key default gen_random_uuid(),
  display_name text not null,
  specialties text[] not null,
  is_available boolean not null default true,
  is_sample boolean not null default false,
  phone text,
  coverage_note text,
  last_assigned_at timestamptz,
  created_at timestamptz not null default now(),
  constraint technicians_name_len check (char_length(display_name) between 2 and 120),
  constraint technicians_specialties_chk check (
    cardinality(specialties) >= 1
    and specialties <@ array['home', 'projects', 'companies', 'technical_support']::text[]
  ),
  constraint technicians_phone_chk check (phone is null or phone ~ '^\+?[0-9]{8,15}$'),
  constraint technicians_coverage_len check (coverage_note is null or char_length(coverage_note) <= 300)
);

comment on table public.technicians is
  'Internal technician roster. Not readable by public visitors. Names here are operational, not a public directory.';

create table public.service_requests (
  id uuid primary key default gen_random_uuid(),
  reference_code text not null unique,
  customer_name text not null,
  phone text not null,
  email text,
  service_type text not null,
  issue_type text,
  description text not null,
  area text not null,
  preferred_time text,
  location_note text,
  status text not null default 'new',
  assigned_technician_id uuid references public.technicians (id) on delete set null,
  created_at timestamptz not null default now(),
  constraint service_requests_name_len check (char_length(customer_name) between 2 and 120),
  constraint service_requests_phone_chk check (phone ~ '^\+?[0-9]{8,15}$'),
  constraint service_requests_email_chk check (
    email is null or (
      char_length(email) <= 160
      and email ~ '^[^@[:space:]]+@[^@[:space:]]+\.[^@[:space:]]+$'
    )
  ),
  constraint service_requests_service_chk check (
    service_type in ('home', 'projects', 'companies', 'technical_support')
  ),
  constraint service_requests_issue_chk check (
    issue_type is null or issue_type in ('internet_network', 'connection', 'device_setup', 'other')
  ),
  constraint service_requests_description_len check (char_length(description) between 10 and 2000),
  constraint service_requests_area_len check (char_length(area) between 2 and 160),
  constraint service_requests_time_len check (preferred_time is null or char_length(preferred_time) <= 160),
  constraint service_requests_location_len check (location_note is null or char_length(location_note) <= 300),
  constraint service_requests_status_chk check (
    status in ('new', 'assigned', 'in_progress', 'done', 'cancelled')
  )
);

comment on table public.service_requests is
  'Customer service requests. Public visitors insert through submit_service_request only.';

create index service_requests_created_at_idx
  on public.service_requests (created_at desc);

create index technicians_available_idx
  on public.technicians (is_available, last_assigned_at, created_at);

create index technicians_specialties_idx
  on public.technicians using gin (specialties);

create table public.products (
  id uuid primary key default gen_random_uuid(),
  name_ar text not null,
  name_en text not null,
  description_ar text not null,
  description_en text not null,
  category text not null,
  price_amount numeric(12, 2),
  currency_code text,
  is_public boolean not null default true,
  is_sample boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  constraint products_name_ar_len check (char_length(name_ar) between 2 and 160),
  constraint products_name_en_len check (char_length(name_en) between 2 and 160),
  constraint products_description_ar_len check (char_length(description_ar) between 2 and 2000),
  constraint products_description_en_len check (char_length(description_en) between 2 and 2000),
  constraint products_category_len check (char_length(category) between 2 and 40),
  constraint products_price_chk check (price_amount is null or price_amount >= 0),
  constraint products_currency_chk check (
    currency_code is null or currency_code ~ '^[A-Z]{3}$'
  )
);

comment on table public.products is
  'Store products. Public visitors can read rows where is_public is true. Leave price_amount null until the owner sets a real price.';

create index products_public_sort_idx
  on public.products (is_public, sort_order);

create table public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text,
  email text,
  subject text not null,
  message text not null,
  created_at timestamptz not null default now(),
  constraint contact_messages_name_len check (char_length(name) between 2 and 120),
  constraint contact_messages_phone_chk check (phone is null or phone ~ '^\+?[0-9]{8,15}$'),
  constraint contact_messages_email_chk check (
    email is null or (
      char_length(email) <= 160
      and email ~ '^[^@[:space:]]+@[^@[:space:]]+\.[^@[:space:]]+$'
    )
  ),
  constraint contact_messages_channel_chk check (phone is not null or email is not null),
  constraint contact_messages_subject_len check (char_length(subject) between 2 and 160),
  constraint contact_messages_message_len check (char_length(message) between 10 and 2000)
);

comment on table public.contact_messages is
  'Contact form messages. Public visitors insert through submit_contact_message only.';

create index contact_messages_created_at_idx
  on public.contact_messages (created_at desc);

alter table public.technicians enable row level security;
alter table public.service_requests enable row level security;
alter table public.products enable row level security;
alter table public.contact_messages enable row level security;

revoke all on table public.technicians from public, anon, authenticated;
revoke all on table public.service_requests from public, anon, authenticated;
revoke all on table public.contact_messages from public, anon, authenticated;
revoke all on table public.products from public, anon, authenticated;

grant select on table public.products to anon, authenticated;

create policy "public can read public products"
  on public.products
  for select
  to anon, authenticated
  using (is_public = true);

-- No policies on technicians, service_requests, or contact_messages:
-- anon and authenticated cannot select, insert, update, or delete those tables.
-- Writes go through the security definer functions below.

create or replace function public.prepare_service_request()
returns trigger
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
  tech_id uuid;
begin
  if new.id is null then
    new.id := gen_random_uuid();
  end if;

  if new.reference_code is null or btrim(new.reference_code) = '' then
    new.reference_code := 'AX-' || upper(substr(replace(new.id::text, '-', ''), 1, 10));
  end if;

  if new.status is null or btrim(new.status) = '' then
    new.status := 'new';
  end if;

  if new.assigned_technician_id is null and new.status = 'new' then
    select t.id
      into tech_id
    from public.technicians t
    where t.is_available = true
      and new.service_type = any (t.specialties)
    order by t.last_assigned_at nulls first, t.created_at, t.id
    limit 1
    for update;

    if tech_id is not null then
      new.assigned_technician_id := tech_id;
      new.status := 'assigned';
      update public.technicians
        set last_assigned_at = now()
      where id = tech_id;
    end if;
  end if;

  return new;
end;
$$;

create trigger prepare_service_request_trg
  before insert on public.service_requests
  for each row
  execute function public.prepare_service_request();

create or replace function public.submit_service_request(
  customer_name text,
  phone text,
  email text,
  service_type text,
  issue_type text,
  description text,
  area text,
  preferred_time text,
  location_note text
)
returns jsonb
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
  clean_name text := btrim(coalesce(customer_name, ''));
  clean_phone text := btrim(coalesce(phone, ''));
  clean_email text := nullif(btrim(coalesce(email, '')), '');
  clean_issue text := nullif(btrim(coalesce(issue_type, '')), '');
  clean_description text := btrim(coalesce(description, ''));
  clean_area text := btrim(coalesce(area, ''));
  clean_time text := nullif(btrim(coalesce(preferred_time, '')), '');
  clean_location text := nullif(btrim(coalesce(location_note, '')), '');
  ref text;
  new_status text;
begin
  clean_phone := translate(clean_phone, '٠١٢٣٤٥٦٧٨٩۰۱۲۳۴۵۶۷۸۹', '01234567890123456789');
  clean_phone := regexp_replace(clean_phone, '[[:space:]\-()]+', '', 'g');
  clean_phone := replace(replace(replace(clean_phone, 'ـ', ''), chr(8206), ''), chr(8207), '');

  if char_length(clean_name) < 2 or char_length(clean_name) > 120 then
    raise exception 'invalid customer_name' using errcode = '22023';
  end if;

  if clean_phone !~ '^\+?[0-9]{8,15}$' then
    raise exception 'invalid phone' using errcode = '22023';
  end if;

  if clean_email is not null and (
    char_length(clean_email) > 160
    or clean_email !~ '^[^@[:space:]]+@[^@[:space:]]+\.[^@[:space:]]+$'
  ) then
    raise exception 'invalid email' using errcode = '22023';
  end if;

  if service_type not in ('home', 'projects', 'companies', 'technical_support') then
    raise exception 'invalid service_type' using errcode = '22023';
  end if;

  if clean_issue is not null and clean_issue not in ('internet_network', 'connection', 'device_setup', 'other') then
    raise exception 'invalid issue_type' using errcode = '22023';
  end if;

  if service_type = 'technical_support' and clean_issue is null then
    raise exception 'invalid issue_type' using errcode = '22023';
  end if;

  if char_length(clean_description) < 10 or char_length(clean_description) > 2000 then
    raise exception 'invalid description' using errcode = '22023';
  end if;

  if char_length(clean_area) < 2 or char_length(clean_area) > 160 then
    raise exception 'invalid area' using errcode = '22023';
  end if;

  if clean_time is not null and char_length(clean_time) > 160 then
    raise exception 'invalid preferred_time' using errcode = '22023';
  end if;

  if clean_location is not null and char_length(clean_location) > 300 then
    raise exception 'invalid location' using errcode = '22023';
  end if;

  insert into public.service_requests (
    customer_name,
    phone,
    email,
    service_type,
    issue_type,
    description,
    area,
    preferred_time,
    location_note
  ) values (
    clean_name,
    clean_phone,
    clean_email,
    service_type,
    clean_issue,
    clean_description,
    clean_area,
    clean_time,
    clean_location
  )
  returning reference_code, status into ref, new_status;

  return jsonb_build_object(
    'ok', true,
    'reference_code', ref,
    'status', new_status
  );
end;
$$;

create or replace function public.submit_contact_message(
  name text,
  phone text,
  email text,
  subject text,
  message text
)
returns jsonb
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
  clean_name text := btrim(coalesce(name, ''));
  clean_phone text := nullif(btrim(coalesce(phone, '')), '');
  clean_email text := nullif(btrim(coalesce(email, '')), '');
  clean_subject text := btrim(coalesce(subject, ''));
  clean_message text := btrim(coalesce(message, ''));
begin
  if clean_phone is not null then
    clean_phone := translate(clean_phone, '٠١٢٣٤٥٦٧٨٩۰۱۲۳۴۵۶۷۸۹', '01234567890123456789');
    clean_phone := regexp_replace(clean_phone, '[[:space:]\-()]+', '', 'g');
    clean_phone := replace(replace(replace(clean_phone, 'ـ', ''), chr(8206), ''), chr(8207), '');
    if clean_phone !~ '^\+?[0-9]{8,15}$' then
      raise exception 'invalid phone' using errcode = '22023';
    end if;
  end if;

  if clean_email is not null and (
    char_length(clean_email) > 160
    or clean_email !~ '^[^@[:space:]]+@[^@[:space:]]+\.[^@[:space:]]+$'
  ) then
    raise exception 'invalid email' using errcode = '22023';
  end if;

  if clean_phone is null and clean_email is null then
    raise exception 'invalid contact' using errcode = '22023';
  end if;

  if char_length(clean_name) < 2 or char_length(clean_name) > 120 then
    raise exception 'invalid name' using errcode = '22023';
  end if;

  if char_length(clean_subject) < 2 or char_length(clean_subject) > 160 then
    raise exception 'invalid subject' using errcode = '22023';
  end if;

  if char_length(clean_message) < 10 or char_length(clean_message) > 2000 then
    raise exception 'invalid message' using errcode = '22023';
  end if;

  insert into public.contact_messages (name, phone, email, subject, message)
  values (clean_name, clean_phone, clean_email, clean_subject, clean_message);

  return jsonb_build_object('ok', true);
end;
$$;

revoke all on function public.prepare_service_request() from public;
revoke all on function public.submit_service_request(text, text, text, text, text, text, text, text, text) from public;
revoke all on function public.submit_contact_message(text, text, text, text, text) from public;

do $$
declare
  role_name text;
begin
  execute format('grant execute on function public.prepare_service_request() to %I', current_user);

  foreach role_name in array array['anon', 'authenticated', 'service_role']
  loop
    if exists (select 1 from pg_roles where rolname = role_name) then
      execute format(
        'grant execute on function public.submit_service_request(text, text, text, text, text, text, text, text, text) to %I',
        role_name
      );
      execute format(
        'grant execute on function public.submit_contact_message(text, text, text, text, text) to %I',
        role_name
      );
    end if;
  end loop;

  if exists (select 1 from pg_roles where rolname = 'service_role') then
    grant all on table public.technicians to service_role;
    grant all on table public.service_requests to service_role;
    grant all on table public.products to service_role;
    grant all on table public.contact_messages to service_role;
    grant execute on function public.prepare_service_request() to service_role;
  end if;
end;
$$;
