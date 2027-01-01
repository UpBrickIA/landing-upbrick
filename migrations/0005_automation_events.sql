create table if not exists automation_events (
  id uuid primary key,
  event_type text not null,
  inquiry_id uuid references inquiries(id) on delete set null,
  status text not null default 'queued' check (status in ('queued', 'sent', 'failed')),
  payload jsonb not null default '{}'::jsonb,
  response_code integer,
  error_message text,
  created_at timestamptz not null default now(),
  sent_at timestamptz
);

create index if not exists automation_events_created_at_idx on automation_events (created_at desc);
