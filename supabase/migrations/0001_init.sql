-- predictions: one cached row per LinkedIn public identifier
create table if not exists public.predictions (
  id uuid primary key default gen_random_uuid(),
  public_identifier text unique,
  profile jsonb,
  prediction jsonb,
  avatar_url text,
  created_at timestamptz default now()
);

alter table public.predictions enable row level security;

-- Anyone can read predictions (share links work without auth).
drop policy if exists "public read predictions" on public.predictions;
create policy "public read predictions"
  on public.predictions
  for select
  using (true);

-- No insert/update/delete policy => only the service role (edge function) can write,
-- because the service role bypasses RLS entirely.
