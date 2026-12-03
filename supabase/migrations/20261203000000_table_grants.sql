-- Table-level permissions for the Data API roles.
--
-- Postgres checks two layers: GRANTs decide whether a role may touch a table at
-- all, then row-level security decides which rows. New Supabase projects no
-- longer grant every table to anon/authenticated automatically, so each table
-- states here what each role may do. RLS policies still limit the rows.
--
--   anon          visitors who aren't signed in
--   authenticated signed-in users
--   service_role  the server-only secret key (bypasses RLS; never sent to browsers)
--
-- New tables in later migrations must add their own grants.

-- Public catalogues and leaderboards: anyone may read.
grant select on
  public.profiles,
  public.gift_categories,
  public.gifts,
  public.card_templates,
  public.games,
  public.game_scores,
  public.achievements,
  public.advent_doors,
  public.christmas_cards,   -- RLS: only cards marked public, unless they're yours
  public.community_posts    -- RLS: only published posts, unless they're yours
to anon, authenticated;

-- Newsletter: anyone may sign up, nobody may read the list back.
grant insert on public.newsletter_subscribers to anon, authenticated;

-- Signed-in users: read their own data (RLS limits rows).
grant select on
  public.wishlists,
  public.user_achievements,
  public.advent_progress,
  public.secret_santa_groups,
  public.group_members,
  public.group_invitations,
  public.secret_santa_assignments,
  public.notifications,
  public.card_template_favourites,
  public.game_favourites
to authenticated;

-- Signed-in users: things they create, edit or remove.
grant update on public.profiles to authenticated;
grant insert, update, delete on public.wishlists to authenticated;
grant insert, update, delete on public.christmas_cards to authenticated;
grant insert on public.game_scores to authenticated;
grant insert, update, delete on public.secret_santa_groups to authenticated;
grant delete on public.group_members to authenticated;
grant insert, delete on public.group_invitations to authenticated;
grant delete on public.notifications to authenticated;
grant insert, update, delete on public.community_posts to authenticated;
grant insert, delete on public.card_template_favourites to authenticated;
grant insert, delete on public.game_favourites to authenticated;
-- Column-only updates (already granted in the first migration, repeated for clarity):
grant update (revealed_at) on public.secret_santa_assignments to authenticated;
grant update (gift_preferences) on public.group_members to authenticated;
grant update (read_at) on public.notifications to authenticated;

-- Advent progress, achievements and Secret Santa draws are written only by
-- database functions (open_advent_door, award_achievements, draw_secret_santa),
-- so users get no direct insert on those tables.

-- The secret key: full access for server-side jobs and edge functions,
-- including tables created later.
grant select, insert, update, delete on all tables in schema public to service_role;
grant usage, select on all sequences in schema public to service_role;
alter default privileges in schema public grant select, insert, update, delete on tables to service_role;
alter default privileges in schema public grant usage, select on sequences to service_role;
