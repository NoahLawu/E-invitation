-- Run the first statement, wait until it succeeds, then run the second.
-- Postgres cannot use a new enum value in the same run that adds it.

alter type guest_type add value if not exists 'parents_friend';

update guests
set guest_type = 'parents_friend'
where guest_type = 'friend';
