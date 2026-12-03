-- Award achievements automatically.
-- Each achievement's `criteria` names a count and the number needed, e.g. {"advent_doors": 7}.
-- After a user saves something that counts, award_achievements() checks every
-- achievement they haven't earned yet, records the new ones and sends a notification.

create function public.award_achievements(target_user uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  totals jsonb;
  earned record;
begin
  if target_user is null then
    return;
  end if;

  totals := jsonb_build_object(
    -- Doors opened in the user's best year, so "all 25" means one full calendar.
    'advent_doors', coalesce((
      select max(n) from (
        select count(*) as n from public.advent_progress where user_id = target_user group by year
      ) per_year
    ), 0),
    'cards', (select count(*) from public.christmas_cards where user_id = target_user),
    'scores', (select count(*) from public.game_scores where user_id = target_user),
    'wishlist', (select count(*) from public.wishlists where user_id = target_user),
    'groups_owned', (select count(*) from public.secret_santa_groups where owner_id = target_user)
  );

  for earned in
    insert into public.user_achievements (user_id, achievement_id)
    select target_user, a.id
    from public.achievements a
    where a.criteria <> '{}'::jsonb
      and not exists (
        select 1 from public.user_achievements ua
        where ua.user_id = target_user and ua.achievement_id = a.id
      )
      -- Every condition in the criteria must be met; unknown keys never are.
      and not exists (
        select 1 from jsonb_each_text(a.criteria) c
        where coalesce((totals ->> c.key)::bigint, -1) < c.value::bigint
      )
    on conflict do nothing
    returning achievement_id
  loop
    insert into public.notifications (user_id, type, title, body, link)
    select target_user, 'achievement', 'Achievement unlocked: ' || a.name,
           a.description || ' (+' || a.points || ' points)', '/profile'
    from public.achievements a
    where a.id = earned.achievement_id;
  end loop;
end;
$$;

-- Only the triggers below call it; nobody can award themselves achievements.
revoke execute on function public.award_achievements(uuid) from public, anon, authenticated;

create function public.award_achievements_trigger()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  -- Groups record their creator as owner_id; every other table uses user_id.
  perform public.award_achievements(
    (to_jsonb(new) ->> case when tg_table_name = 'secret_santa_groups' then 'owner_id' else 'user_id' end)::uuid
  );
  return null;
end;
$$;

revoke execute on function public.award_achievements_trigger() from public, anon, authenticated;

create trigger advent_progress_award after insert on public.advent_progress
  for each row execute function public.award_achievements_trigger();
create trigger christmas_cards_award after insert on public.christmas_cards
  for each row execute function public.award_achievements_trigger();
create trigger game_scores_award after insert on public.game_scores
  for each row execute function public.award_achievements_trigger();
create trigger wishlists_award after insert on public.wishlists
  for each row execute function public.award_achievements_trigger();
create trigger secret_santa_groups_award after insert on public.secret_santa_groups
  for each row execute function public.award_achievements_trigger();

-- Give existing users the achievements they have already qualified for.
select public.award_achievements(id) from public.profiles;
