-- Sifasa Jewells — Supabase Database & Storage Setup
-- Run this in your Supabase SQL Editor

-- 1. Products Table
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category text not null,
  price text default '',
  description text default '',
  image_url text default '',
  created_at timestamptz not null default now()
);

-- Enable Row Level Security
alter table public.products enable row level security;

-- Public read access for all visitors on collection pages
create policy "Public can view products"
  on public.products
  for select
  to anon, authenticated
  using (true);

-- Authenticated owner access to insert, update, and delete products
create policy "Authenticated owner can insert products"
  on public.products
  for insert
  to authenticated
  with check (true);

create policy "Authenticated owner can update products"
  on public.products
  for update
  to authenticated
  using (true)
  with check (true);

create policy "Authenticated owner can delete products"
  on public.products
  for delete
  to authenticated
  using (true);

-- 2. Public Storage Bucket for Jewellery Photos
insert into storage.buckets (id, name, public)
values ('product-images', 'product-images', true)
on conflict (id) do nothing;

-- Public read access for product images
create policy "Public can view product images"
  on storage.objects
  for select
  to anon, authenticated
  using (bucket_id = 'product-images');

-- Authenticated owner can upload, update, and delete product images
create policy "Authenticated owner can upload product images"
  on storage.objects
  for insert
  to authenticated
  with check (bucket_id = 'product-images');

create policy "Authenticated owner can update product images"
  on storage.objects
  for update
  to authenticated
  using (bucket_id = 'product-images');

create policy "Authenticated owner can delete product images"
  on storage.objects
  for delete
  to authenticated
  using (bucket_id = 'product-images');
