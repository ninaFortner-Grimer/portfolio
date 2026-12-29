-- =============================================================================
-- R4T3DJ — THE RATYVERSE
-- Supabase PostgreSQL Schema + Strict Row Level Security (RLS) Policies
-- Run in Supabase SQL Editor to initialize persistent storage & /admin backend.
-- =============================================================================

-- Enable UUID helper
create extension if not exists "pgcrypto";

-- Helper: returns true ONLY when the authenticated user's JWT email matches
-- the configured owner email inside app_admins table.
create table if not exists public.app_admins (
  email text primary key,
  created_at timestamptz not null default now()
);

alter table public.app_admins enable row level security;

-- Lock down app_admins: no public reads or writes. Insert your owner email via SQL Editor:
-- INSERT INTO public.app_admins (email) VALUES ('you@example.com');
create or replace function public.is_ratyverse_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.app_admins a
    where lower(a.email) = lower(coalesce(auth.jwt() ->> 'email', ''))
  );
$$;

-- Updated-at trigger helper
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- 1. Site Settings & About / Profile (singleton id = 'main')
create table if not exists public.site_settings (
  id text primary key default 'main',
  handle text not null default 'R4T3DJ',
  universe_name text not null default 'THE RATYVERSE',
  hero_tagline text not null default 'Some answers are hidden in the questions never asked.',
  hero_intro text not null default '',
  about_headline text not null default '',
  about_body text not null default '',
  research_mindset text not null default '',
  availability_note text not null default '',
  seo_title text not null default 'R4T3DJ — THE RATYVERSE',
  seo_description text not null default '',
  updated_at timestamptz not null default now()
);

-- 2. Academic Timeline (concise 5-year progression)
create table if not exists public.timeline_entries (
  id uuid primary key default gen_random_uuid(),
  sort_order integer not null default 0,
  label text not null,
  cycle text not null,
  status text not null check (status in ('completed', 'current', 'future')),
  specialization text,
  note text,
  updated_at timestamptz not null default now()
);

-- 3. Contact & External Profile Links
create table if not exists public.contact_links (
  id uuid primary key default gen_random_uuid(),
  platform text not null,
  label text not null,
  handle text not null default '',
  url text not null default '',
  description text not null default '',
  is_primary boolean not null default false,
  is_visible boolean not null default true,
  sort_order integer not null default 0,
  updated_at timestamptz not null default now()
);

