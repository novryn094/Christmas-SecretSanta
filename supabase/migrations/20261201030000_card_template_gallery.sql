-- Christmas Cards gallery: fixed template categories and per-user favourite templates.

alter table public.card_templates
  add constraint card_templates_category_check check (category in (
    'classic', 'winter-wonderland', 'santa-friends', 'elegant', 'cute', 'traditional', 'festive-treats'
  ));

create table public.card_template_favourites (
  user_id uuid not null references public.profiles (id) on delete cascade,
  template_id uuid not null references public.card_templates (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, template_id)
);

create index card_template_favourites_template_idx on public.card_template_favourites (template_id);

alter table public.card_template_favourites enable row level security;

create policy "Users read their own favourite templates"
  on public.card_template_favourites for select to authenticated
  using (user_id = (select auth.uid()));
create policy "Users add their own favourite templates"
  on public.card_template_favourites for insert to authenticated
  with check (user_id = (select auth.uid()));
create policy "Users remove their own favourite templates"
  on public.card_template_favourites for delete to authenticated
  using (user_id = (select auth.uid()));
