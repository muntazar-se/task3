create extension if not exists "uuid-ossp";

create table categories (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  slug text not null unique,
  description text,
  image_url text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

create table products (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  slug text not null unique,
  description text,
  price numeric not null,
  compare_price numeric,
  category_id uuid references categories(id) on delete set null,
  image_urls text[] not null default '{}'::text[],
  in_stock boolean not null default true,
  stock integer not null default 0,
  featured boolean not null default false,
  volume text,
  concentration text,
  notes jsonb default '{"top": [], "heart": [], "base": []}'::jsonb,
  tags text[] default '{}'::text[],
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

create table admins (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

create table store_settings (
  id integer primary key default 1 check (id = 1),
  store_name text not null default 'MODULAR CORE STOREFRONT',
  store_description text,
  store_logo text,
  currency text not null default 'IQD',
  currency_symbol text not null default 'د.ع',
  contact_email text,
  contact_phone text,
  contact_address text,
  social_media jsonb not null default '{"instagram": "", "facebook": "", "twitter": "", "pinterest": "", "tiktok": "", "snapchat": ""}'::jsonb,
  homepage_sections jsonb not null default '{"heroEnabled": true, "featuredEnabled": true, "categoriesEnabled": true}'::jsonb,
  hero_banners jsonb not null default '[]'::jsonb,
  storage_used integer not null default 0,
  store_status text not null default 'active',
  tier_features jsonb not null default '{"multi_lang_unlocked": false, "advanced_tabs_unlocked": false, "scarcity_banners_unlocked": false}'::jsonb,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

create table themes (
  id integer primary key default 1 check (id = 1),
  light_palette jsonb not null default '{
    "primary": "#245882",
    "secondary": "#1a1a1a",
    "accent": "#dfb743",
    "background": "#ffffff",
    "surface": "#f5f5f5",
    "text": "#050505",
    "muted": "#666666"
  }'::jsonb,
  dark_palette jsonb not null default '{
    "primary": "#245882",
    "secondary": "#fad75a",
    "accent": "#dfb743",
    "background": "#050505",
    "surface": "#141414",
    "text": "#ffffff",
    "muted": "#888888"
  }'::jsonb,
  default_mode text not null default 'dark',
  typography jsonb not null default '{"headingFont": "Amiri", "bodyFont": "Cairo"}'::jsonb,
  layout jsonb not null default '{
    "navbarStyle": "transparent",
    "footerStyle": "minimal",
    "productCardStyle": "elegant",
    "productGridColumns": 3,
    "borderRadius": "subtle",
    "buttonStyle": "outline"
  }'::jsonb,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

create table checkout_settings (
  id integer primary key default 1 check (id = 1),
  checkout_platform text not null default 'whatsapp',
  whatsapp_number text default '',
  telegram_username text default '',
  telegram_phone text default '',
  checkout_message_template_ar text not null default 'مرحباً! أريد طلب المنتجات التالية:\n\n{orderDetails}\n\nالمجموع: {total}\n\nأرجو التأكيد على التوفر.',
  checkout_message_template_en text not null default 'Hello! I would like to order:\n\n{orderDetails}\n\nTotal: {total}\n\nPlease confirm availability.',
  checkout_message_template_ku text not null default 'سلاو! دەمەوێت ئەم بەرهەمانە داوا بکەم:\n\n{orderDetails}\n\nکۆى گشتی: {total}',
  discount_code_label text default '',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS
alter table categories enable row level security;
alter table products enable row level security;
alter table admins enable row level security;
alter table store_settings enable row level security;
alter table themes enable row level security;
alter table checkout_settings enable row level security;

-- Admin helper function
create or replace function is_admin()
returns boolean
language plpgsql
security definer as $$
begin
  return exists (select 1 from admins where id = auth.uid());
end;
$$;

-- RLS policies
create policy "public read categories" on categories for select using (true);
create policy "admin write categories" on categories for all using (is_admin());
create policy "public read products" on products for select using (true);
create policy "admin write products" on products for all using (is_admin());
create policy "admin manage admins" on admins for all using (is_admin());
create policy "public read store_settings" on store_settings for select using (true);
create policy "admin write store_settings" on store_settings for all using (is_admin());
create policy "public read themes" on themes for select using (true);
create policy "admin write themes" on themes for all using (is_admin());
create policy "public read checkout_settings" on checkout_settings for select using (true);
create policy "admin write checkout_settings" on checkout_settings for all using (is_admin());

-- First-user admin trigger — explicit schema and language required
create or replace function public.handle_first_user_admin()
returns trigger
language plpgsql
security definer as $$
begin
  if not exists (select 1 from public.admins) then
    insert into public.admins (id, email)
    values (new.id, new.email);
  end if;
  return new;
end;
$$;

create or replace trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_first_user_admin();

-- Seed default rows
insert into store_settings (id) values (1) on conflict (id) do nothing;
insert into themes (id) values (1) on conflict (id) do nothing;
insert into checkout_settings (id) values (1) on conflict (id) do nothing;

-- Grant service_role full access — required for build-time data fetching
GRANT USAGE ON SCHEMA public TO service_role;
GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA public TO service_role;
