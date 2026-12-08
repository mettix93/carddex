-- PullTime: notifica "Spin Roller concluso" + chiusura automatica delle partite scadute (Supabase > SQL Editor > New query > incolla tutto > Run). Si può rilanciare senza danni.
-- Prima di questo, aggiorna la funzione "push" (Edge Functions > push > incolla push-function.ts > Deploy).

-- 1) quando una partita passa da "open" a "done" o "void" parte la notifica a chi ha partecipato
create or replace function public.push_spin_end_trg() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if old.status = 'open' and new.status in ('done', 'void') then
    perform public.push_call(jsonb_build_object('type', 'spin_end', 'id', new.id, 'status', new.status));
  end if;
  return null;
end $$;
drop trigger if exists push_spin_end on public.spin_games;
create trigger push_spin_end after update of status on public.spin_games for each row execute function public.push_spin_end_trg();

-- 2) ogni minuto chiude le partite scadute (prima succedeva solo quando qualcuno apriva l'app)
create or replace function public.spin_close_due() returns void
language plpgsql security definer set search_path = public as $$
declare r record;
begin
  for r in select id from public.spin_games where status = 'open' and ends_at <= now() loop
    perform public.spin_finish(r.id);
  end loop;
end $$;
revoke all on function public.spin_close_due() from public, anon, authenticated;
do $$ begin perform cron.unschedule('pulltime-spin-close'); exception when others then null; end $$;
select cron.schedule('pulltime-spin-close', '* * * * *', $$select public.spin_close_due()$$);

-- 3) scambi: quando uno scambio viene accettato, gli altri scambi ancora in attesa che usano le stesse carte (le tue o quelle dell'altro) vengono annullati in automatico
create or replace function public.trades_guard() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if pg_trigger_depth() > 1 then new.done_at := now(); return new; end if; -- annullamento automatico (vedi sotto)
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

create or replace function public.trades_dedupe() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if old.status = 'pending' and new.status = 'accepted' then
    update public.trades t set status = 'cancelled', done_at = now()
    where t.status = 'pending' and t.id <> new.id and (
         (t.from_user = new.from_user and t.give && new.give)
      or (t.to_user   = new.from_user and t.get  && new.give)
      or (t.from_user = new.to_user   and t.give && new.get)
      or (t.to_user   = new.to_user   and t.get  && new.get));
  end if;
  return null;
end $$;
drop trigger if exists trades_dedupe_trg on public.trades;
create trigger trades_dedupe_trg after update of status on public.trades for each row execute function public.trades_dedupe();
