create table public.leads (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  type text not null check (type in ('demo','contact')),
  name text not null, email text not null, phone text,
  country text, clinic_name text, clinic_type text, doctors text, message text
);

alter table public.leads enable row level security;
