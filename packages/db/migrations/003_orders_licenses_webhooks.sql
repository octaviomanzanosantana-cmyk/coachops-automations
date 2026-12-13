-- CoachOps orders, webhook idempotency and license hardening.
-- Additive/idempotent: safe to run after 001_init.sql and 002_waitlist_hardening.sql.

create table if not exists coachops_orders (
  id bigserial primary key,
  provider text not null,
  provider_order_id text not null,
  email text not null,
  plan text not null,
  status text not null default 'pending',
  amount_cents integer,
  currency text,
  purchased_at timestamptz,
  refunded_at timestamptz,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (provider, provider_order_id)
);

create table if not exists coachops_webhook_events (
  id bigserial primary key,
  provider text not null,
  provider_event_id text not null,
  event_type text not null,
  provider_order_id text,
  processed_at timestamptz,
  status text not null default 'received',
  error text,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  unique (provider, provider_event_id)
);

alter table coachops_licenses add column if not exists order_id bigint references coachops_orders(id);
alter table coachops_licenses add column if not exists delivered_at timestamptz;
alter table coachops_licenses add column if not exists revoked_at timestamptz;
alter table coachops_licenses add column if not exists metadata jsonb not null default '{}'::jsonb;

create index if not exists coachops_orders_email_idx on coachops_orders(email);
create index if not exists coachops_orders_status_idx on coachops_orders(status);
create index if not exists coachops_webhook_events_order_idx
  on coachops_webhook_events(provider, provider_order_id);
create index if not exists coachops_licenses_order_idx on coachops_licenses(order_id);
