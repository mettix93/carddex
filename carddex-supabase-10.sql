-- Chat: il campo card contiene fino a 10 carte separate da virgola (prima max 20 caratteri)
alter table public.chat_msgs drop constraint if exists chat_msgs_card_check;
alter table public.chat_msgs add constraint chat_msgs_card_check check (card is null or char_length(card) <= 80);
