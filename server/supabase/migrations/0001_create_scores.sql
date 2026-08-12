create table if not exists public.scores (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 3),
  tag text not null default 'You',
  ms integer not null check (ms >= 100 and ms <= 5000),
  created_at timestamptz not null default now()
);

create index if not exists scores_ms_idx on public.scores (ms asc);

alter table public.scores enable row level security;

-- The API only ever talks to Supabase with the service-role key (which bypasses RLS),
-- so no client-facing policies are defined here on purpose.
