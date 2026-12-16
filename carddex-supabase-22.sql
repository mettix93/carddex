-- PullTime: notifica push quando qualcuno ti tagga in chat con @Nome (Supabase > SQL Editor > New query > incolla tutto > Run). Si può rilanciare senza danni.
-- Prima di questo, aggiorna la funzione "push" (Edge Functions > push > incolla supabase/push-function.ts > Deploy), che ha il nuovo ramo "mention".
-- Solo i messaggi che contengono "@" chiamano la funzione. Funziona come una menzione di WhatsApp: arriva sempre.

create or replace function public.push_chat_mention_trg() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if position('@' in coalesce(new.body, '')) > 0 then
    perform public.push_call(jsonb_build_object('type', 'mention', 'id', new.id));
  end if;
  return null;
end $$;
drop trigger if exists push_chat_mention on public.chat_msgs;
create trigger push_chat_mention after insert on public.chat_msgs for each row execute function public.push_chat_mention_trg();
