-- PullTime Community: reazioni (un cuoricino per messaggio e per utente). Supabase > SQL Editor > New query > incolla tutto > Run. Eseguire DOPO carddex-supabase-7.sql. Si può rilanciare senza danni.
create table if not exists public.chat_reacts (
  msg_id bigint not null references public.chat_msgs(id) on delete cascade,
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (msg_id, user_id)
);
alter table public.chat_reacts enable row level security;
drop policy if exists "cr_select" on public.chat_reacts;
drop policy if exists "cr_insert" on public.chat_reacts;
drop policy if exists "cr_delete" on public.chat_reacts;
create policy "cr_select" on public.chat_reacts for select to authenticated using (public.chat_ok(auth.uid()));
create policy "cr_insert" on public.chat_reacts for insert to authenticated with check (user_id = auth.uid() and public.chat_ok(auth.uid()));
create policy "cr_delete" on public.chat_reacts for delete to authenticated using (user_id = auth.uid());
grant select, insert, delete on public.chat_reacts to authenticated;
