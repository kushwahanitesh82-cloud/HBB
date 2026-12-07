-- HINDUSTAN BIJ BHANDAR — Complete Supabase Schema & RLS Policies
-- Run this SQL in your Supabase SQL Editor when connecting a live Supabase project.

-- 1. Profiles table for Role-Based Access Control (Admin / Editor)
create table if not exists public.profiles (
  id uuid references auth.users on delete cascade primary key,
  email text,
  role text not null default 'viewer' check (role in ('admin', 'editor', 'viewer')),
  created_at timestamptz default now()
);

alter table public.profiles enable row level security;

create policy "Users can view own profile"
  on public.profiles for select
  using (auth.uid() = id);

-- Helper function to check admin/editor role
create or replace function public.is_admin_or_editor()
returns boolean language sql security definer as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role in ('admin', 'editor')
  );
$$;

-- 2. Unified Content Store Table (supports rapid full-bilingual JSONB sync + individual tables)
create table if not exists public.cms_collections (
  key text primary key,
  data jsonb not null,
  updated_at timestamptz default now(),
  updated_by uuid references auth.users
);

alter table public.cms_collections enable row level security;

create policy "Public read cms_collections"
  on public.cms_collections for select
  using (true);

create policy "Admin write cms_collections"
  on public.cms_collections for all
  using (public.is_admin_or_editor())
  with check (public.is_admin_or_editor());

-- 3. Contact Enquiries Table
create table if not exists public.enquiries (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  phone text not null,
  village text,
  topic text,
  message text not null,
  created_at timestamptz default now()
);

alter table public.enquiries enable row level security;

create policy "Anyone can insert enquiry"
  on public.enquiries for insert
  with check (true);

create policy "Admin can read enquiries"
  on public.enquiries for select
  using (public.is_admin_or_editor());

-- 4. Storage Bucket for Admin Image Uploads
insert into storage.buckets (id, name, public)
values ('agriculture-media', 'agriculture-media', true)
on conflict (id) do nothing;

create policy "Public read agriculture-media"
  on storage.objects for select
  using (bucket_id = 'agriculture-media');

create policy "Admin upload agriculture-media"
  on storage.objects for insert
  with check (bucket_id = 'agriculture-media' and public.is_admin_or_editor());
