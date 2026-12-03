-- SecretSanta: initial schema
-- Tables, row-level security, helper functions and storage buckets.

-- ---------------------------------------------------------------------------
-- Shared helpers
-- ---------------------------------------------------------------------------

create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ---------------------------------------------------------------------------
-- profiles
-- ---------------------------------------------------------------------------

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text not null default 'Elf' check (char_length(display_name) between 1 and 60),
  avatar_url text,
  bio text check (char_length(bio) <= 500),
  email_notifications boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger profiles_set_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();

-- Create a profile row whenever someone signs up ("Initialize User Profile").
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, display_name)
  values (
    new.id,
    coalesce(
      nullif(trim(new.raw_user_meta_data ->> 'display_name'), ''),
      split_part(new.email, '@', 1),
      'Elf'
    )
  );
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ---------------------------------------------------------------------------
-- Gift Finder: gift_categories, gifts, wishlists
-- ---------------------------------------------------------------------------

create table public.gift_categories (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  icon text,
  sort_order int not null default 0
);

create table public.gifts (
  id uuid primary key default gen_random_uuid(),
  category_id uuid references public.gift_categories (id) on delete set null,
  name text not null,
  description text,
  price numeric(10, 2) check (price >= 0),
  currency text not null default 'USD',
  image_url text,
  external_url text,
  recipients text[] not null default '{}',   -- e.g. {kids, parents, friends}
  interests text[] not null default '{}',    -- e.g. {cooking, gaming}
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create index gifts_category_idx on public.gifts (category_id);
create index gifts_recipients_idx on public.gifts using gin (recipients);
create index gifts_interests_idx on public.gifts using gin (interests);

create table public.wishlists (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  gift_id uuid not null references public.gifts (id) on delete cascade,
  note text check (char_length(note) <= 300),
  priority smallint not null default 2 check (priority between 1 and 3),
  created_at timestamptz not null default now(),
  unique (user_id, gift_id)
);

-- ---------------------------------------------------------------------------
-- Christmas Cards: card_templates, christmas_cards
-- ---------------------------------------------------------------------------

create table public.card_templates (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  category text not null default 'classic',
  background_url text,
  default_message text not null default 'Merry Christmas!',
  default_font text not null default 'serif',
  default_text_color text not null default '#ffffff',
  default_background_color text not null default '#7f1d1d',
  is_active boolean not null default true,
  sort_order int not null default 0
);

create table public.christmas_cards (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  template_id uuid references public.card_templates (id) on delete set null,
  title text not null default 'My card' check (char_length(title) <= 100),
  recipient_name text check (char_length(recipient_name) <= 100),
  message text not null default '' check (char_length(message) <= 1000),
  font text not null default 'serif',
  text_color text not null default '#ffffff',
  background_color text not null default '#7f1d1d',
  photo_url text,          -- optional uploaded photo
  image_url text,          -- generated card image
  share_id uuid not null unique default gen_random_uuid(),
  is_public boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index christmas_cards_user_idx on public.christmas_cards (user_id);

create trigger christmas_cards_set_updated_at
  before update on public.christmas_cards
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- Games: games, game_scores, achievements, user_achievements
-- ---------------------------------------------------------------------------

create table public.games (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  description text,
  difficulties text[] not null default '{easy,medium,hard}',
  is_active boolean not null default true,
  sort_order int not null default 0
);

create table public.game_scores (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  game_id uuid not null references public.games (id) on delete cascade,
  difficulty text not null check (difficulty in ('easy', 'medium', 'hard')),
  score int not null check (score >= 0),
  duration_seconds int check (duration_seconds >= 0),
  created_at timestamptz not null default now()
);

create index game_scores_leaderboard_idx on public.game_scores (game_id, difficulty, score desc);
create index game_scores_user_idx on public.game_scores (user_id);

create table public.achievements (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  description text not null,
  icon text,
  points int not null default 10,
  criteria jsonb not null default '{}'
);

create table public.user_achievements (
  user_id uuid not null references public.profiles (id) on delete cascade,
  achievement_id uuid not null references public.achievements (id) on delete cascade,
  earned_at timestamptz not null default now(),
  primary key (user_id, achievement_id)
);

-- ---------------------------------------------------------------------------
-- Advent Calendar: advent_doors, advent_progress
-- ---------------------------------------------------------------------------

create table public.advent_doors (
  day smallint primary key check (day between 1 and 25),
  title text not null,
  surprise_type text not null check (surprise_type in ('fact', 'recipe', 'craft', 'story', 'game', 'reward')),
  content text not null,
  image_url text,
  reward_points int not null default 5
);

-- A door opens at local midnight in the earliest time zone (UTC+14), so nobody
-- is locked out early. The app also checks the visitor's own local date.
create or replace function public.advent_door_is_open(door_day smallint)
returns boolean
language sql
stable
set search_path = ''
as $$
  select extract(month from (now() at time zone 'Pacific/Kiritimati')) = 12
     and extract(day from (now() at time zone 'Pacific/Kiritimati')) >= door_day;
$$;

create table public.advent_progress (
  user_id uuid not null references public.profiles (id) on delete cascade,
  year smallint not null default extract(year from now())::smallint,
  day smallint not null references public.advent_doors (day) on delete cascade,
  opened_at timestamptz not null default now(),
  primary key (user_id, year, day)
);

-- ---------------------------------------------------------------------------
-- Secret Santa: groups, members, invitations, assignments
-- ---------------------------------------------------------------------------

create table public.secret_santa_groups (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.profiles (id) on delete cascade,
  name text not null check (char_length(name) between 1 and 80),
  description text check (char_length(description) <= 500),
  budget numeric(10, 2) check (budget >= 0),
  currency text not null default 'USD',
  join_deadline date,
  exchange_date date,
  status text not null default 'open' check (status in ('open', 'drawn', 'completed')),
  invite_code text not null unique default substr(replace(gen_random_uuid()::text, '-', ''), 1, 10),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (join_deadline is null or exchange_date is null or join_deadline <= exchange_date)
);

create trigger secret_santa_groups_set_updated_at
  before update on public.secret_santa_groups
  for each row execute function public.set_updated_at();

create table public.group_members (
  group_id uuid not null references public.secret_santa_groups (id) on delete cascade,
  user_id uuid not null references public.profiles (id) on delete cascade,
  role text not null default 'member' check (role in ('owner', 'member')),
  gift_preferences text check (char_length(gift_preferences) <= 1000),
  joined_at timestamptz not null default now(),
  primary key (group_id, user_id)
);

create index group_members_user_idx on public.group_members (user_id);

-- Invitations by email, so people without an account can be invited.
create table public.group_invitations (
  id uuid primary key default gen_random_uuid(),
  group_id uuid not null references public.secret_santa_groups (id) on delete cascade,
  email text not null check (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  token uuid not null unique default gen_random_uuid(),
  invited_by uuid not null references public.profiles (id) on delete cascade,
  status text not null default 'pending' check (status in ('pending', 'accepted', 'declined', 'expired')),
  created_at timestamptz not null default now(),
  expires_at timestamptz not null default now() + interval '14 days',
  unique (group_id, email)
);

-- Who gives to whom. Kept apart from group_members so each giver can only
-- ever read their own row.
create table public.secret_santa_assignments (
  group_id uuid not null references public.secret_santa_groups (id) on delete cascade,
  giver_id uuid not null references public.profiles (id) on delete cascade,
  receiver_id uuid not null references public.profiles (id) on delete cascade,
  revealed_at timestamptz,
  created_at timestamptz not null default now(),
  primary key (group_id, giver_id),
  unique (group_id, receiver_id),
  check (giver_id <> receiver_id)
);

create index secret_santa_assignments_giver_idx on public.secret_santa_assignments (giver_id);

-- Membership check used by policies. security definer avoids policy recursion
-- on group_members.
create or replace function public.is_group_member(target_group uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.group_members
    where group_id = target_group and user_id = (select auth.uid())
  );
$$;

create or replace function public.is_group_owner(target_group uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.secret_santa_groups
    where id = target_group and owner_id = (select auth.uid())
  );
$$;

-- The creator joins their own group as owner.
create or replace function public.add_group_owner_as_member()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.group_members (group_id, user_id, role)
  values (new.id, new.owner_id, 'owner');
  return new;
end;
$$;

create trigger secret_santa_groups_add_owner
  after insert on public.secret_santa_groups
  for each row execute function public.add_group_owner_as_member();

-- ---------------------------------------------------------------------------
-- notifications, community_posts
-- ---------------------------------------------------------------------------

create table public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  type text not null check (type in ('group_invite', 'group_joined', 'assignment_ready', 'achievement', 'advent', 'system')),
  title text not null,
  body text,
  link text,
  read_at timestamptz,
  created_at timestamptz not null default now()
);

create index notifications_user_idx on public.notifications (user_id, created_at desc);

create table public.community_posts (
  id uuid primary key default gen_random_uuid(),
  author_id uuid references public.profiles (id) on delete set null,
  section text not null check (section in ('explore', 'workshop')),
  title text not null check (char_length(title) between 1 and 150),
  body text not null check (char_length(body) <= 10000),
  image_url text,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index community_posts_section_idx on public.community_posts (section, created_at desc);

create trigger community_posts_set_updated_at
  before update on public.community_posts
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- RPCs (security definer; each checks the caller itself)
-- ---------------------------------------------------------------------------

-- Join a group with its invite code. Returns the group id.
create or replace function public.join_group(code text)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  me uuid := auth.uid();
  target public.secret_santa_groups;
begin
  if me is null then
    raise exception 'Sign in to join a group' using errcode = '42501';
  end if;

  select * into target from public.secret_santa_groups where invite_code = code;
  if target.id is null then
    raise exception 'Invite code not found' using errcode = 'P0002';
  end if;
  if target.status <> 'open' then
    raise exception 'This exchange has already drawn names' using errcode = 'P0001';
  end if;
  if target.join_deadline is not null and current_date > target.join_deadline then
    raise exception 'The join deadline has passed' using errcode = 'P0001';
  end if;

  insert into public.group_members (group_id, user_id)
  values (target.id, me)
  on conflict do nothing;

  update public.group_invitations
  set status = 'accepted'
  where group_id = target.id
    and lower(email) = lower((select auth.jwt() ->> 'email'))
    and status = 'pending';

  insert into public.notifications (user_id, type, title, link)
  select target.owner_id, 'group_joined',
         p.display_name || ' joined ' || target.name,
         '/my-groups'
  from public.profiles p
  where p.id = me and me <> target.owner_id;

  return target.id;
end;
$$;

-- Draw names ("Random Assignment"). Owner only, needs the minimum number of
-- members. Shuffles members and has each person give to the next one in the
-- shuffled circle, so nobody draws themselves.
create or replace function public.draw_secret_santa(target_group uuid, min_members int default 3)
returns int
language plpgsql
security definer
set search_path = ''
as $$
declare
  member_ids uuid[];
  n int;
  i int;
begin
  if not public.is_group_owner(target_group) then
    raise exception 'Only the organiser can draw names' using errcode = '42501';
  end if;

  perform 1 from public.secret_santa_groups
  where id = target_group and status = 'open'
  for update;
  if not found then
    raise exception 'Names have already been drawn for this exchange' using errcode = 'P0001';
  end if;

  select array_agg(user_id order by random()) into member_ids
  from public.group_members where group_id = target_group;
  n := coalesce(array_length(member_ids, 1), 0);

  if n < greatest(min_members, 3) then
    raise exception 'At least % members are needed to draw names (currently %)', greatest(min_members, 3), n
      using errcode = 'P0001';
  end if;

  for i in 1..n loop
    insert into public.secret_santa_assignments (group_id, giver_id, receiver_id)
    values (target_group, member_ids[i], member_ids[(i % n) + 1]);
  end loop;

  update public.secret_santa_groups set status = 'drawn' where id = target_group;

  insert into public.notifications (user_id, type, title, body, link)
  select gm.user_id, 'assignment_ready',
         'Names are drawn for ' || g.name,
         'Find out who you are buying for.',
         '/my-groups'
  from public.group_members gm
  join public.secret_santa_groups g on g.id = gm.group_id
  where gm.group_id = target_group;

  return n;
end;
$$;

-- Open an advent door: records progress and returns the door's content.
create or replace function public.open_advent_door(door_day smallint)
returns public.advent_doors
language plpgsql
security definer
set search_path = ''
as $$
declare
  me uuid := auth.uid();
  door public.advent_doors;
begin
  if me is null then
    raise exception 'Sign in to save your advent progress' using errcode = '42501';
  end if;
  if not public.advent_door_is_open(door_day) then
    raise exception 'Door % is still locked', door_day using errcode = 'P0001';
  end if;

  select * into door from public.advent_doors where day = door_day;

  insert into public.advent_progress (user_id, day)
  values (me, door_day)
  on conflict do nothing;

  return door;
end;
$$;

revoke execute on function public.join_group(text) from public, anon;
revoke execute on function public.draw_secret_santa(uuid, int) from public, anon;
revoke execute on function public.open_advent_door(smallint) from public, anon;
grant execute on function public.join_group(text) to authenticated;
grant execute on function public.draw_secret_santa(uuid, int) to authenticated;
grant execute on function public.open_advent_door(smallint) to authenticated;

-- ---------------------------------------------------------------------------
-- Row-level security
-- ---------------------------------------------------------------------------

alter table public.profiles enable row level security;
alter table public.gift_categories enable row level security;
alter table public.gifts enable row level security;
alter table public.wishlists enable row level security;
alter table public.card_templates enable row level security;
alter table public.christmas_cards enable row level security;
alter table public.games enable row level security;
alter table public.game_scores enable row level security;
alter table public.achievements enable row level security;
alter table public.user_achievements enable row level security;
alter table public.advent_doors enable row level security;
alter table public.advent_progress enable row level security;
alter table public.secret_santa_groups enable row level security;
alter table public.group_members enable row level security;
alter table public.group_invitations enable row level security;
alter table public.secret_santa_assignments enable row level security;
alter table public.notifications enable row level security;
alter table public.community_posts enable row level security;

-- profiles: display names are public (leaderboards, group member lists).
create policy "Profiles are viewable by everyone"
  on public.profiles for select using (true);
create policy "Users update their own profile"
  on public.profiles for update to authenticated
  using ((select auth.uid()) = id) with check ((select auth.uid()) = id);

-- Read-only catalogues.
create policy "Gift categories are public"
  on public.gift_categories for select using (true);
create policy "Active gifts are public"
  on public.gifts for select using (is_active);
create policy "Active card templates are public"
  on public.card_templates for select using (is_active);
create policy "Active games are public"
  on public.games for select using (is_active);
create policy "Achievements are public"
  on public.achievements for select using (true);
-- Door contents stay hidden until the door's date.
create policy "Advent doors are visible once open"
  on public.advent_doors for select using (public.advent_door_is_open(day));

-- wishlists: owner manages; a Secret Santa giver may read their receiver's list.
create policy "Users read their own wishlist or their recipient's"
  on public.wishlists for select to authenticated
  using (
    user_id = (select auth.uid())
    or exists (
      select 1 from public.secret_santa_assignments a
      where a.giver_id = (select auth.uid()) and a.receiver_id = wishlists.user_id
    )
  );
create policy "Users add to their own wishlist"
  on public.wishlists for insert to authenticated
  with check (user_id = (select auth.uid()));
create policy "Users edit their own wishlist"
  on public.wishlists for update to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create policy "Users remove from their own wishlist"
  on public.wishlists for delete to authenticated
  using (user_id = (select auth.uid()));

-- christmas_cards: owner manages; shared cards are public.
create policy "Users read their own cards and shared cards"
  on public.christmas_cards for select
  using (is_public or user_id = (select auth.uid()));
create policy "Users create their own cards"
  on public.christmas_cards for insert to authenticated
  with check (user_id = (select auth.uid()));
create policy "Users edit their own cards"
  on public.christmas_cards for update to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create policy "Users delete their own cards"
  on public.christmas_cards for delete to authenticated
  using (user_id = (select auth.uid()));

-- game_scores: public for leaderboards, insert-only for the player.
create policy "Scores are public"
  on public.game_scores for select using (true);
create policy "Players save their own scores"
  on public.game_scores for insert to authenticated
  with check (user_id = (select auth.uid()));

-- user_achievements: awarded by server code only.
create policy "Users read their own achievements"
  on public.user_achievements for select to authenticated
  using (user_id = (select auth.uid()));

-- advent_progress: written through open_advent_door().
create policy "Users read their own advent progress"
  on public.advent_progress for select to authenticated
  using (user_id = (select auth.uid()));

-- secret_santa_groups
create policy "Members read their groups"
  on public.secret_santa_groups for select to authenticated
  using (owner_id = (select auth.uid()) or public.is_group_member(id));
create policy "Users create groups they own"
  on public.secret_santa_groups for insert to authenticated
  with check (owner_id = (select auth.uid()));
create policy "Owners update their groups"
  on public.secret_santa_groups for update to authenticated
  using (owner_id = (select auth.uid())) with check (owner_id = (select auth.uid()));
create policy "Owners delete their groups"
  on public.secret_santa_groups for delete to authenticated
  using (owner_id = (select auth.uid()));

-- group_members: joined through join_group(); members see each other.
create policy "Members see fellow members"
  on public.group_members for select to authenticated
  using (public.is_group_member(group_id));
create policy "Members edit their own gift preferences"
  on public.group_members for update to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create policy "Members leave, or owners remove, before the draw"
  on public.group_members for delete to authenticated
  using (
    role <> 'owner'
    and (user_id = (select auth.uid()) or public.is_group_owner(group_id))
    and exists (
      select 1 from public.secret_santa_groups g
      where g.id = group_members.group_id and g.status = 'open'
    )
  );

-- group_invitations: owners manage; invitees can see their own.
create policy "Owners and invitees read invitations"
  on public.group_invitations for select to authenticated
  using (
    public.is_group_owner(group_id)
    or lower(email) = lower((select auth.jwt() ->> 'email'))
  );
create policy "Owners send invitations"
  on public.group_invitations for insert to authenticated
  with check (public.is_group_owner(group_id) and invited_by = (select auth.uid()));
create policy "Owners cancel invitations"
  on public.group_invitations for delete to authenticated
  using (public.is_group_owner(group_id));

-- secret_santa_assignments: each giver sees only their own draw.
create policy "Givers see only their own assignment"
  on public.secret_santa_assignments for select to authenticated
  using (giver_id = (select auth.uid()));
create policy "Givers mark their assignment as revealed"
  on public.secret_santa_assignments for update to authenticated
  using (giver_id = (select auth.uid())) with check (giver_id = (select auth.uid()));

-- notifications: created by server code; users read and dismiss their own.
create policy "Users read their notifications"
  on public.notifications for select to authenticated
  using (user_id = (select auth.uid()));
create policy "Users mark their notifications read"
  on public.notifications for update to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create policy "Users delete their notifications"
  on public.notifications for delete to authenticated
  using (user_id = (select auth.uid()));

-- community_posts
create policy "Published posts are public"
  on public.community_posts for select
  using (is_published or author_id = (select auth.uid()));
create policy "Users write their own posts"
  on public.community_posts for insert to authenticated
  with check (author_id = (select auth.uid()));
create policy "Users edit their own posts"
  on public.community_posts for update to authenticated
  using (author_id = (select auth.uid())) with check (author_id = (select auth.uid()));
create policy "Users delete their own posts"
  on public.community_posts for delete to authenticated
  using (author_id = (select auth.uid()));

-- Only the "revealed_at" column of an assignment may change from the client.
revoke update on public.secret_santa_assignments from authenticated;
grant update (revealed_at) on public.secret_santa_assignments to authenticated;
-- Members may only change their own gift preferences, not their role.
revoke update on public.group_members from authenticated;
grant update (gift_preferences) on public.group_members to authenticated;
-- Group status changes only through draw_secret_santa() or by the owner closing it.
-- Notifications: only read_at may change.
revoke update on public.notifications from authenticated;
grant update (read_at) on public.notifications to authenticated;

-- ---------------------------------------------------------------------------
-- Storage: avatars, card photos, generated card images
-- Files go in a folder named after the user's id: <user_id>/<file>.
-- ---------------------------------------------------------------------------

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
  ('avatars', 'avatars', true, 2097152, array['image/png', 'image/jpeg', 'image/webp']),
  ('card-photos', 'card-photos', true, 5242880, array['image/png', 'image/jpeg', 'image/webp']),
  ('card-images', 'card-images', true, 5242880, array['image/png', 'image/jpeg'])
on conflict (id) do nothing;

create policy "Users upload to their own folder"
  on storage.objects for insert to authenticated
  with check (
    bucket_id in ('avatars', 'card-photos', 'card-images')
    and (storage.foldername(name))[1] = (select auth.uid())::text
  );
create policy "Users replace files in their own folder"
  on storage.objects for update to authenticated
  using (
    bucket_id in ('avatars', 'card-photos', 'card-images')
    and (storage.foldername(name))[1] = (select auth.uid())::text
  );
create policy "Users delete files in their own folder"
  on storage.objects for delete to authenticated
  using (
    bucket_id in ('avatars', 'card-photos', 'card-images')
    and (storage.foldername(name))[1] = (select auth.uid())::text
  );
