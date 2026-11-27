-- Oremi core schema. Every table has row-level security in this same file.
-- Columns marked SENSITIVE hold health data. Fake data only in dev (see supabase/seed.sql).

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

create table public.doctors (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text not null
);

create or replace function public.is_doctor() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.doctors d where d.id = auth.uid());
$$;

create table public.health_answers (            -- SENSITIVE
  user_id uuid not null references auth.users (id) on delete cascade,
  question text not null,
  answer text not null check (answer in ('yes', 'no', 'unsure')),
  primary key (user_id, question)
);

create table public.saved_methods (
  user_id uuid not null references auth.users (id) on delete cascade,
  method_id text not null,
  primary key (user_id, method_id)
);

create table public.reminders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  method_id text not null,
  schedule text not null
);

create table public.check_ins (                 -- SENSITIVE
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  method_id text not null,
  symptoms text[] not null default '{}',
  severity text not null check (severity in ('mild', 'moderate', 'severe')),
  outcome text not null,
  created_at timestamptz not null default now()
);

create table public.consents (
  user_id uuid primary key references auth.users (id) on delete cascade,
  analytics boolean not null default false,
  ai_text boolean not null default false,
  marketing boolean not null default false
);

create table public.waitlist (
  user_id uuid not null references auth.users (id) on delete cascade,
  topic text not null,
  primary key (user_id, topic)
);

create table public.threads (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  topic text not null,
  assigned_doctor_id uuid references public.doctors (id),
  created_at timestamptz not null default now()
);

create table public.messages (                  -- SENSITIVE
  id uuid primary key default gen_random_uuid(),
  thread_id uuid not null references public.threads (id) on delete cascade,
  sender text not null check (sender in ('user', 'doctor', 'auto')),
  body text not null,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.doctors enable row level security;
alter table public.health_answers enable row level security;
alter table public.saved_methods enable row level security;
alter table public.reminders enable row level security;
alter table public.check_ins enable row level security;
alter table public.consents enable row level security;
alter table public.waitlist enable row level security;
alter table public.threads enable row level security;
alter table public.messages enable row level security;

create policy profiles_own on public.profiles for all to authenticated
  using (id = auth.uid()) with check (id = auth.uid());
create policy doctors_read on public.doctors for select to authenticated using (true);
create policy health_answers_own on public.health_answers for all to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy saved_methods_own on public.saved_methods for all to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy reminders_own on public.reminders for all to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy check_ins_own on public.check_ins for all to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy consents_own on public.consents for all to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy waitlist_own on public.waitlist for all to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());

create policy threads_user on public.threads for all to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy threads_doctor_read on public.threads for select to authenticated
  using (public.is_doctor() and (assigned_doctor_id is null or assigned_doctor_id = auth.uid()));
create policy threads_doctor_claim on public.threads for update to authenticated
  using (public.is_doctor() and (assigned_doctor_id is null or assigned_doctor_id = auth.uid()))
  with check (public.is_doctor() and assigned_doctor_id = auth.uid());

create policy messages_user_read on public.messages for select to authenticated
  using (exists (select 1 from public.threads t where t.id = thread_id and t.user_id = auth.uid()));
create policy messages_user_send on public.messages for insert to authenticated
  with check (sender = 'user' and exists (select 1 from public.threads t where t.id = thread_id and t.user_id = auth.uid()));
create policy messages_doctor_read on public.messages for select to authenticated
  using (public.is_doctor() and exists (select 1 from public.threads t where t.id = thread_id and (t.assigned_doctor_id is null or t.assigned_doctor_id = auth.uid())));
create policy messages_doctor_send on public.messages for insert to authenticated
  with check (sender = 'doctor' and public.is_doctor() and exists (select 1 from public.threads t where t.id = thread_id and t.assigned_doctor_id = auth.uid()));

-- Delete my account and data. Rows cascade from auth.users.
create or replace function public.delete_my_account() returns void
language sql security definer set search_path = public, auth as $$
  delete from auth.users where id = auth.uid();
$$;
revoke all on function public.delete_my_account() from public;
grant execute on function public.delete_my_account() to authenticated;
