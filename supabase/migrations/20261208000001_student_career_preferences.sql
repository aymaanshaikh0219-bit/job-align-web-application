-- Add structured study-stream and career-interest fields to student profiles.
alter table public.profiles
  add column if not exists education_stream text,
  add column if not exists career_interests text[] not null default '{}';
