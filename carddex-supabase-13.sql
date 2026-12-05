-- Spin Roller v644: 12 ore, carte segrete fino all'estrazione, cambio carta / uscita, bolla in chat. Si può rilanciare senza danni.
alter table public.spin_games alter column ends_at set default now() + interval '12 hours';

-- bolla dello Spin Roller in chat (tipo 's', card = id della partita)
alter table public.chat_msgs drop constraint if exists chat_msgs_kind_check;
alter table public.chat_msgs add constraint chat_msgs_kind_check check (kind is null or kind in ('c','o','e','s'));

-- le carte degli altri si vedono solo a partita finita (la propria sempre)
drop policy if exists "se_select" on public.spin_entries;
create policy "se_select" on public.spin_entries for select to authenticated using (
  public.chat_ok(auth.uid()) and (
    user_id = auth.uid()
    or exists (select 1 from public.spin_games g where g.id = game_id and g.status <> 'open')
  )
);

-- chi partecipa (senza carte)
create or replace function public.spin_players(p_game bigint) returns table(user_id uuid, created_at timestamptz)
language plpgsql stable security definer set search_path = public as $$
begin
  if auth.uid() is null or not public.chat_ok(auth.uid()) then raise exception 'non autorizzato'; end if;
  return query select e.user_id, e.created_at from public.spin_entries e where e.game_id = p_game order by e.created_at, e.user_id;
end $$;

-- partecipa o cambia carta finché il tempo non scade
create or replace function public.spin_join(p_game bigint, p_card text, p_w int) returns void
language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null or not public.chat_ok(auth.uid()) then raise exception 'non autorizzato'; end if;
  if not exists (select 1 from public.spin_games where id = p_game and status = 'open' and ends_at > now()) then
    raise exception 'Lo Spin Roller è terminato';
  end if;
  insert into public.spin_entries(game_id, user_id, card, w)
    values (p_game, auth.uid(), p_card, greatest(1, least(3, coalesce(p_w, 1))))
  on conflict (game_id, user_id) do update set card = excluded.card, w = excluded.w;
end $$;

-- esci dalla partita (se non resta nessuno, la partita si annulla)
create or replace function public.spin_leave(p_game bigint) returns void
language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null or not public.chat_ok(auth.uid()) then raise exception 'non autorizzato'; end if;
  if not exists (select 1 from public.spin_games where id = p_game and status = 'open' and ends_at > now()) then
    raise exception 'Lo Spin Roller è terminato';
  end if;
  delete from public.spin_entries where game_id = p_game and user_id = auth.uid();
  if not exists (select 1 from public.spin_entries where game_id = p_game) then
    update public.spin_games set status = 'void' where id = p_game;
  end if;
end $$;

revoke all on function public.spin_players(bigint) from public, anon;
revoke all on function public.spin_join(bigint, text, int) from public, anon;
revoke all on function public.spin_leave(bigint) from public, anon;
grant execute on function public.spin_players(bigint) to authenticated;
grant execute on function public.spin_join(bigint, text, int) to authenticated;
grant execute on function public.spin_leave(bigint) to authenticated;
