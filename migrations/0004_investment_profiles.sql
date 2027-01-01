-- Per-property investment dossier. Values are assumptions until each asset is
-- reviewed by the local legal, tax and operating teams.

create table if not exists property_investment_profiles (
  property_id text primary key references properties(id) on delete cascade,
  local_currency text not null,
  local_price numeric(16, 2) not null,
  eur_reference numeric(16, 2),
  fx_rate numeric(16, 6),
  fx_rate_date date,
  monthly_rent_local numeric(16, 2),
  expected_occupancy numeric(5, 4),
  management_fee numeric(5, 4),
  annual_maintenance_local numeric(16, 2),
  annual_insurance_local numeric(16, 2),
  annual_tax_local numeric(16, 2),
  acquisition_cost_rate numeric(5, 4),
  acquisition_cost_local numeric(16, 2),
  legal_review_status text not null default 'pending' check (legal_review_status in ('pending', 'in_review', 'verified')),
  tax_review_status text not null default 'pending' check (tax_review_status in ('pending', 'in_review', 'verified')),
  assumptions jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

create table if not exists property_investment_scenarios (
  id bigserial primary key,
  property_id text not null references properties(id) on delete cascade,
  name text not null check (name in ('conservative', 'base', 'upside')),
  annual_rent_local numeric(16, 2),
  occupancy numeric(5, 4),
  annual_costs_local numeric(16, 2),
  net_yield numeric(7, 4),
  exit_years integer,
  exit_value_local numeric(16, 2),
  notes text not null default '',
  unique (property_id, name)
);

create table if not exists property_investment_reviews (
  id bigserial primary key,
  property_id text not null references properties(id) on delete cascade,
  review_type text not null check (review_type in ('title', 'tax', 'insurance', 'financing', 'aml')),
  status text not null default 'pending' check (status in ('pending', 'requested', 'in_review', 'verified', 'rejected')),
  reviewer_name text,
  reviewed_at timestamptz,
  notes text not null default '',
  unique (property_id, review_type)
);

create table if not exists property_investment_documents (
  id bigserial primary key,
  property_id text not null references properties(id) on delete cascade,
  document_type text not null,
  storage_path text,
  status text not null default 'pending' check (status in ('pending', 'uploaded', 'verified')),
  created_at timestamptz not null default now()
);

create index if not exists property_investment_scenarios_property_idx on property_investment_scenarios (property_id);
create index if not exists property_investment_reviews_property_idx on property_investment_reviews (property_id);
create index if not exists property_investment_documents_property_idx on property_investment_documents (property_id);
