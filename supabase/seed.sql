-- FAKE data only. Never real names or numbers.
insert into auth.users (id, phone) values
  ('00000000-0000-0000-0000-0000000000a1', '0800-000-0001'),
  ('00000000-0000-0000-0000-0000000000d1', '0800-000-0002')
on conflict do nothing;
insert into public.profiles (id) values ('00000000-0000-0000-0000-0000000000a1') on conflict do nothing;
insert into public.doctors (id, display_name) values ('00000000-0000-0000-0000-0000000000d1', 'Dr Test (sample)') on conflict do nothing;
