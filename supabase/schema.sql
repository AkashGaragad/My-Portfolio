-- ============================================================
-- Dynamic Portfolio + Private Admin CMS (Supabase PostgreSQL)
-- Run this in Supabase -> SQL Editor -> New query
-- ============================================================

-- 1. About / Profile
create table if not exists public.profiles (
  id uuid primary key default gen_random_uuid(),
  name text,
  headline text,
  bio text,
  location text,
  email text,
  profile_image text,
  resume_url text,
  is_published boolean default true,
  updated_at timestamptz default now()
);

-- 2. Skills
create table if not exists public.skills (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category text,
  proficiency integer default 0 check (proficiency between 0 and 100),
  display_order integer default 0,
  is_published boolean default true,
  created_at timestamptz default now()
);

-- 3. Work Experience
create table if not exists public.experiences (
  id uuid primary key default gen_random_uuid(),
  company text not null,
  job_title text not null,
  description text,
  start_date date,
  end_date date,
  is_current boolean default false,
  display_order integer default 0,
  is_published boolean default true
);

-- 4. Projects
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  image_url text,
  github_url text,
  live_url text,
  technologies text[] default '{}',
  display_order integer default 0,
  is_published boolean default true,
  created_at timestamptz default now()
);

-- 5. Blogs
create table if not exists public.blogs (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text unique not null,
  excerpt text,
  content text,
  cover_image text,
  status text default 'draft' check (status in ('draft', 'published')),
  published_at timestamptz,
  created_at timestamptz default now()
);

-- 6. Gallery
create table if not exists public.gallery (
  id uuid primary key default gen_random_uuid(),
  title text,
  description text,
  image_url text not null,
  category text,
  display_order integer default 0,
  is_published boolean default true,
  created_at timestamptz default now()
);

-- 7. Website Settings
create table if not exists public.site_settings (
  id uuid primary key default gen_random_uuid(),
  setting_key text unique not null,
  setting_value jsonb default '{}'::jsonb,
  updated_at timestamptz default now()
);

-- ============================================================
-- Row Level Security (RLS)
-- ============================================================

alter table public.profiles enable row level security;
alter table public.skills enable row level security;
alter table public.experiences enable row level security;
alter table public.projects enable row level security;
alter table public.blogs enable row level security;
alter table public.gallery enable row level security;
alter table public.site_settings enable row level security;

create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade
);

alter table public.admin_users enable row level security;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.admin_users
    where user_id = (select auth.uid())
  );
$$;

-- Public read policies (published content only)
drop policy if exists "Public read profiles" on public.profiles;
create policy "Public read profiles" on public.profiles for select using (is_published = true);

drop policy if exists "Public read skills" on public.skills;
create policy "Public read skills" on public.skills for select using (is_published = true);

drop policy if exists "Public read experiences" on public.experiences;
create policy "Public read experiences" on public.experiences for select using (is_published = true);

drop policy if exists "Public read projects" on public.projects;
create policy "Public read projects" on public.projects for select using (is_published = true);

drop policy if exists "Public read blogs" on public.blogs;
create policy "Public read blogs" on public.blogs for select using (status = 'published');

drop policy if exists "Public read gallery" on public.gallery;
create policy "Public read gallery" on public.gallery for select using (is_published = true);

drop policy if exists "Public read settings" on public.site_settings;
create policy "Public read settings" on public.site_settings for select using (true);

-- Admin full-management policies
drop policy if exists "Admin manage profiles" on public.profiles;
create policy "Admin manage profiles" on public.profiles for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Admin manage skills" on public.skills;
create policy "Admin manage skills" on public.skills for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Admin manage experiences" on public.experiences;
create policy "Admin manage experiences" on public.experiences for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Admin manage projects" on public.projects;
create policy "Admin manage projects" on public.projects for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Admin manage blogs" on public.blogs;
create policy "Admin manage blogs" on public.blogs for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Admin manage gallery" on public.gallery;
create policy "Admin manage gallery" on public.gallery for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Admin manage settings" on public.site_settings;
create policy "Admin manage settings" on public.site_settings for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Admin read own record" on public.admin_users;
create policy "Admin read own record" on public.admin_users for select to authenticated using (user_id = (select auth.uid()));

-- ============================================================
-- Storage Buckets Policies (Create 'portfolio-images' & 'portfolio-files' as Public buckets first)
-- ============================================================

drop policy if exists "Public view portfolio images" on storage.objects;
create policy "Public view portfolio images"
  on storage.objects for select
  to anon, authenticated
  using (bucket_id in ('portfolio-images', 'portfolio-files'));

drop policy if exists "Admin upload portfolio media" on storage.objects;
create policy "Admin upload portfolio media"
  on storage.objects for insert
  to authenticated
  with check (bucket_id in ('portfolio-images', 'portfolio-files') and public.is_admin());

drop policy if exists "Admin update portfolio media" on storage.objects;
create policy "Admin update portfolio media"
  on storage.objects for update
  to authenticated
  using (bucket_id in ('portfolio-images', 'portfolio-files') and public.is_admin())
  with check (bucket_id in ('portfolio-images', 'portfolio-files') and public.is_admin());

drop policy if exists "Admin delete portfolio media" on storage.objects;
create policy "Admin delete portfolio media"
  on storage.objects for delete
  to authenticated
  using (bucket_id in ('portfolio-images', 'portfolio-files') and public.is_admin());

-- ============================================================
-- Authorize your admin user (replace email after creating user in Supabase Auth)
-- ============================================================
-- insert into public.admin_users (user_id)
-- select id from auth.users where email = 'YOUR_EMAIL@example.com';
