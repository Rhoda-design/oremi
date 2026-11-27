-- Runs against a scratch Postgres with Supabase-like roles. Any failed check raises an error.
\set ON_ERROR_STOP on
create role anon nologin; create role authenticated nologin; create role service_role nologin;
create schema auth;
create table auth.users (id uuid primary key, phone text);
create function auth.uid() returns uuid language sql stable as
  $$ select nullif(current_setting('request.jwt.claim.sub', true), '')::uuid $$;
grant usage on schema auth to anon, authenticated;
grant execute on function auth.uid() to anon, authenticated;
\i supabase/migrations/20261127000001_core_schema.sql
grant usage on schema public to anon, authenticated;
grant all on all tables in schema public to authenticated;
\i supabase/seed.sql

-- 1. No table may lack row-level security.
do $$ declare missing text; begin
  select string_agg(relname, ', ') into missing from pg_class
   where relnamespace = 'public'::regnamespace and relkind = 'r' and not relrowsecurity;
  if missing is not null then raise exception 'Tables without RLS: %', missing; end if;
end $$;

-- 2. Fixtures (as owner).
insert into auth.users (id, phone) values ('00000000-0000-0000-0000-0000000000b2', '0800-000-0003');
insert into public.threads (id, user_id, topic) values
  ('10000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-0000000000a1', 'A thread'),
  ('10000000-0000-0000-0000-000000000002', '00000000-0000-0000-0000-0000000000b2', 'B thread');
insert into public.messages (thread_id, sender, body) values
  ('10000000-0000-0000-0000-000000000001', 'user', 'A secret'),
  ('10000000-0000-0000-0000-000000000002', 'user', 'B secret');
insert into public.health_answers values ('00000000-0000-0000-0000-0000000000b2', 'bloodClots', 'no');

-- 3. User A sees only her own rows and cannot write as B.
set role authenticated;
select set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-0000000000a1', false);
do $$ begin
  if (select count(*) from public.threads) <> 1 then raise exception 'A can see other threads'; end if;
  if (select count(*) from public.messages) <> 1 then raise exception 'A can see other messages'; end if;
  if (select count(*) from public.health_answers) <> 0 then raise exception 'A can see B health answers'; end if;
  begin
    insert into public.messages (thread_id, sender, body) values ('10000000-0000-0000-0000-000000000002', 'user', 'x');
    raise exception 'A wrote into B thread';
  exception when insufficient_privilege or check_violation then null; end;
  begin
    insert into public.messages (thread_id, sender, body) values ('10000000-0000-0000-0000-000000000001', 'doctor', 'fake doctor');
    raise exception 'User posted as doctor';
  exception when insufficient_privilege or check_violation then null; end;
end $$;

-- 4. Anonymous sees nothing.
reset role; set role anon;
do $$ begin
  begin perform 1 from public.messages; raise exception 'anon read messages';
  exception when insufficient_privilege then null; end;
end $$;

-- 5. Doctor sees unassigned threads, not user health answers.
reset role; set role authenticated;
select set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-0000000000d1', false);
do $$ begin
  if (select count(*) from public.threads) <> 2 then raise exception 'Doctor cannot see queue'; end if;
  if (select count(*) from public.health_answers) <> 0 then raise exception 'Doctor sees health answers'; end if;
  begin
    insert into public.messages (thread_id, sender, body) values ('10000000-0000-0000-0000-000000000001', 'doctor', 'reply');
    raise exception 'Doctor replied before claiming thread';
  exception when insufficient_privilege or check_violation then null; end;
end $$;

-- 6. Delete my account removes her rows.
select set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-0000000000a1', false);
select public.delete_my_account();
reset role;
do $$ begin
  if exists (select 1 from public.threads where user_id = '00000000-0000-0000-0000-0000000000a1') then raise exception 'delete left threads'; end if;
  if exists (select 1 from public.messages where body = 'A secret') then raise exception 'delete left messages'; end if;
end $$;
select 'RLS tests passed' as result;
