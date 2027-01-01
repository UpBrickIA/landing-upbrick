create table if not exists partner_applications (
  id uuid primary key,
  name text not null,
  email text not null,
  phone text,
  role text not null,
  country text,
  website text,
  message text,
  status text not null default 'new' check (status in ('new', 'reviewing', 'approved', 'rejected')),
  created_at timestamptz not null default now()
);

create index if not exists partner_applications_created_at_idx on partner_applications (created_at desc);
create index if not exists partner_applications_role_idx on partner_applications (role);
