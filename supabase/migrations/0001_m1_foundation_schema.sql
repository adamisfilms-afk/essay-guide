-- M1 foundation schema — applied via Supabase MCP apply_migration.
-- Kept here as the local record of what's in the remote project (jkwhonvyyhlvxylygvbk).
-- RLS is intentionally NOT enabled yet — access-control policies land with auth in M2.

create extension if not exists "pgcrypto";

create table users (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  display_name text,
  role text not null default 'student' check (role in ('student', 'admin')),
  created_at timestamptz not null default now()
);

create table entitlements (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references users(id) on delete cascade,
  source text not null, -- 'migration' | 'purchase'
  created_at timestamptz not null default now(),
  unique (user_id)
);

create table products (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique, -- e.g. 'course', 'feedback-single', 'feedback-3pack', 'feedback-5pack', 'mock-exam', 'complete-package'
  name text not null,
  price_aud_cents integer not null,
  feedback_credits integer not null default 0,
  grants_mock_exam boolean not null default false,
  stripe_price_id text,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create table orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references users(id) on delete set null,
  email text not null,
  product_id uuid not null references products(id),
  stripe_checkout_session_id text unique,
  stripe_payment_intent_id text,
  amount_aud_cents integer not null,
  status text not null default 'pending' check (status in ('pending', 'paid', 'refunded')),
  created_at timestamptz not null default now()
);

create table feedback_credits (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references users(id) on delete cascade,
  order_id uuid references orders(id) on delete set null,
  remaining integer not null default 0,
  created_at timestamptz not null default now()
);

create table chapters (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  position integer not null,
  created_at timestamptz not null default now()
);

create table pages (
  id uuid primary key default gen_random_uuid(),
  chapter_id uuid not null references chapters(id) on delete cascade,
  title text not null,
  position integer not null,
  content jsonb not null default '{}'::jsonb,
  video_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references users(id) on delete cascade,
  page_id uuid not null references pages(id) on delete cascade,
  completed_at timestamptz,
  unique (user_id, page_id)
);

create table forum_categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  position integer not null default 0,
  created_at timestamptz not null default now()
);

create table threads (
  id uuid primary key default gen_random_uuid(),
  category_id uuid not null references forum_categories(id) on delete cascade,
  author_id uuid not null references users(id) on delete cascade,
  title text not null,
  body text not null,
  pinned boolean not null default false,
  is_announcement boolean not null default false,
  created_at timestamptz not null default now()
);

create table posts (
  id uuid primary key default gen_random_uuid(),
  thread_id uuid not null references threads(id) on delete cascade,
  author_id uuid not null references users(id) on delete cascade,
  body text not null,
  created_at timestamptz not null default now()
);

create table notification_prefs (
  user_id uuid primary key references users(id) on delete cascade,
  announcements boolean not null default true,
  replies boolean not null default true,
  updated_at timestamptz not null default now()
);

create index orders_user_id_idx on orders(user_id);
create index pages_chapter_id_idx on pages(chapter_id);
create index progress_user_id_idx on progress(user_id);
create index threads_category_id_idx on threads(category_id);
create index posts_thread_id_idx on posts(thread_id);
