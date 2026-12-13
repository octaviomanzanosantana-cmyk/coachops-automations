-- Idempotent hardening for an existing CoachOps validation database.
alter table coachops_waitlist add column if not exists name text;
alter table coachops_waitlist add column if not exists role text;
alter table coachops_waitlist add column if not exists biggest_task text;
alter table coachops_waitlist add column if not exists status text not null default 'subscribed';

create index if not exists coachops_waitlist_created_at_idx
  on coachops_waitlist (created_at desc);
create index if not exists coachops_events_created_at_idx
  on coachops_events (created_at desc);
