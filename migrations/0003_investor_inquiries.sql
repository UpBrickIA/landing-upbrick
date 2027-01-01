-- Extra qualification answers for the UpBrick Inversionistas funnel.
-- Kept as JSON so the public form can evolve without a destructive migration.
alter table inquiries add column if not exists details jsonb not null default '{}'::jsonb;
