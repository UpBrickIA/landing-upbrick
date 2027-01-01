-- UpBrick domain schema.
-- The app connects to PostgreSQL through DATABASE_URL on the server.
-- No credentials or real property data belong in this migration.

create table if not exists properties (
  id text primary key,
  ref text not null unique,
  name text not null,
  type text not null,
  country text not null,
  city text not null,
  district text not null,
  currency text not null default 'EUR',
  price numeric(14, 2) not null,
  beds integer not null default 0,
  baths integer not null default 0,
  area numeric(10, 2) not null default 0,
  year integer,
  latitude numeric(10, 7),
  longitude numeric(10, 7),
  featured boolean not null default false,
  tagline text not null default '',
  description text not null default '',
  highlights jsonb not null default '[]'::jsonb,
  analysis jsonb not null default '{}'::jsonb,
  status text not null default 'published' check (status in ('draft', 'published', 'archived')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists properties_status_idx on properties (status);
create index if not exists properties_country_city_idx on properties (country, city);
create index if not exists properties_featured_idx on properties (featured) where featured = true;

create table if not exists property_images (
  id bigserial primary key,
  property_id text not null references properties(id) on delete cascade,
  url text not null,
  alt text not null default '',
  position integer not null default 0,
  created_at timestamptz not null default now(),
  unique (property_id, position)
);

create index if not exists property_images_property_idx on property_images (property_id, position);

create table if not exists inquiries (
  id uuid primary key,
  name text not null,
  email text not null,
  phone text,
  message text,
  property_id text references properties(id) on delete set null,
  source text not null default 'website',
  details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists inquiries_created_at_idx on inquiries (created_at desc);
create index if not exists inquiries_property_idx on inquiries (property_id);
