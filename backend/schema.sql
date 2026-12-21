-- Karma Brothers business management schema
-- Run in Supabase SQL Editor. Create the first admin user in Supabase Auth,
-- then set that user's profile role to 'admin' from the SQL Editor.

create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  role text not null default 'staff' check (role in ('admin','staff')),
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  brand text,
  category text not null,
  model text,
  description text,
  unit text not null default 'pcs',
  low_stock_threshold numeric(12,2) not null default 0 check (low_stock_threshold >= 0),
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.stock_movements (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id),
  movement_type text not null check (movement_type in ('IN','OUT','ADJUST')),
  quantity numeric(12,2) not null check (quantity <> 0),
  note text,
  location text,
  actor_id uuid references auth.users(id),
  created_at timestamptz not null default now()
);

create table if not exists public.customers (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text,
  email text,
  address text,
  city text,
  created_at timestamptz not null default now()
);

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid references public.customers(id),
  name text not null,
  project_type text not null default 'Home' check (project_type in ('Home','College','Commercial','Other')),
  site_location text,
  status text not null default 'Planning' check (status in ('Planning','In Progress','Completed','On Hold')),
  notes text,
  created_at timestamptz not null default now()
);

create table if not exists public.project_materials (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  product_id uuid not null references public.products(id),
  quantity_required numeric(12,2) not null check (quantity_required > 0),
  quantity_issued numeric(12,2) not null default 0 check (quantity_issued >= 0),
  created_at timestamptz not null default now()
);

create table if not exists public.quotations (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid references public.customers(id),
  project_id uuid references public.projects(id),
  quote_number text not null unique,
  status text not null default 'Draft' check (status in ('Draft','Sent','Accepted','Rejected','Expired')),
  subtotal numeric(12,2) not null default 0,
  tax_amount numeric(12,2) not null default 0,
  total numeric(12,2) not null default 0,
  valid_until date,
  notes text,
  created_at timestamptz not null default now()
);

create table if not exists public.quotation_items (
  id uuid primary key default gen_random_uuid(),
  quotation_id uuid not null references public.quotations(id) on delete cascade,
  product_id uuid references public.products(id),
  description text not null,
  quantity numeric(12,2) not null check (quantity > 0),
  unit_price numeric(12,2) not null default 0 check (unit_price >= 0),
  line_total numeric(12,2) generated always as (quantity * unit_price) stored
);

create table if not exists public.payments (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid not null references public.customers(id),
  quotation_id uuid references public.quotations(id),
  amount numeric(12,2) not null check (amount > 0),
  payment_method text,
  reference text,
  received_on date not null default current_date,
  notes text,
  created_at timestamptz not null default now()
);

create index if not exists stock_movements_product_created_idx on public.stock_movements(product_id, created_at desc);
create index if not exists customers_phone_idx on public.customers(phone);
create index if not exists projects_customer_idx on public.projects(customer_id);

create or replace view public.inventory_summary as
select p.id as product_id, p.name as product_name, p.brand, p.category, p.model, p.unit,
       p.low_stock_threshold,
       coalesce(sum(case when sm.movement_type = 'IN' then sm.quantity
                         when sm.movement_type = 'OUT' then -sm.quantity
                         when sm.movement_type = 'ADJUST' then sm.quantity end), 0) as current_stock,
       (coalesce(sum(case when sm.movement_type = 'IN' then sm.quantity
                          when sm.movement_type = 'OUT' then -sm.quantity
                          when sm.movement_type = 'ADJUST' then sm.quantity end), 0) <= p.low_stock_threshold) as is_low_stock
from public.products p
left join public.stock_movements sm on sm.product_id = p.id
where p.is_active = true
group by p.id;

create or replace function public.record_stock_movement(
  p_product_id uuid, p_movement_type text, p_quantity numeric,
  p_note text default null, p_location text default null, p_actor_id uuid default null
) returns uuid language plpgsql security invoker set search_path = public as $$
declare current_qty numeric; new_id uuid;
begin
  if p_movement_type not in ('IN','OUT','ADJUST') or p_quantity <= 0 then
    raise exception 'Invalid stock movement';
  end if;
  select current_stock into current_qty from public.inventory_summary where product_id = p_product_id;
  if current_qty is null then raise exception 'Product not found'; end if;
  if p_movement_type = 'OUT' and current_qty < p_quantity then raise exception 'Insufficient stock'; end if;
  if p_movement_type = 'ADJUST' then
    insert into public.stock_movements(product_id,movement_type,quantity,note,location,actor_id)
    values(p_product_id,'ADJUST',p_quantity-current_qty,p_note,p_location,p_actor_id)
    returning id into new_id;
  else
    insert into public.stock_movements(product_id,movement_type,quantity,note,location,actor_id)
    values(p_product_id,p_movement_type,p_quantity,p_note,p_location,p_actor_id)
    returning id into new_id;
  end if;
  return new_id;
end; $$;

-- SECURITY DEFINER helper avoids recursive RLS checks on profiles.
create or replace function public.is_active_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $admin_check$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin' and active = true
  );
$admin_check$;
revoke all on function public.is_active_admin() from public;
grant execute on function public.is_active_admin() to authenticated;

alter table public.profiles enable row level security;
alter table public.products enable row level security;
alter table public.stock_movements enable row level security;
alter table public.customers enable row level security;
alter table public.projects enable row level security;
alter table public.project_materials enable row level security;
alter table public.quotations enable row level security;
alter table public.quotation_items enable row level security;
alter table public.payments enable row level security;

-- Public visitors can only read active catalogue fields through the API.
drop policy if exists "Public can read active products" on public.products;
create policy "Public can read active products" on public.products for select using (is_active = true);

-- Authenticated users can read their own profile; only an admin can manage business records.
drop policy if exists "Users read own profile" on public.profiles;
create policy "Users read own profile" on public.profiles for select to authenticated using (id = auth.uid());
drop policy if exists "Admin manages profiles" on public.profiles;
create policy "Admin manages profiles" on public.profiles for all to authenticated
using (public.is_active_admin())
with check (public.is_active_admin());

do $$
declare t text;
begin
  foreach t in array array['stock_movements','customers','projects','project_materials','quotations','quotation_items','payments'] loop
    execute format('drop policy if exists "Admin full access" on public.%I', t);
    execute format('create policy "Admin full access" on public.%I for all to authenticated using (public.is_active_admin()) with check (public.is_active_admin())', t);
  end loop;
end $$;

-- Create a profile row after a user signs up. Assign admin manually after verifying the user.
create or replace function public.handle_new_user() returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles(id, full_name) values(new.id, coalesce(new.raw_user_meta_data->>'full_name',''));
  return new;
end; $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute procedure public.handle_new_user();
