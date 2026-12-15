-- Cambio nome utente: consentito UNA sola volta (controllo lato server).
alter table public.profiles add column if not exists name_changes int not null default 0;
create or replace function public.profiles_name_once() returns trigger language plpgsql as $$
begin
  if new.name is distinct from old.name then
    if coalesce(old.name,'') <> '' and auth.uid() is not null then
      if coalesce(old.name_changes,0) >= 1 then raise exception 'name_change_used'; end if;
      new.name_changes := coalesce(old.name_changes,0) + 1;
    else
      new.name_changes := coalesce(old.name_changes,0);
    end if;
  else
    new.name_changes := old.name_changes;
  end if;
  return new;
end $$;
drop trigger if exists profiles_name_once on public.profiles;
create trigger profiles_name_once before update on public.profiles for each row execute function public.profiles_name_once();
