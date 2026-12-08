-- Row Level Security — semua tabel yang menyimpan data per-user WAJIB RLS aktif.

alter table public.profiles enable row level security;
alter table public.niche_analyses enable row level security;
alter table public.content_calendar enable row level security;
alter table public.generated_hooks enable row level security;
alter table public.usage_logs enable row level security;

create policy "profiles_select_own" on public.profiles
  for select using (auth.uid() = id);
create policy "profiles_update_own" on public.profiles
  for update using (auth.uid() = id);
create policy "profiles_insert_own" on public.profiles
  for insert with check (auth.uid() = id);

create policy "niche_analyses_crud_own" on public.niche_analyses
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "content_calendar_crud_own" on public.content_calendar
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "generated_hooks_crud_own" on public.generated_hooks
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- usage_logs: user hanya boleh membaca miliknya sendiri; insert dilakukan
-- lewat Edge Function dengan service role (bypass RLS secara terkontrol),
-- bukan langsung dari frontend dengan hak tulis bebas.
create policy "usage_logs_select_own" on public.usage_logs
  for select using (auth.uid() = user_id);
