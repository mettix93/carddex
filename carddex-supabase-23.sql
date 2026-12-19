-- Compleanno (solo giorno-mese, "MM-GG") nel profilo, per mostrare la data sulla Pikachu di compleanno degli altri.
-- Colonna opzionale: le versioni vecchie dell'App la ignorano.
alter table public.profiles add column if not exists bd text;
notify pgrst, 'reload schema';
