-- M2 — enable RLS (default-deny, no policies) on all M1 tables, plus new auth tables.
-- All application access goes through the service-role client (lib/supabase/admin.ts),
-- which bypasses RLS. Nothing should ever query these tables with the anon key.

alter table users enable row level security;
alter table entitlements enable row level security;
alter table products enable row level security;
alter table orders enable row level security;
alter table feedback_credits enable row level security;
alter table chapters enable row level security;
alter table pages enable row level security;
alter table progress enable row level security;
alter table forum_categories enable row level security;
alter table threads enable row level security;
alter table posts enable row level security;
alter table notification_prefs enable row level security;

create table login_codes (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  code_hash text not null,
  expires_at timestamptz not null,
  consumed_at timestamptz,
  created_at timestamptz not null default now()
);

create table login_attempts (
  id uuid primary key default gen_random_uuid(),
  email text,
  ip text,
  kind text not null check (kind in ('request', 'verify')),
  created_at timestamptz not null default now()
);

alter table login_codes enable row level security;
alter table login_attempts enable row level security;

create index login_codes_email_idx on login_codes(email);
create index login_attempts_email_created_idx on login_attempts(email, created_at);
create index login_attempts_ip_created_idx on login_attempts(ip, created_at);
