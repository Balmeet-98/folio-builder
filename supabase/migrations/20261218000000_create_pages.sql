-- FolioPage production schema for modular section-based business pages
-- Adheres to Supabase Postgres best practices (RLS performance subqueries, partial indexes, idempotent constraints)

create table if not exists public.pages (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  slug text not null,
  business_name text not null,
  category text not null default '',
  tagline text not null default '',
  theme text not null default 'sky',
  is_published boolean not null default false,
  section_order jsonb not null default '["hero","about","services","showcase","process","testimonials","faq","contact"]'::jsonb,
  sections jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

do $$
begin
  if not exists (
    select 1 from pg_constraint
    where conname = 'pages_user_id_unique'
      and conrelid = 'public.pages'::regclass
  ) then
    alter table public.pages
      add constraint pages_user_id_unique unique (user_id);
  end if;

  if not exists (
    select 1 from pg_constraint
    where conname = 'pages_slug_unique'
      and conrelid = 'public.pages'::regclass
  ) then
    alter table public.pages
      add constraint pages_slug_unique unique (slug);
  end if;

  if not exists (
    select 1 from pg_constraint
    where conname = 'pages_slug_format_check'
      and conrelid = 'public.pages'::regclass
  ) then
    alter table public.pages
      add constraint pages_slug_format_check check (
        char_length(slug) between 2 and 48
        and slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'
      );
  end if;

  if not exists (
    select 1 from pg_constraint
    where conname = 'pages_slug_reserved_check'
      and conrelid = 'public.pages'::regclass
  ) then
    alter table public.pages
      add constraint pages_slug_reserved_check check (
        slug not in (
          'login',
          'signup',
          'verify-otp',
          'forgot-password',
          'reset-password',
          'dashboard',
          'auth',
          'api',
          'admin',
          'settings',
          'pricing',
          'privacy',
          'terms',
          'favicon.ico'
        )
      );
  end if;

  if not exists (
    select 1 from pg_constraint
    where conname = 'pages_theme_check'
      and conrelid = 'public.pages'::regclass
  ) then
    alter table public.pages
      add constraint pages_theme_check check (
        theme in ('sky', 'sage', 'sand', 'slate')
      );
  end if;
end $$;

-- Partial index for fast public live page resolution by slug
create index if not exists pages_published_slug_idx
  on public.pages (slug)
  where is_published = true;

-- Automatic updated_at timestamp maintenance
create or replace function public.set_pages_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at := timezone('utc', now());
  return new;
end;
$$;

drop trigger if exists trg_pages_updated_at on public.pages;
create trigger trg_pages_updated_at
  before update on public.pages
  for each row
  execute function public.set_pages_updated_at();

-- Enable Row Level Security
alter table public.pages enable row level security;

drop policy if exists pages_select_published_or_own on public.pages;
create policy pages_select_published_or_own
  on public.pages
  for select
  to anon, authenticated
  using (
    is_published = true
    or (select auth.uid()) = user_id
  );

drop policy if exists pages_insert_own on public.pages;
create policy pages_insert_own
  on public.pages
  for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

drop policy if exists pages_update_own on public.pages;
create policy pages_update_own
  on public.pages
  for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

drop policy if exists pages_delete_own on public.pages;
create policy pages_delete_own
  on public.pages
  for delete
  to authenticated
  using ((select auth.uid()) = user_id);

grant select on public.pages to anon, authenticated;
grant insert, update, delete on public.pages to authenticated;
