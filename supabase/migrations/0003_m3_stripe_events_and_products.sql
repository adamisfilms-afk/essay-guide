-- M3 — webhook idempotency table + seed the 5 confirmed SKUs.
-- Complete Package is stubbed (price 0, inactive) — contents/price TBC per PRD.

create table stripe_events (
  event_id text primary key,
  processed_at timestamptz not null default now()
);
alter table stripe_events enable row level security;

insert into products (slug, name, price_aud_cents, feedback_credits, grants_mock_exam, active) values
  ('course', 'The Essay Guide — Course', 9900, 0, false, true),
  ('feedback-single', 'Essay Feedback — Single', 4000, 1, false, true),
  ('feedback-3pack', 'Essay Feedback — 3-Pack', 11000, 3, false, true),
  ('feedback-5pack', 'Essay Feedback — 5-Pack', 17500, 5, false, true),
  ('mock-exam', 'Simulated Mock Exam', 12000, 0, true, true),
  ('complete-package', 'Complete Package', 0, 0, false, false)
on conflict (slug) do nothing;
