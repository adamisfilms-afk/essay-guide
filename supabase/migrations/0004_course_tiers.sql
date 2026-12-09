-- Three course tiers (Course / Course + Feedback / Complete).
-- Prices shown and charged now come from lib/pricing/schedule.ts and Stripe
-- lookup keys; price_aud_cents here is kept as the full (non-sale) price for
-- reference only, and stripe_price_id is no longer used.

alter table products add column grants_course boolean not null default false;
alter table products add column grants_live_workshop boolean not null default false;

update products set grants_course = true, name = 'Course', price_aud_cents = 9900
  where slug = 'course';

-- Reuse the inactive 'complete-package' stub as the Complete tier.
update products
  set slug = 'complete', name = 'Complete', price_aud_cents = 24900,
      feedback_credits = 3, grants_course = true, grants_live_workshop = true,
      active = true
  where slug = 'complete-package';

insert into products
  (slug, name, price_aud_cents, feedback_credits, grants_mock_exam, grants_course, grants_live_workshop, active)
values
  ('course-feedback', 'Course + Feedback', 12900, 1, false, true, false, true),
  ('complete', 'Complete', 24900, 3, false, true, true, true)
on conflict (slug) do update set
  name = excluded.name,
  price_aud_cents = excluded.price_aud_cents,
  feedback_credits = excluded.feedback_credits,
  grants_course = excluded.grants_course,
  grants_live_workshop = excluded.grants_live_workshop,
  active = true;
