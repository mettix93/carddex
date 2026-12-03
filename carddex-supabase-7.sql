-- PullTime Community: chat di gruppo (Supabase > SQL Editor > New query > incolla tutto > Run). Eseguire DOPO carddex-supabase-4.sql. Si può rilanciare senza danni.
-- Un solo canale per tutta la community: leggono e scrivono solo i membri approvati. Si tengono gli ultimi 200 messaggi.

create table if not exists public.chat_msgs (
  id bigint generated always as identity primary key,
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  name text not null default '',
  body text not null default '' check (char_length(body) between 1 and 400),
  card text check (card is null or char_length(card) <= 20),
  kind text check (kind is null or kind in ('c','o','e')),
  created_at timestamptz not null default now()
);

alter table public.chat_msgs enable row level security;

-- membro approvato?
create or replace function public.chat_ok(a uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.profiles p where p.user_id = a and p.status = 'approved')
$$;

drop policy if exists "cm_select" on public.chat_msgs;
drop policy if exists "cm_insert" on public.chat_msgs;
drop policy if exists "cm_delete" on public.chat_msgs;
create policy "cm_select" on public.chat_msgs for select to authenticated using (public.chat_ok(auth.uid()));
create policy "cm_insert" on public.chat_msgs for insert to authenticated with check (user_id = auth.uid() and public.chat_ok(auth.uid()));
create policy "cm_delete" on public.chat_msgs for delete to authenticated using (user_id = auth.uid());

grant select, insert, delete on public.chat_msgs to authenticated;

-- il nome lo mette il server (non si può falsificare) e restano solo gli ultimi 200 messaggi
create or replace function public.chat_before() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  new.user_id := auth.uid();
  new.name := coalesce((select p.name from public.profiles p where p.user_id = auth.uid()), '');
  return new;
end $$;

create or replace function public.chat_after() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  delete from public.chat_msgs where id <= new.id - 200;
  return null;
end $$;

drop trigger if exists chat_b on public.chat_msgs;
create trigger chat_b before insert on public.chat_msgs for each row execute function public.chat_before();
drop trigger if exists chat_a on public.chat_msgs;
create trigger chat_a after insert on public.chat_msgs for each row execute function public.chat_after();

-- aggiornamento v590: aggiunge il tipo 'e' (Esibisci) a chi ha già creato la tabella
alter table public.chat_msgs drop constraint if exists chat_msgs_kind_check;
alter table public.chat_msgs add constraint chat_msgs_kind_check check (kind is null or kind in ('c','o','e'));
