-- Portal RT 06: autentikasi username + PIN melalui Supabase Auth.
-- PIN TIDAK disimpan di tabel aplikasi. Supabase Auth menyimpan password dalam bentuk hash.
create extension if not exists pgcrypto;
create schema if not exists private;
revoke all on schema private from public, anon, authenticated;

create table if not exists public.portal_accounts (
  id uuid primary key default gen_random_uuid(),
  auth_user_id uuid not null unique references auth.users(id) on delete cascade,
  auth_email text not null unique,
  username text not null unique,
  full_name text not null,
  role text not null check (role in ('warga','ketua_rt','bendahara','admin')),
  no_rumah text,
  active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists private.portal_login_attempts (
  id bigserial primary key,
  subject_hash text not null,
  attempted_at timestamptz not null default now()
);
create index if not exists portal_login_attempts_subject_time_idx
  on private.portal_login_attempts(subject_hash, attempted_at desc);

alter table public.portal_accounts enable row level security;
revoke all on public.portal_accounts from anon, authenticated;
grant all on public.portal_accounts to service_role;
alter table private.portal_login_attempts enable row level security;
-- Tidak ada policy untuk anon/authenticated. Hanya Edge Function memakai service_role.

create or replace function public.consume_portal_login_attempt(p_username text, p_ip text)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_hash text;
  v_count integer;
begin
  delete from private.portal_login_attempts
   where attempted_at < now() - interval '1 day';

  -- Maksimal 5 percobaan per username dan 30 percobaan per alamat IP dalam 15 menit.
  v_hash := encode(extensions.digest('username:' || lower(trim(p_username)), 'sha256'), 'hex');
  select count(*) into v_count from private.portal_login_attempts
   where subject_hash = v_hash and attempted_at > now() - interval '15 minutes';
  if v_count >= 5 then return false; end if;

  v_hash := encode(extensions.digest('ip:' || coalesce(p_ip, 'unknown'), 'sha256'), 'hex');
  select count(*) into v_count from private.portal_login_attempts
   where subject_hash = v_hash and attempted_at > now() - interval '15 minutes';
  if v_count >= 30 then return false; end if;

  insert into private.portal_login_attempts(subject_hash)
  values
    (encode(extensions.digest('username:' || lower(trim(p_username)), 'sha256'), 'hex')),
    (encode(extensions.digest('ip:' || coalesce(p_ip, 'unknown'), 'sha256'), 'hex'));
  return true;
end;
$$;
revoke all on function public.consume_portal_login_attempt(text,text) from public;
grant execute on function public.consume_portal_login_attempt(text,text) to service_role;

create or replace function public.get_my_portal_profile()
returns jsonb
language sql
stable
security definer
set search_path = ''
as $$
  select jsonb_build_object(
    'id', a.id,
    'username', a.username,
    'name', a.full_name,
    'role', a.role,
    'noRumah', a.no_rumah,
    'active', a.active
  )
  from public.portal_accounts a
  where a.auth_user_id = auth.uid() and a.active = true
  limit 1;
$$;
revoke all on function public.get_my_portal_profile() from public;
grant execute on function public.get_my_portal_profile() to authenticated;
