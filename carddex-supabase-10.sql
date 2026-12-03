-- PullTime Community: copia del codice di accesso leggibile solo dall'admin (per ridarlo a chi lo perde). Supabase > SQL Editor > Run. Si può rilanciare senza danni.
create table if not exists public.profile_secrets (
  user_id uuid primary key references auth.users(id) on delete cascade,
  code text not null check (char_length(code) between 8 and 40),
  updated_at timestamptz not null default now()
);
alter table public.profile_secrets enable row level security;
drop policy if exists "ps_select" on public.profile_secrets;
drop policy if exists "ps_insert" on public.profile_secrets;
drop policy if exists "ps_update" on public.profile_secrets;
create policy "ps_select" on public.profile_secrets for select to authenticated using (user_id = auth.uid() or public.is_admin(auth.uid()));
create policy "ps_insert" on public.profile_secrets for insert to authenticated with check (user_id = auth.uid());
create policy "ps_update" on public.profile_secrets for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
grant select, insert, update on public.profile_secrets to authenticated;
