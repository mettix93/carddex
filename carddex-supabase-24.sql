-- PullTime: Sfida a squadre (Supabase > SQL Editor > New query > incolla tutto > Run). Si può rilanciare senza danni.
-- Solo tabelle e funzioni NUOVE: l'App attuale non le usa e non viene toccata.
-- Regole: 24 h per accettare, 10 h di voto (+2 h una sola volta in caso di pareggio), nessun voto = sfida annullata,
-- una sola sfida a testa al giorno (Europe/Rome, vale il giorno del lancio), massimo 3 sfide lanciate al giorno, una sola sfida attiva per persona.
-- Premi e medaglie li calcola l'app dalle sfide chiuse (vincitore = team_challenges.winner).

create table if not exists public.team_challenges(
  id uuid primary key default gen_random_uuid(),
  mode text not null default 'open' check (mode in ('open','dm')),
  a_uid uuid not null references auth.users(id) on delete cascade,
  a_team text[] not null,
  b_uid uuid references auth.users(id) on delete cascade,
  b_team text[],
  to_uid uuid references auth.users(id) on delete cascade,
  st text not null default 'wait' check (st in ('wait','vote','done','void')),
  why text,
  created_at timestamptz not null default now(),
  accepted_at timestamptz,
  ends_at timestamptz,
  ext int not null default 0,
  winner text check (winner in ('a','b')),
  va int not null default 0,
  vb int not null default 0,
  closed_at timestamptz
);
create index if not exists tcg_st on public.team_challenges(st);
create index if not exists tcg_a on public.team_challenges(a_uid);
create index if not exists tcg_b on public.team_challenges(b_uid);

create table if not exists public.team_votes(
  cid uuid not null references public.team_challenges(id) on delete cascade,
  voter uuid not null references auth.users(id) on delete cascade,
  side text not null check (side in ('a','b')),
  created_at timestamptz not null default now(),
  primary key (cid, voter)
);

alter table public.team_challenges enable row level security;
alter table public.team_votes enable row level security;
drop policy if exists "tcg_select" on public.team_challenges;
drop policy if exists "tcv_select" on public.team_votes;
create policy "tcg_select" on public.team_challenges for select to authenticated using (public.chat_ok(auth.uid()));
create policy "tcv_select" on public.team_votes for select to authenticated using (public.chat_ok(auth.uid()));
revoke all on public.team_challenges from anon, authenticated;
revoke all on public.team_votes from anon, authenticated;
grant select on public.team_challenges to authenticated;
grant select on public.team_votes to authenticated;

-- giorno (Roma) di un istante
create or replace function public.tc_day(t timestamptz) returns date
language sql immutable as $$ select (t at time zone 'Europe/Rome')::date $$;

-- chiude le sfide scadute (annullate, pareggio con proroga, vincitore)
create or replace function public.tc_close_due() returns void
language plpgsql security definer set search_path = public as $$
declare r record; na int; nb int;
begin
  update public.team_challenges set st = 'void', why = 'exp', closed_at = now()
   where st = 'wait' and created_at + interval '24 hours' <= now();
  for r in select id, ext from public.team_challenges where st = 'vote' and ends_at <= now() for update loop
    select count(*) filter (where side = 'a'), count(*) filter (where side = 'b') into na, nb from public.team_votes where cid = r.id;
    if na + nb = 0 then
      update public.team_challenges set st = 'void', why = 'novote', closed_at = now() where id = r.id;
    elsif na = nb then
      if r.ext = 0 then
        update public.team_challenges set ext = 1, ends_at = ends_at + interval '2 hours', va = na, vb = nb where id = r.id;
      else
        update public.team_challenges set st = 'done', winner = null, va = na, vb = nb, closed_at = now() where id = r.id;
      end if;
    else
      update public.team_challenges set st = 'done', winner = case when na > nb then 'a' else 'b' end, va = na, vb = nb, closed_at = now() where id = r.id;
    end if;
  end loop;
end $$;
revoke all on function public.tc_close_due() from public, anon;
grant execute on function public.tc_close_due() to authenticated;

create or replace function public.tc_create(p_mode text, p_to uuid, p_team text[]) returns uuid
language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid(); gid uuid; d date := public.tc_day(now());
begin
  if me is null or not public.chat_ok(me) then raise exception 'non autorizzato'; end if;
  if p_mode not in ('open','dm') then raise exception 'azione non valida'; end if;
  if p_mode = 'dm' and (p_to is null or p_to = me) then raise exception 'Scegli un amico'; end if;
  if coalesce(cardinality(p_team), 0) <> 6 then raise exception 'Prima completa la squadra'; end if;
  perform public.tc_close_due();
  if exists (select 1 from public.team_challenges where st in ('wait','vote') and me in (a_uid, b_uid)) then
    raise exception 'Hai già una sfida in corso'; end if;
  if p_mode = 'dm' and exists (select 1 from public.team_challenges where st in ('wait','vote') and p_to in (a_uid, b_uid)) then
    raise exception 'Questo amico ha già una sfida in corso'; end if;
  if (select count(*) from public.team_challenges where st <> 'void' and public.tc_day(created_at) = d) >= 3 then
    raise exception 'Oggi sono già state lanciate 3 sfide'; end if;
  if exists (select 1 from public.team_challenges where st <> 'void' and public.tc_day(created_at) = d and me in (a_uid, b_uid)) then
    raise exception 'Hai già fatto una sfida oggi'; end if;
  if p_mode = 'dm' and exists (select 1 from public.team_challenges where st <> 'void' and public.tc_day(created_at) = d and p_to in (a_uid, b_uid)) then
    raise exception 'Questo amico ha già fatto una sfida oggi'; end if;
  insert into public.team_challenges(mode, a_uid, a_team, to_uid) values (p_mode, me, p_team, case when p_mode = 'dm' then p_to end) returning id into gid;
  return gid;
