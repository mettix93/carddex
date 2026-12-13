-- Scambi: quante carte ha scambiato oggi ciascun utente (giorno italiano, solo scambi accettati, come mittente o destinatario).
-- Serve all'app (per ora solo DEV) per mostrare "Giulia oggi può scambiare ancora N carte". Solo lettura: non cambia nessuna regola. Si può rilanciare senza danni.
create or replace function public.trade_cards_today(p_users uuid[]) returns table(uid uuid, n int)
language sql stable security definer set search_path = public as $$
  select u.uid, coalesce(sum(greatest(cardinality(t.give), cardinality(t.get))), 0)::int
  from unnest(p_users) as u(uid)
  left join public.trades t
    on t.status = 'accepted' and (t.from_user = u.uid or t.to_user = u.uid)
   and (t.done_at at time zone 'Europe/Rome')::date = (now() at time zone 'Europe/Rome')::date
  where auth.uid() is not null and public.chat_ok(auth.uid())
  group by u.uid
$$;
revoke all on function public.trade_cards_today(uuid[]) from public, anon;
grant execute on function public.trade_cards_today(uuid[]) to authenticated;
