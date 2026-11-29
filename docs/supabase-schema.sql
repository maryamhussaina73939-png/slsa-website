-- Run in the Supabase SQL editor to store contact-form messages.
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  email text not null,
  subject text not null,
  message text not null,
  handled boolean not null default false
);
-- Lock the table down: only the server-side service role may read/write.
alter table public.contact_messages enable row level security;
-- (No policies = no public access. The service role bypasses RLS.)
