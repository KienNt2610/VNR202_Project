-- ============================================================
-- OPERATION TRUTH — Database schema, RLS & policies
-- PostgreSQL / Supabase
-- ============================================================

-- ---------- PROFILES (1:1 with auth.users) ----------
create table if not exists public.profiles (
  id          uuid primary key references auth.users(id) on delete cascade,
  username    text unique not null,
  avatar_url  text,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

-- ---------- SCORES ----------
create table if not exists public.scores (
  id            uuid primary key default gen_random_uuid(),
  user_id       uuid not null references public.profiles(id) on delete cascade,
  history       int  not null default 0,
  investigation int  not null default 0,
  diplomacy     int  not null default 0,
  total         int  generated always as (history + investigation + diplomacy) stored,
  best_speedrun_ms bigint,
  updated_at    timestamptz not null default now(),
  unique (user_id)
);

-- ---------- ACHIEVEMENTS ----------
create table if not exists public.achievements (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null references public.profiles(id) on delete cascade,
  code        text not null,            -- e.g. 'historian','diplomat'
  unlocked_at timestamptz not null default now(),
  unique (user_id, code)
);

-- ---------- EVIDENCE (collected by a user) ----------
create table if not exists public.evidence (
  id           uuid primary key default gen_random_uuid(),
  user_id      uuid not null references public.profiles(id) on delete cascade,
  evidence_id  text not null,           -- references content id e.g. 'e_thochu'
  collected_at timestamptz not null default now(),
  unique (user_id, evidence_id)
);

-- ---------- STORY PROGRESS ----------
create table if not exists public.story_progress (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null references public.profiles(id) on delete cascade,
  chapter_id  text not null,
  node_id     text,
  completed   boolean not null default false,
  updated_at  timestamptz not null default now(),
  unique (user_id, chapter_id)
);

-- ---------- TIMELINE PROGRESS ----------
create table if not exists public.timeline_progress (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null references public.profiles(id) on delete cascade,
  correct     int  not null default 0,
  attempts    int  not null default 0,
  completed   boolean not null default false,
  updated_at  timestamptz not null default now(),
  unique (user_id)
);

-- ---------- FACTCHECK PROGRESS ----------
create table if not exists public.factcheck_progress (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null references public.profiles(id) on delete cascade,
  correct     int  not null default 0,
  mistakes    int  not null default 0,
  completed   boolean not null default false,
  updated_at  timestamptz not null default now(),
  unique (user_id)
);

-- ---------- DEBATE MATCHES ----------
create table if not exists public.debate_matches (
  id          uuid primary key default gen_random_uuid(),
  prompt_id   text not null,
  player_a    uuid references public.profiles(id) on delete set null,
  player_b    uuid references public.profiles(id) on delete set null,
  status      text not null default 'waiting', -- waiting | active | finished
  created_at  timestamptz not null default now()
);

-- ---------- DEBATE RESULTS ----------
create table if not exists public.debate_results (
  id            uuid primary key default gen_random_uuid(),
  match_id      uuid not null references public.debate_matches(id) on delete cascade,
  user_id       uuid not null references public.profiles(id) on delete cascade,
  evidence_ids  text[] not null default '{}',
  accuracy      int not null default 0,
  completeness  int not null default 0,
  logic         int not null default 0,
  score         int not null default 0,
  is_winner     boolean,
  ranking_delta int not null default 0,
  created_at    timestamptz not null default now()
);

-- ---------- updated_at trigger ----------
create or replace function public.touch_updated_at()
returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end; $$;

do $$ declare t text;
begin
  foreach t in array array['profiles','scores','story_progress','timeline_progress','factcheck_progress']
  loop
    execute format('drop trigger if exists trg_touch_%1$s on public.%1$s;', t);
    execute format('create trigger trg_touch_%1$s before update on public.%1$s
                    for each row execute function public.touch_updated_at();', t);
  end loop;
end $$;

-- ---------- new-user bootstrap: create profile + empty score ----------
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, username)
  values (new.id, coalesce(new.raw_user_meta_data->>'username',
                           split_part(new.email, '@', 1),
                           'điều_tra_viên'))
  on conflict (id) do nothing;
  insert into public.scores (user_id) values (new.id) on conflict (user_id) do nothing;
  return new;
end $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ---------- LEADERBOARD VIEW (Top players) ----------
create or replace view public.leaderboard as
  select p.id as user_id, p.username, p.avatar_url,
         s.history, s.investigation, s.diplomacy, s.total,
         s.best_speedrun_ms, s.updated_at
  from public.profiles p
  join public.scores s on s.user_id = p.id
  order by s.total desc, s.updated_at asc;

-- ============================================================
-- ROW LEVEL SECURITY
-- ============================================================
alter table public.profiles            enable row level security;
alter table public.scores              enable row level security;
alter table public.achievements        enable row level security;
alter table public.evidence            enable row level security;
alter table public.story_progress      enable row level security;
alter table public.timeline_progress   enable row level security;
alter table public.factcheck_progress  enable row level security;
alter table public.debate_matches      enable row level security;
alter table public.debate_results      enable row level security;

-- profiles: world-readable (for leaderboard), self-writable
drop policy if exists "profiles read" on public.profiles;
create policy "profiles read" on public.profiles for select using (true);
drop policy if exists "profiles upsert self" on public.profiles;
create policy "profiles upsert self" on public.profiles for insert with check (auth.uid() = id);
drop policy if exists "profiles update self" on public.profiles;
create policy "profiles update self" on public.profiles for update using (auth.uid() = id);

-- scores: world-readable (leaderboard), self-writable
drop policy if exists "scores read" on public.scores;
create policy "scores read" on public.scores for select using (true);
drop policy if exists "scores insert self" on public.scores;
create policy "scores insert self" on public.scores for insert with check (auth.uid() = user_id);
drop policy if exists "scores update self" on public.scores;
create policy "scores update self" on public.scores for update using (auth.uid() = user_id);

-- per-user owned tables: full self CRUD, read own
do $$ declare tbl text;
begin
  foreach tbl in array array['achievements','evidence','story_progress','timeline_progress','factcheck_progress']
  loop
    execute format('drop policy if exists "%1$s self all" on public.%1$s;', tbl);
    execute format('create policy "%1$s self all" on public.%1$s
                    for all using (auth.uid() = user_id) with check (auth.uid() = user_id);', tbl);
  end loop;
end $$;

-- achievements also world-readable (to show on profiles)
drop policy if exists "achievements read" on public.achievements;
create policy "achievements read" on public.achievements for select using (true);

-- debate matches: readable by all authenticated, players may update their match
drop policy if exists "matches read" on public.debate_matches;
create policy "matches read" on public.debate_matches for select using (true);
drop policy if exists "matches insert" on public.debate_matches;
create policy "matches insert" on public.debate_matches for insert with check (auth.uid() = player_a or auth.uid() = player_b);
drop policy if exists "matches update players" on public.debate_matches;
create policy "matches update players" on public.debate_matches for update using (auth.uid() = player_a or auth.uid() = player_b);

drop policy if exists "results read" on public.debate_results;
create policy "results read" on public.debate_results for select using (true);
drop policy if exists "results insert self" on public.debate_results;
create policy "results insert self" on public.debate_results for insert with check (auth.uid() = user_id);

-- ============================================================
-- REALTIME (leaderboard + matchmaking live updates)
-- ============================================================
alter publication supabase_realtime add table public.scores;
alter publication supabase_realtime add table public.debate_matches;
alter publication supabase_realtime add table public.debate_results;
