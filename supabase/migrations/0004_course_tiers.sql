-- Three course tiers (Course / Course + Feedback / Complete).
--
-- Prices shown and charged now come from lib/pricing/schedule.ts and Stripe
-- lookup keys, and the schedule decides what is for sale. This migration is
-- additive so the previous site version (which lists every active product
-- with its price_aud_cents) is unaffected: the new tier rows stay inactive,
-- and the existing course row keeps its name and price.

alter table products add column if not exists grants_course boolean not null default false;
alter table products add column if not exists grants_live_workshop boolean not null default false;

update products set grants_course = true where slug = 'course';

-- Reuse the inactive 'complete-package' stub as the Complete tier.
update products
  set slug = 'complete', name = 'Complete', price_aud_cents = 24900,
      feedback_credits = 3, grants_course = true, grants_live_workshop = true
  where slug = 'complete-package';

insert into products
  (slug, name, price_aud_cents, feedback_credits, grants_mock_exam, grants_course, grants_live_workshop, active)
values
  ('course-feedback', 'Course + Feedback', 12900, 1, false, true, false, false),
  ('complete', 'Complete', 24900, 3, false, true, true, false)
on conflict (slug) do update set
  name = excluded.name,
  price_aud_cents = excluded.price_aud_cents,
  feedback_credits = excluded.feedback_credits,
  grants_course = excluded.grants_course,
  grants_live_workshop = excluded.grants_live_workshop;
