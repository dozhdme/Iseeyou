-- ============================================================================
-- IntelLearn — Profils publics (Supabase / PostgreSQL)
-- ----------------------------------------------------------------------------
-- À exécuter UNE SEULE FOIS :
--   Supabase Dashboard → SQL Editor → New query → coller tout ce fichier → Run.
--
-- Ce script crée :
--   1. la table `public_profiles` (profil public + progression agrégée) ;
--   2. les règles RLS : lecture publique uniquement des profils `visibility='public'`,
--      aucune écriture directe pour les rôles anon / authenticated ;
--   3. les fonctions RPC `upsert_public_profile` et `delete_public_profile`,
--      seules voies d'écriture, protégées par un code secret (token) haché en SHA-256.
--
-- Aucune extension n'est nécessaire (gen_random_uuid et sha256 sont natifs).
-- ============================================================================

create table if not exists public.public_profiles (
  id uuid primary key default gen_random_uuid(),
  username text not null unique,
  edit_token_hash text not null,
  display_name text not null default '',
  bio text not null default '',
  avatar_url text,
  banner_url text,
  links jsonb not null default '[]'::jsonb,
  visibility text not null default 'public',
  show_progress boolean not null default true,
  progress jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint public_profiles_username_format check (username ~ '^[a-z0-9][a-z0-9._-]{1,23}$'),
  constraint public_profiles_visibility_check check (visibility in ('public', 'private')),
  constraint public_profiles_display_len check (char_length(display_name) <= 80),
  constraint public_profiles_bio_len check (char_length(bio) <= 600),
  constraint public_profiles_avatar_len check (char_length(coalesce(avatar_url, '')) <= 400000),
  constraint public_profiles_banner_len check (char_length(coalesce(banner_url, '')) <= 900000),
  constraint public_profiles_links_array check (jsonb_typeof(links) = 'array' and jsonb_array_length(links) <= 3),
  constraint public_profiles_progress_object check (jsonb_typeof(progress) = 'object')
);

create index if not exists public_profiles_updated_idx on public.public_profiles (updated_at desc);

-- ----------------------------------------------------------------------------
-- RLS : lecture publique des profils publics uniquement, aucune écriture directe
-- ----------------------------------------------------------------------------
alter table public.public_profiles enable row level security;

drop policy if exists "profils publics lisibles" on public.public_profiles;
create policy "profils publics lisibles"
  on public.public_profiles
  for select
  to anon, authenticated
  using (visibility = 'public');

revoke all on table public.public_profiles from anon, authenticated;
-- Seules les colonnes publiques sont lisibles : edit_token_hash n'est JAMAIS exposé par l'API.
grant select (
  id, username, display_name, bio, avatar_url, banner_url, links,
  visibility, show_progress, progress, created_at, updated_at
) on table public.public_profiles to anon, authenticated;

-- ----------------------------------------------------------------------------
-- Hachage du code secret (SHA-256, natif PostgreSQL 11+)
-- ----------------------------------------------------------------------------
create or replace function public.profile_token_hash(p_token text)
returns text
language sql
immutable
set search_path = ''
as $$
  select encode(sha256(convert_to(coalesce(p_token, ''), 'UTF8')), 'hex');
$$;

revoke all on function public.profile_token_hash(text) from public;
revoke all on function public.profile_token_hash(text) from anon, authenticated;

-- ----------------------------------------------------------------------------
-- Créer ou mettre à jour son profil public (écriture seule via ce RPC)
-- ----------------------------------------------------------------------------
create or replace function public.upsert_public_profile(
  p_username text,
  p_token text,
  p_display_name text default '',
  p_bio text default '',
  p_avatar text default null,
  p_banner text default null,
  p_links jsonb default '[]'::jsonb,
  p_visibility text default 'public',
  p_show_progress boolean default true,
  p_progress jsonb default '{}'::jsonb
)
returns text
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  v_slug text := lower(trim(coalesce(p_username, '')));
  v_hash text;
  v_id uuid;
  v_existing_hash text;
  v_links jsonb := coalesce(p_links, '[]'::jsonb);
  v_progress jsonb := coalesce(p_progress, '{}'::jsonb);
  v_visibility text := case when p_visibility = 'private' then 'private' else 'public' end;
begin
  if v_slug !~ '^[a-z0-9][a-z0-9._-]{1,23}$' then
    raise exception 'invalid_username';
  end if;
  if p_token is null or char_length(p_token) < 24 then
    raise exception 'invalid_token';
  end if;
  if jsonb_typeof(v_links) <> 'array' then
    v_links := '[]'::jsonb;
  end if;
  if jsonb_array_length(v_links) > 3 then
    v_links := (select jsonb_agg(elem) from (select elem from jsonb_array_elements(v_links) as elem limit 3) as t);
  end if;
  if jsonb_typeof(v_progress) <> 'object' then
    v_progress := '{}'::jsonb;
  end if;
  if char_length(coalesce(p_avatar, '')) > 400000 then
    raise exception 'image_too_large';
  end if;
  if char_length(coalesce(p_banner, '')) > 900000 then
    raise exception 'image_too_large';
  end if;

  v_hash := public.profile_token_hash(p_token);

  select id, edit_token_hash
    into v_id, v_existing_hash
    from public.public_profiles
   where username = v_slug;

  if v_id is null then
    insert into public.public_profiles
      (username, edit_token_hash, display_name, bio, avatar_url, banner_url, links, visibility, show_progress, progress)
    values
      (v_slug, v_hash, left(coalesce(p_display_name, ''), 80), left(coalesce(p_bio, ''), 600),
       nullif(p_avatar, ''), nullif(p_banner, ''), v_links, v_visibility, coalesce(p_show_progress, true), v_progress);
  else
    if v_existing_hash <> v_hash then
      raise exception 'slug_taken';
    end if;
    update public.public_profiles
       set display_name = left(coalesce(p_display_name, ''), 80),
           bio = left(coalesce(p_bio, ''), 600),
           avatar_url = nullif(p_avatar, ''),
           banner_url = nullif(p_banner, ''),
           links = v_links,
           visibility = v_visibility,
           show_progress = coalesce(p_show_progress, true),
           progress = v_progress,
           updated_at = now()
     where id = v_id;
  end if;

  return v_slug;
end;
$$;

revoke all on function public.upsert_public_profile(text, text, text, text, text, text, jsonb, text, boolean, jsonb) from public;
grant execute on function public.upsert_public_profile(text, text, text, text, text, text, jsonb, text, boolean, jsonb) to anon, authenticated;

-- ----------------------------------------------------------------------------
-- Supprimer son profil public
-- ----------------------------------------------------------------------------
create or replace function public.delete_public_profile(
  p_username text,
  p_token text
)
returns boolean
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  v_slug text := lower(trim(coalesce(p_username, '')));
  v_id uuid;
  v_existing_hash text;
begin
  if p_token is null or char_length(p_token) < 24 then
    raise exception 'invalid_token';
  end if;

  select id, edit_token_hash
    into v_id, v_existing_hash
    from public.public_profiles
   where username = v_slug;

  if v_id is null then
    return false;
  end if;

  if v_existing_hash <> public.profile_token_hash(p_token) then
    raise exception 'invalid_token';
  end if;

  delete from public.public_profiles where id = v_id;
  return true;
end;
$$;

revoke all on function public.delete_public_profile(text, text) from public;
grant execute on function public.delete_public_profile(text, text) to anon, authenticated;

-- ----------------------------------------------------------------------------
-- Recharger le cache de l'API PostgREST (optionnel, sinon attendre quelques secondes)
-- ----------------------------------------------------------------------------
notify pgrst, 'reload schema';