end $$;
revoke all on function public.tc_create(text, uuid, text[]) from public, anon;
grant execute on function public.tc_create(text, uuid, text[]) to authenticated;

create or replace function public.tc_accept(p_id uuid, p_team text[]) returns void
language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid(); c public.team_challenges;
begin
  if me is null or not public.chat_ok(me) then raise exception 'non autorizzato'; end if;
  if coalesce(cardinality(p_team), 0) <> 6 then raise exception 'Prima completa la squadra'; end if;
  perform public.tc_close_due();
  select * into c from public.team_challenges where id = p_id for update;
  if not found or c.st <> 'wait' then raise exception 'Sfida non più disponibile'; end if;
  if c.a_uid = me then raise exception 'È la tua sfida'; end if;
  if c.mode = 'dm' and c.to_uid <> me then raise exception 'Sfida riservata a un altro amico'; end if;
  if exists (select 1 from public.team_challenges where st in ('wait','vote') and id <> p_id and me in (a_uid, b_uid)) then
    raise exception 'Hai già una sfida in corso'; end if;
  if exists (select 1 from public.team_challenges where st <> 'void' and id <> p_id and public.tc_day(created_at) = public.tc_day(now()) and me in (a_uid, b_uid)) then
    raise exception 'Hai già fatto una sfida oggi'; end if;
  update public.team_challenges set b_uid = me, b_team = p_team, st = 'vote', accepted_at = now(), ends_at = now() + interval '10 hours' where id = p_id;
end $$;
revoke all on function public.tc_accept(uuid, text[]) from public, anon;
grant execute on function public.tc_accept(uuid, text[]) to authenticated;

-- annulla (chi ha lanciato) o rifiuta (chi è stato sfidato) una sfida ancora in attesa
create or replace function public.tc_end(p_id uuid, p_why text) returns void
language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid(); c public.team_challenges;
begin
  if me is null then raise exception 'non autorizzato'; end if;
  select * into c from public.team_challenges where id = p_id for update;
  if not found or c.st <> 'wait' then raise exception 'Sfida non più disponibile'; end if;
  if me <> c.a_uid and me is distinct from c.to_uid then raise exception 'Non puoi'; end if;
  update public.team_challenges set st = 'void', why = case when p_why = 'dec' then 'dec' else 'can' end, closed_at = now() where id = p_id;
end $$;
revoke all on function public.tc_end(uuid, text) from public, anon;
grant execute on function public.tc_end(uuid, text) to authenticated;

create or replace function public.tc_vote(p_id uuid, p_side text) returns void
language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid(); c public.team_challenges;
begin
  if me is null or not public.chat_ok(me) then raise exception 'non autorizzato'; end if;
  if p_side not in ('a','b') then raise exception 'Voto non valido'; end if;
  select * into c from public.team_challenges where id = p_id;
  if not found or c.st <> 'vote' or c.ends_at <= now() then raise exception 'Votazione chiusa'; end if;
  if me in (c.a_uid, c.b_uid) then raise exception 'Chi partecipa non può votare'; end if;
  begin
    insert into public.team_votes(cid, voter, side) values (p_id, me, p_side);
  exception when unique_violation then
    raise exception 'Hai già votato';
  end;
end $$;
revoke all on function public.tc_vote(uuid, text) from public, anon;
grant execute on function public.tc_vote(uuid, text) to authenticated;

-- vittorie di tutti (per le medaglie sugli avatar)
create or replace function public.tc_wins() returns table(uid uuid, n int)
language sql security definer set search_path = public stable as $$
  select case when winner = 'a' then a_uid else b_uid end, count(*)::int
    from public.team_challenges where st = 'done' and winner is not null
   group by 1
$$;
revoke all on function public.tc_wins() from public, anon;
grant execute on function public.tc_wins() to authenticated;

-- chiusura automatica ogni minuto
do $$ begin perform cron.unschedule('pulltime-tc-close'); exception when others then null; end $$;
select cron.schedule('pulltime-tc-close', '* * * * *', $$select public.tc_close_due()$$);

notify pgrst, 'reload schema';
