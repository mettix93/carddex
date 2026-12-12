-- Spin Roller: un solo gioco per giorno di calendario (Europe/Rome), per tutta la community. I giochi annullati (void) non contano.
create or replace function public.spin_start(p_card text, p_w int) returns bigint
language plpgsql security definer set search_path = public as $$
declare gid bigint;
begin
  if auth.uid() is null or not public.chat_ok(auth.uid()) then raise exception 'non autorizzato'; end if;
  perform public.spin_finish(id) from public.spin_games where status = 'open' and ends_at <= now();
  if exists (select 1 from public.spin_games where status <> 'void'
             and (created_at at time zone 'Europe/Rome')::date = (now() at time zone 'Europe/Rome')::date) then
    raise exception 'Oggi è già stato lanciato uno Spin Roller: riprova domani';
  end if;
  begin
    insert into public.spin_games(creator) values (auth.uid()) returning id into gid;
  exception when unique_violation then
    raise exception 'Uno Spin roller è già in corso';
  end;
  insert into public.spin_entries(game_id, user_id, card, w) values (gid, auth.uid(), p_card, greatest(1, least(3, coalesce(p_w, 1))));
  return gid;
end $$;
