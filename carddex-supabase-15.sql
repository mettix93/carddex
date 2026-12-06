-- PullTime: nomi utente unici + notifica "Spin Roller avviato" (Supabase > SQL Editor > New query > incolla tutto > Run). Si può rilanciare senza danni.

-- 1) due persone non possono avere lo stesso nome (senza distinguere maiuscole/minuscole)
create unique index if not exists profiles_name_uq on public.profiles (lower(btrim(name))) where btrim(name) <> '';

-- l'app chiede prima di creare l'account se il nome è libero (può chiamarla anche chi non ha ancora un account; risponde solo sì/no)
create or replace function public.name_free(p_name text) returns boolean
language sql stable security definer set search_path = public as $$
  select not exists (select 1 from public.profiles where lower(btrim(name)) = lower(btrim(p_name)))
$$;
grant execute on function public.name_free(text) to anon, authenticated;

-- 2) notifica a tutti i membri quando qualcuno avvia una partita di Spin Roller
create or replace function public.push_spin_trg() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  perform public.push_call(jsonb_build_object('type', 'spin_new', 'id', new.id, 'user', new.creator));
  return null;
end $$;
drop trigger if exists push_spin_ins on public.spin_games;
create trigger push_spin_ins after insert on public.spin_games for each row execute function public.push_spin_trg();
