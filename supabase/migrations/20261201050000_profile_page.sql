-- Profile page: where people are from, and points and rank from achievements and advent doors.

alter table public.profiles
  add column location text check (char_length(location) <= 80);

-- Points: each earned achievement's points plus each opened advent door's reward points.
-- Rank: 1 + the number of players with more points. user_achievements and
-- advent_progress are private to each user, so this runs with the owner's rights
-- and only ever returns the caller's own row.
create function public.my_points()
returns table (points bigint, place bigint, players bigint)
language sql
stable
security definer
set search_path = ''
as $$
  with earned as (
    select ua.user_id, a.points
    from public.user_achievements ua
    join public.achievements a on a.id = ua.achievement_id
    union all
    select ap.user_id, d.reward_points
    from public.advent_progress ap
    join public.advent_doors d on d.day = ap.day
  ),
  totals as (
    select user_id, sum(points)::bigint as total from earned group by user_id
  ),
  mine as (
    select coalesce((select total from totals where user_id = (select auth.uid())), 0) as total
  )
  select
    mine.total,
    case when mine.total > 0 then 1 + (select count(*) from totals where total > mine.total) end,
    (select count(*) from totals where total > 0)
  from mine
  where (select auth.uid()) is not null;
$$;

revoke execute on function public.my_points() from public, anon;
grant execute on function public.my_points() to authenticated;
