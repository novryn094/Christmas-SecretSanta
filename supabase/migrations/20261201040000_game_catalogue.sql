-- Games page: catalogue fields, play counts, favourite games and the overall leaderboard.

alter table public.games
  add column category text not null default 'arcade' check (category in (
    'puzzle', 'quiz', 'action', 'arcade', 'hidden-object', 'card', 'multiplayer'
  )),
  add column tagline text,
  add column image_url text,
  add column badge text check (badge in ('popular', 'hot', 'new')),
  add column rating numeric(2, 1) check (rating between 0 and 5),
  add column play_count integer not null default 0 check (play_count >= 0);

-- Every saved score counts as one play. Players can't update games themselves,
-- so the counter runs with the function owner's rights.
create function public.count_game_play()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  update public.games set play_count = play_count + 1 where id = new.game_id;
  return new;
end;
$$;

revoke execute on function public.count_game_play() from public, anon, authenticated;

create trigger game_scores_count_play
  after insert on public.game_scores
  for each row execute function public.count_game_play();

-- Overall leaderboard: each player's best score in every game, added together.
create function public.game_leaderboard(max_rows integer default 10)
returns table (user_id uuid, display_name text, avatar_url text, total_score bigint, place bigint)
language sql
stable
set search_path = ''
as $$
  with best as (
    select s.user_id, s.game_id, max(s.score) as best
    from public.game_scores s
    join public.games g on g.id = s.game_id and g.is_active
    group by s.user_id, s.game_id
  ),
  totals as (
    select b.user_id, sum(b.best)::bigint as total from best b group by b.user_id
  )
  select t.user_id, p.display_name, p.avatar_url, t.total, rank() over (order by t.total desc)
  from totals t
  join public.profiles p on p.id = t.user_id
  order by t.total desc, p.display_name
  limit least(greatest(max_rows, 1), 100);
$$;

grant execute on function public.game_leaderboard(integer) to anon, authenticated;

create table public.game_favourites (
  user_id uuid not null references public.profiles (id) on delete cascade,
  game_id uuid not null references public.games (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, game_id)
);

create index game_favourites_game_idx on public.game_favourites (game_id);

alter table public.game_favourites enable row level security;

create policy "Users read their own favourite games"
  on public.game_favourites for select to authenticated
  using (user_id = (select auth.uid()));
create policy "Users add their own favourite games"
  on public.game_favourites for insert to authenticated
  with check (user_id = (select auth.uid()));
create policy "Users remove their own favourite games"
  on public.game_favourites for delete to authenticated
  using (user_id = (select auth.uid()));
