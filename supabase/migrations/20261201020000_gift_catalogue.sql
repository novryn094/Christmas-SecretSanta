-- Gift Finder catalogue: the fields the Gift Finder page shows, plus what a
-- product feed from outside providers needs to update items in place.

alter table public.gifts
  alter column currency set default 'GBP',
  add column provider text,                      -- where the product came from, e.g. a shop's name
  add column provider_product_id text,           -- that provider's own id, so a re-import updates the row
  add column rating numeric(2, 1) check (rating between 0 and 5),
  add column review_count integer not null default 0 check (review_count >= 0),
  add column badge text check (badge in (
    'best-seller', 'popular', 'great-value', 'for-kids', 'christmas-favourite',
    'new', 'for-her', 'for-him', 'eco-friendly', 'under-20'
  )),
  add column updated_at timestamptz not null default now(),
  add constraint gifts_provider_product_key unique (provider, provider_product_id),
  add constraint gifts_provider_pair check ((provider is null) = (provider_product_id is null));

create trigger gifts_set_updated_at
  before update on public.gifts
  for each row execute function public.set_updated_at();

-- Sort orders offered on the page.
create index gifts_price_idx on public.gifts (price) where is_active;
create index gifts_popularity_idx on public.gifts (review_count desc, rating desc) where is_active;
create index gifts_created_idx on public.gifts (created_at desc) where is_active;
