-- Run this in Supabase SQL Editor if you see "permission denied for table products".
-- These SQL grants allow requests to reach Postgres; RLS policies still restrict rows/actions.
grant usage on schema public to anon, authenticated;

grant select on public.categories, public.products,
  public.product_images, public.product_variants to anon;

grant select, insert, update, delete on public.store_admins,
  public.categories, public.products, public.product_images,
  public.product_variants to authenticated;

grant select, update on public.orders to authenticated;
grant select on public.order_items to authenticated;

grant execute on function public.is_store_owner() to anon, authenticated;
grant execute on function public.place_order(jsonb, jsonb) to anon, authenticated;
