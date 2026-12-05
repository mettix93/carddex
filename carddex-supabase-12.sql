-- Spin roller: mini-gioco della chat community (24 ore, una carta a testa, il vincitore prende tutto)
create table if not exists public.spin_games(
  id bigserial primary key,
  creator uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  ends_at timestamptz not null default now() + interval '24 hours',
  status text not null default 'open' check (status in ('open','done','void')),
  winner uuid,
  frac double precision
);
create unique index if not exists spin_one_open on public.spin_games ((status)) where status = 'open';
create table if not exists public.spin_entries(
  game_id bigint not null references public.spin_games(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  card text not null check (char_length(card) between 1 and 12),
  w int not null default 1 check (w between 1 and 3),
  created_at timestamptz not null default now(),
  primary key (game_id, user_id)
);
alter table public.spin_games enable row level security;
alter table public.spin_entries enable row level security;
drop policy if exists "sg_select" on public.spin_games;
drop policy if exists "se_select" on public.spin_entries;
create policy "sg_select" on public.spin_games for select to authenticated using (public.chat_ok(auth.uid()));
create policy "se_select" on public.spin_entries for select to authenticated using (public.chat_ok(auth.uid()));
revoke all on public.spin_games from anon, authenticated;
revoke all on public.spin_entries from anon, authenticated;
grant select on public.spin_games to authenticated;
grant select on public.spin_entries to authenticated;

create or replace function public.spin_start(p_card text, p_w int) returns bigint
language plpgsql security definer set search_path = public as $$
declare gid bigint;
begin
  if auth.uid() is null or not public.chat_ok(auth.uid()) then raise exception 'non autorizzato'; end if;
  -- chiude eventuali giochi scaduti prima di crearne uno nuovo
  perform public.spin_finish(id) from public.spin_games where status = 'open' and ends_at <= now();
  begin
    insert into public.spin_games(creator) values (auth.uid()) returning id into gid;
  exception when unique_violation then
    raise exception 'Uno Spin roller è già in corso';
  end;
  insert into public.spin_entries(game_id, user_id, card, w) values (gid, auth.uid(), p_card, greatest(1, least(3, coalesce(p_w, 1))));
  return gid;
end $$;

create or replace function public.spin_join(p_game bigint, p_card text, p_w int) returns void
language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null or not public.chat_ok(auth.uid()) then raise exception 'non autorizzato'; end if;
  if not exists (select 1 from public.spin_games where id = p_game and status = 'open' and ends_at > now()) then
    raise exception 'Lo Spin roller è terminato';
  end if;
  begin
    insert into public.spin_entries(game_id, user_id, card, w) values (p_game, auth.uid(), p_card, greatest(1, least(3, coalesce(p_w, 1))));
  exception when unique_violation then
    raise exception 'Partecipi già';
  end;
end $$;

create or replace function public.spin_finish(p_game bigint) returns void
language plpgsql security definer set search_path = public as $$
declare g public.spin_games; n int; tot int; r double precision; acc double precision := 0; e record; wn uuid; fr double precision;
begin
  select * into g from public.spin_games where id = p_game for update;
  if not found or g.status <> 'open' or g.ends_at > now() then return; end if;
  select count(*), coalesce(sum(w), 0) into n, tot from public.spin_entries where game_id = p_game;
  if n < 3 then
    update public.spin_games set status = 'void' where id = p_game;
    return;
  end if;
  r := random() * tot;
  for e in select user_id, w from public.spin_entries where game_id = p_game order by created_at, user_id loop
    if r < acc + e.w then wn := e.user_id; fr := (r - acc) / e.w; exit; end if;
    acc := acc + e.w;
  end loop;
  update public.spin_games set status = 'done', winner = wn, frac = coalesce(fr, 0.5) where id = p_game;
end $$;

revoke all on function public.spin_start(text, int) from public, anon;
revoke all on function public.spin_join(bigint, text, int) from public, anon;
revoke all on function public.spin_finish(bigint) from public, anon;
grant execute on function public.spin_start(text, int) to authenticated;
grant execute on function public.spin_join(bigint, text, int) to authenticated;
grant execute on function public.spin_finish(bigint) to authenticated;