-- 4. Cybersecurity Achievements
create table if not exists public.achievements (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null default 'milestone',
  date_label text not null default '',
  description text not null default '',
  proof_url text,
  featured boolean not null default false,
  status text not null default 'draft' check (status in ('draft', 'published')),
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 5. Projects & Research
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  category text not null check (category in (
    'personal', 'cybersecurity', 'ctf', 'experiment', 'research', 'creative', 'pfe'
  )),
  summary text not null default '',
  body_markdown text not null default '',
  technologies text[] not null default '{}',
  github_url text,
  demo_url text,
  docs_url text,
  cover_image text,
  gallery_urls text[] not null default '{}',
  project_date text not null default '',
  project_status text not null default 'in-progress' check (project_status in (
    'planning', 'in-progress', 'completed', 'archived'
  )),
  featured boolean not null default false,
  status text not null default 'draft' check (status in ('draft', 'published')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 6. Writeup Categories (editable from /admin)
create table if not exists public.writeup_categories (
  slug text primary key,
  name text not null,
  description text not null default '',
  sort_order integer not null default 0
);

insert into public.writeup_categories (slug, name, description, sort_order) values
  ('web', 'Web', 'HTTP mechanics, auth flows, injection classes, client/server vulnerabilities.', 1),
  ('crypto', 'Cryptography', 'Modern primitives, mathematical assumptions, implementation flaws & PQC.', 2),
  ('osint', 'OSINT', 'Open-source investigation, verification & structured attribution.', 3),
  ('forensics', 'Forensics', 'Packet captures, artifacts, timelines & file system inspection.', 4),
  ('reverse', 'Reverse Engineering', 'Binary inspection, disassembly & control-flow reasoning.', 5),
  ('misc', 'Miscellaneous', 'Hybrid logic challenges, encoding layers & creative puzzles.', 6)
on conflict (slug) do nothing;

-- 7. Writeups Archive (independent flagship publication)
create table if not exists public.writeups (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  platform text not null default '',
  challenge_name text not null default '',
  category text not null default 'web',
  difficulty text not null default 'unrated' check (difficulty in (
    'easy', 'medium', 'hard', 'insane', 'unrated'
  )),
  published_date text not null default '',
  summary text not null default '',
  body_markdown text not null default '',
  cover_image text,
  tags text[] not null default '{}',
  reference_links jsonb not null default '[]'::jsonb,
  featured boolean not null default false,
  status text not null default 'draft' check (status in ('draft', 'published')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Indexes
create index if not exists idx_projects_status on public.projects (status, featured);
create index if not exists idx_writeups_status on public.writeups (status, featured, category);
create index if not exists idx_achievements_status on public.achievements (status, featured);

-- Updated-at triggers
drop trigger if exists trg_site_settings_updated on public.site_settings;
create trigger trg_site_settings_updated before update on public.site_settings for each row execute function public.set_updated_at();

drop trigger if exists trg_timeline_updated on public.timeline_entries;
create trigger trg_timeline_updated before update on public.timeline_entries for each row execute function public.set_updated_at();

drop trigger if exists trg_contact_updated on public.contact_links;
create trigger trg_contact_updated before update on public.contact_links for each row execute function public.set_updated_at();

drop trigger if exists trg_achievements_updated on public.achievements;
create trigger trg_achievements_updated before update on public.achievements for each row execute function public.set_updated_at();

drop trigger if exists trg_projects_updated on public.projects;
create trigger trg_projects_updated before update on public.projects for each row execute function public.set_updated_at();

drop trigger if exists trg_writeups_updated on public.writeups;
create trigger trg_writeups_updated before update on public.writeups for each row execute function public.set_updated_at();

-- Enable RLS on every table
alter table public.site_settings enable row level security;
alter table public.timeline_entries enable row level security;
alter table public.contact_links enable row level security;
alter table public.achievements enable row level security;
alter table public.projects enable row level security;
alter table public.writeup_categories enable row level security;
alter table public.writeups enable row level security;

-- Public READ policies (published / visible data only)
create policy "Public read site_settings" on public.site_settings for select using (true);
create policy "Public read timeline" on public.timeline_entries for select using (true);
create policy "Public read visible contact_links" on public.contact_links for select using (is_visible = true);
create policy "Public read published achievements" on public.achievements for select using (status = 'published');
create policy "Public read published projects" on public.projects for select using (status = 'published');
create policy "Public read writeup_categories" on public.writeup_categories for select using (true);
create policy "Public read published writeups" on public.writeups for select using (status = 'published');

-- Owner FULL ACCESS policies (strictly gated by public.is_ratyverse_admin())
create policy "Admin all site_settings" on public.site_settings for all using (public.is_ratyverse_admin()) with check (public.is_ratyverse_admin());
create policy "Admin all timeline" on public.timeline_entries for all using (public.is_ratyverse_admin()) with check (public.is_ratyverse_admin());
create policy "Admin all contact_links" on public.contact_links for all using (public.is_ratyverse_admin()) with check (public.is_ratyverse_admin());
create policy "Admin all achievements" on public.achievements for all using (public.is_ratyverse_admin()) with check (public.is_ratyverse_admin());
create policy "Admin all projects" on public.projects for all using (public.is_ratyverse_admin()) with check (public.is_ratyverse_admin());
create policy "Admin all writeup_categories" on public.writeup_categories for all using (public.is_ratyverse_admin()) with check (public.is_ratyverse_admin());
create policy "Admin all writeups" on public.writeups for all using (public.is_ratyverse_admin()) with check (public.is_ratyverse_admin());

-- Storage Bucket for safe image uploads
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'ratyverse-media',
  'ratyverse-media',
  true,
  5242880,
  array['image/jpeg', 'image/png', 'image/webp', 'image/avif', 'image/gif']
)
on conflict (id) do nothing;

create policy "Public read media" on storage.objects for select using (bucket_id = 'ratyverse-media');
create policy "Admin upload media" on storage.objects for insert with check (bucket_id = 'ratyverse-media' and public.is_ratyverse_admin());
create policy "Admin update media" on storage.objects for update using (bucket_id = 'ratyverse-media' and public.is_ratyverse_admin());
create policy "Admin delete media" on storage.objects for delete using (bucket_id = 'ratyverse-media' and public.is_ratyverse_admin());

-- Seed exact real 5-year academic timeline (idempotent if table empty)
insert into public.timeline_entries (sort_order, label, cycle, status, specialization, note)
select * from (values
  (1, 'Year 1', 'Preparatory Cycle', 'completed', null, null),
  (2, 'Year 2', 'Preparatory Cycle', 'current', null, null),
  (3, 'Year 3', 'Engineering Cycle', 'future', 'Security', null),
  (4, 'Year 4', 'Engineering Cycle', 'future', 'Security', null),
  (5, 'Year 5', 'Engineering Cycle', 'future', 'Security', null)
) as seed(sort_order, label, cycle, status, specialization, note)
where not exists (select 1 from public.timeline_entries);

-- Seed minimal honest site_settings (no fabricated biography)
insert into public.site_settings (id, handle, universe_name, hero_tagline, hero_intro, about_headline, about_body, research_mindset, availability_note, seo_title, seo_description)
values (
  'main',
  'R4T3DJ',
  'THE RATYVERSE',
  'Some answers are hidden in the questions never asked.',
  'Computer science, cybersecurity, investigation, and creative exploration — gathered inside a quiet corner of deep space.',
  'Curiosity, precision, and the habit of looking twice.',
  'R4T3DJ is a personal digital universe dedicated to understanding how systems behave beneath the surface — from web security and cryptography to software architecture and creative technical exploration.',
  'Prefer first principles over shortcuts. Record open questions alongside what actually worked. Keep building steadily.',
  'Open to technical conversations, collaborations, and interesting questions.',
  'R4T3DJ — THE RATYVERSE',
  'The personal digital universe of R4T3DJ — cybersecurity, computer science, writeups, projects, and research.'
)
on conflict (id) do nothing;
