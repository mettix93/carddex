-- Limite scambi: massimo 10 carte al giorno per ogni coppia di amici (giorno solare, ora italiana).
-- Si conta sugli scambi ACCETTATI (done_at). Da incollare nell'SQL editor di Supabase ed eseguire una volta.
-- Prerequisito: carddex-supabase-3.sql già eseguito.

create or replace function public.pair_cards_today(a uuid, b uuid) returns integer
language sql stable security definer set search_path = public as $$
  select coalesce(sum(cardinality(t.give)), 0)::int
  from public.trades t
  where t.status = 'accepted'
    and ((t.from_user = a and t.to_user = b) or (t.from_user = b and t.to_user = a))
    and (t.done_at at time zone 'Europe/Rome')::date = (now() at time zone 'Europe/Rome')::date
$$;
revoke all on function public.pair_cards_today(uuid, uuid) from public;
grant execute on function public.pair_cards_today(uuid, uuid) to authenticated;

-- invio: non si può proporre più di quanto resta oggi con quell'amico
drop policy if exists "tr_insert" on public.trades;
create policy "tr_insert" on public.trades for insert to authenticated with check (
  from_user = auth.uid() and status = 'pending' and public.is_friend(from_user, to_user)
  and public.pair_cards_today(from_user, to_user) + cardinality(give) <= 10
  and (select count(*) from public.trades t where t.from_user = auth.uid() and t.status = 'pending' and t.expires_at > now()) < 20);

-- accettazione: stessa regola (stessa funzione di prima, più il controllo del limite)
create or replace function public.trades_guard() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if old.status <> 'pending' then raise exception 'scambio già chiuso'; end if;
  if auth.uid() = old.to_user then
    if new.status = 'accepted' then
      if old.expires_at <= now() then raise exception 'scambio scaduto'; end if;
      if public.pair_cards_today(old.from_user, old.to_user) + cardinality(old.give) > 10 then
        raise exception 'limite giornaliero raggiunto con questo amico';
      end if;
    elsif new.status <> 'declined' then raise exception 'azione non valida'; end if;
  elsif auth.uid() = old.from_user then
    if new.status <> 'cancelled' then raise exception 'azione non valida'; end if;
  else raise exception 'non autorizzato'; end if;
  new.done_at := now();
  return new;
end $$;
