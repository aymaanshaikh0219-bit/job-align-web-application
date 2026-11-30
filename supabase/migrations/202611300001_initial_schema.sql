-- JobAlign initial private, user-owned data schema for Supabase.
-- Run this migration in the Supabase SQL Editor after reviewing it.

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  headline text,
  location text,
  education text,
  experience text,
  preferred_roles text,
  skills text[] not null default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.resumes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  file_name text not null,
  storage_path text not null unique,
  parsed_skills text[] not null default '{}',
  parsed_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists public.saved_jobs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  external_job_id text not null,
  job_data jsonb not null,
  created_at timestamptz not null default now(),
  unique (user_id, external_job_id)
);

create table if not exists public.applications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  external_job_id text,
  job_data jsonb not null default '{}',
  status text not null default 'saved'
    check (status in ('saved','applied','assessment','interview','offer','rejected','withdrawn')),
  applied_at timestamptz,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.resumes enable row level security;
alter table public.saved_jobs enable row level security;
alter table public.applications enable row level security;

-- Make policy creation repeatable if this script has already been partially run.
drop policy if exists "Users can read own profile" on public.profiles;
drop policy if exists "Users can insert own profile" on public.profiles;
drop policy if exists "Users can update own profile" on public.profiles;
drop policy if exists "Users manage own resume records" on public.resumes;
drop policy if exists "Users manage own saved jobs" on public.saved_jobs;
drop policy if exists "Users manage own applications" on public.applications;
drop policy if exists "Users can upload resumes to own folder" on storage.objects;
drop policy if exists "Users can read own resume files" on storage.objects;
drop policy if exists "Users can update own resume files" on storage.objects;
drop policy if exists "Users can delete own resume files" on storage.objects;

create policy "Users can read own profile" on public.profiles
  for select using (auth.uid() = id);
create policy "Users can insert own profile" on public.profiles
  for insert with check (auth.uid() = id);
create policy "Users can update own profile" on public.profiles
  for update using (auth.uid() = id) with check (auth.uid() = id);

create policy "Users manage own resume records" on public.resumes
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users manage own saved jobs" on public.saved_jobs
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users manage own applications" on public.applications
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Create a private bucket. Resume files are never publicly accessible.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('private-resumes', 'private-resumes', false, 5242880, array['application/pdf','application/vnd.openxmlformats-officedocument.wordprocessingml.document','text/plain'])
on conflict (id) do update set public = false, file_size_limit = 5242880;

create policy "Users can upload resumes to own folder"
  on storage.objects for insert to authenticated
  with check (bucket_id = 'private-resumes' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "Users can read own resume files"
  on storage.objects for select to authenticated
  using (bucket_id = 'private-resumes' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "Users can update own resume files"
  on storage.objects for update to authenticated
  using (bucket_id = 'private-resumes' and (storage.foldername(name))[1] = auth.uid()::text)
  with check (bucket_id = 'private-resumes' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "Users can delete own resume files"
  on storage.objects for delete to authenticated
  using (bucket_id = 'private-resumes' and (storage.foldername(name))[1] = auth.uid()::text);
