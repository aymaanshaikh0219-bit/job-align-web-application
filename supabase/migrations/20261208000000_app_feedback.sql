-- Student feature feedback. Feedback is linked only to the signed-in account ID;
-- do not collect passwords, phone numbers, or other sensitive details here.
create table if not exists public.app_feedback (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  rating smallint not null check (rating between 1 and 5),
  feature text not null check (char_length(feature) between 1 and 80),
  comments text check (comments is null or char_length(comments) <= 1000),
  created_at timestamptz not null default now()
);

alter table public.app_feedback enable row level security;

drop policy if exists "Users can submit their own feedback" on public.app_feedback;
create policy "Users can submit their own feedback"
  on public.app_feedback for insert to authenticated
  with check (auth.uid() = user_id);

drop policy if exists "Users can read their own feedback" on public.app_feedback;
create policy "Users can read their own feedback"
  on public.app_feedback for select to authenticated
  using (auth.uid() = user_id);

grant insert, select on public.app_feedback to authenticated;
