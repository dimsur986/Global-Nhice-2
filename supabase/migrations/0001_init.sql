-- GLOBAL-NICHE AI — initial schema
-- Jalankan lewat: supabase db push  (lihat docs/SUPABASE_SETUP.md)

create extension if not exists "uuid-ossp";

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  interface_language text default 'id' check (interface_language in ('en','id')),
  theme text default 'system' check (theme in ('light','dark','system')),
  plan text default 'free' check (plan in ('free','starter','pro','agency')),
  created_at timestamptz not null default now()
);

create table if not exists public.niche_analyses (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references auth.users(id) on delete cascade,
  keyword text not null,
  demand_score int not null,
  competition_score int not null,
  monetization_score int not null,
  opportunity_score int not null,
  generated_by text not null default 'rule-based' check (generated_by in ('rule-based','ai')),
  created_at timestamptz not null default now()
);
create index if not exists idx_niche_analyses_user on public.niche_analyses(user_id);

create table if not exists public.content_calendar (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  platform text not null,
  scheduled_date date not null,
  created_at timestamptz not null default now()
);
create index if not exists idx_content_calendar_user on public.content_calendar(user_id);

create table if not exists public.generated_hooks (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references auth.users(id) on delete cascade,
  niche text not null,
  content_language text not null check (content_language in ('en','id')),
  hook_text text not null,
  source text not null check (source in ('ai','demo')),
  created_at timestamptz not null default now()
);
create index if not exists idx_generated_hooks_user on public.generated_hooks(user_id);

create table if not exists public.usage_logs (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references auth.users(id) on delete cascade,
  feature text not null,
  tokens_used int not null default 0,
  created_at timestamptz not null default now()
);
create index if not exists idx_usage_logs_user on public.usage_logs(user_id);
