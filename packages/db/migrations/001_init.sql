create table if not exists coachops_waitlist (
  id bigserial primary key,
  email text not null unique,
  name text,
  role text,
  biggest_task text,
  status text not null default 'subscribed',
  source text,
  variant text,
  consent_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists coachops_events (
  id bigserial primary key,
  event_name text not null,
  email text,
  source text,
  variant text,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists coachops_licenses (
  id bigserial primary key,
  email text not null,
  license_key text not null unique,
  plan text not null,
  status text not null default 'active',
  provider text,
  provider_order_id text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists coachops_events_event_name_idx on coachops_events(event_name);
create index if not exists coachops_licenses_email_idx on coachops_licenses(email);
