-- Tweetdle 0002: category dailies and puzzle difficulty.
-- Run once in Supabase -> SQL Editor (safe to run again), BEFORE `npm run seed`.
--
-- Category dailies reuse every table: their puzzles are numbered in their own
-- block (200001+, 300001+, ... see lib/topics.ts), so no new tables are needed.

-- How well known a puzzle's author is: easy = household name, hard = known mainly to fans.
alter table public.puzzles
  add column if not exists difficulty text
  check (difficulty is null or difficulty in ('easy', 'medium', 'hard'));

-- All-time board: the main daily only (numbers below 100000), so category
-- dailies and unlimited never change it.
create or replace function public.leaderboard_alltime(p_limit integer default 100)
returns table (user_id uuid, display_name text, value integer)
language sql
stable
security definer
set search_path = ''
as $$
  select t.user_id, p.display_name, t.total
    from (
      select r.user_id, sum(r.score)::integer as total, count(*) as played
        from public.results r
       where not r.imported
         and r.puzzle_number < 100000
       group by r.user_id
    ) t
    join public.profiles p on p.id = t.user_id
   where t.total > 0
   order by t.total desc, t.played asc, p.display_name asc
   limit p_limit;
$$;

revoke all on function public.leaderboard_alltime(integer) from public, anon, authenticated;
grant execute on function public.leaderboard_alltime(integer) to service_role;
