-- PullTime: energie scambio visibili agli amici (solo DEV).
-- Ogni utente pubblica quante energie scambio gli restano oggi.
-- Colonne opzionali: l'App le ignora, nessuna policy o trigger da cambiare
-- (pr_update permette già di aggiornare la propria riga).
alter table public.profiles add column if not exists en_left smallint;
alter table public.profiles add column if not exists en_day date;
