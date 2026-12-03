-- Avatar del profilo: id della carta scelta dall'album (null = iniziale)
alter table public.profiles add column if not exists avatar text check (avatar is null or char_length(avatar) <= 20);
grant update (avatar) on public.profiles to authenticated;
