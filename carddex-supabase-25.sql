-- PullTime: Sfida a squadre, regola della proroga + notifiche push (Supabase > SQL Editor > New query > incolla tutto > Run). Si può rilanciare senza danni.
-- Prima di questo, aggiorna la funzione "push" (Edge Functions > push > incolla supabase/push-function.ts > Deploy): ha i nuovi rami tc_new, tc_vote, tc_end.
-- Proroga: se allo scadere dei 10 h non ha votato nessuno, la votazione si allunga di 2 h (una volta sola), poi la sfida è annullata. Pareggio con voti = pareggio.

create or replace function public.tc_close_due() returns void
language plpgsql security definer set search_path = public as $$
declare r record; na int; nb int;
begin
  update public.team_challenges set st = 'void', why = 'exp', closed_at = now()
   where st = 'wait' and created_at + interval '24 hours' <= now();
  for r in select id, ext from public.team_challenges where st = 'vote' and ends_at <= now() for update loop
    select count(*) filter (where side = 'a'), count(*) filter (where side = 'b') into na, nb from public.team_votes where cid = r.id;
    if na + nb = 0 then
      if r.ext = 0 then
        update public.team_challenges set ext = 1, ends_at = ends_at + interval '2 hours' where id = r.id;
      else
        update public.team_challenges set st = 'void', why = 'novote', closed_at = now() where id = r.id;
      end if;
    elsif na = nb then
      update public.team_challenges set st = 'done', winner = null, va = na, vb = nb, closed_at = now() where id = r.id;
    else
      update public.team_challenges set st = 'done', winner = case when na > nb then 'a' else 'b' end, va = na, vb = nb, closed_at = now() where id = r.id;
    end if;
  end loop;
end $$;
revoke all on function public.tc_close_due() from public, anon;
grant execute on function public.tc_close_due() to authenticated;

-- notifiche push: sfida lanciata, accettata (votazione aperta), conclusa o annullata
create or replace function public.push_tc_trg() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  begin
    if tg_op = 'INSERT' then
      perform public.push_call(jsonb_build_object('type', 'tc_new', 'id', new.id));
    elsif old.st = 'wait' and new.st = 'vote' then
      perform public.push_call(jsonb_build_object('type', 'tc_vote', 'id', new.id));
    elsif old.st in ('wait', 'vote') and new.st in ('done', 'void') then
      perform public.push_call(jsonb_build_object('type', 'tc_end', 'id', new.id, 'status', new.st));
    end if;
  exception when others then null; -- una notifica non deve mai bloccare la sfida
  end;
  return null;
end $$;
drop trigger if exists push_tc_ins on public.team_challenges;
drop trigger if exists push_tc_upd on public.team_challenges;
create trigger push_tc_ins after insert on public.team_challenges for each row execute function public.push_tc_trg();
create trigger push_tc_upd after update of st on public.team_challenges for each row execute function public.push_tc_trg();
notify pgrst, 'reload schema';
