-- Portfolio CMS Schema for Supabase (Email-Pinned RLS)
-- Run in Supabase Dashboard -> SQL Editor

create table if not exists public.portfolio_content (
  id text primary key default 'main',
  data jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.portfolio_content enable row level security;

drop policy if exists "Public can read portfolio content" on public.portfolio_content;
create policy "Public can read portfolio content"
  on public.portfolio_content
  for select
  to anon, authenticated
  using (true);

-- Replace the email below if your Supabase admin account uses a different address.
drop policy if exists "Authenticated admin can insert portfolio content" on public.portfolio_content;
create policy "Authenticated admin can insert portfolio content"
  on public.portfolio_content
  for insert
  to authenticated
  with check ((auth.jwt() ->> 'email') = 'alianputratama@gmail.com');

drop policy if exists "Authenticated admin can update portfolio content" on public.portfolio_content;
create policy "Authenticated admin can update portfolio content"
  on public.portfolio_content
  for update
  to authenticated
  using ((auth.jwt() ->> 'email') = 'alianputratama@gmail.com')
  with check ((auth.jwt() ->> 'email') = 'alianputratama@gmail.com');

insert into storage.buckets (id, name, public)
values ('portfolio-assets', 'portfolio-assets', true)
on conflict (id) do nothing;

drop policy if exists "Public can view portfolio assets" on storage.objects;
create policy "Public can view portfolio assets"
  on storage.objects
  for select
  to anon, authenticated
  using (bucket_id = 'portfolio-assets');

drop policy if exists "Authenticated admin can upload portfolio assets" on storage.objects;
create policy "Authenticated admin can upload portfolio assets"
  on storage.objects
  for insert
  to authenticated
  with check (
    bucket_id = 'portfolio-assets'
    and (auth.jwt() ->> 'email') = 'alianputratama@gmail.com'
  );

drop policy if exists "Authenticated admin can update portfolio assets" on storage.objects;
create policy "Authenticated admin can update portfolio assets"
  on storage.objects
  for update
  to authenticated
  using (
    bucket_id = 'portfolio-assets'
    and (auth.jwt() ->> 'email') = 'alianputratama@gmail.com'
  );
