-- Spin Roller: attesa da 12 a 10 ore (da lanciare SOLO quando si porta in App: il database e' condiviso).
-- Le partite gia' aperte mantengono la loro scadenza; vale solo per quelle nuove.
alter table public.spin_games alter column ends_at set default now() + interval '10 hours';
