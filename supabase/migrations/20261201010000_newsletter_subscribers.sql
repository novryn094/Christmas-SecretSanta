-- Homepage "Join our Christmas community!" email sign-ups.

create table public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null check (char_length(email) <= 254 and email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  user_id uuid references public.profiles (id) on delete set null,
  source text not null default 'homepage' check (source in ('homepage', 'footer', 'dashboard')),
  created_at timestamptz not null default now()
);

create unique index newsletter_subscribers_email_key on public.newsletter_subscribers (lower(email));

alter table public.newsletter_subscribers enable row level security;

-- Anyone may sign up; nobody can list subscribers through the API.
create policy "Anyone can subscribe"
  on public.newsletter_subscribers for insert to anon, authenticated
  with check (user_id is null or user_id = (select auth.uid()));

revoke select, update, delete on public.newsletter_subscribers from anon, authenticated;
