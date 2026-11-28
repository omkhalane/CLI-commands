-- Apply in a dedicated Supabase project after reviewing policies.
begin;
create table if not exists public.ad_learning_backup (
  user_id uuid primary key references auth.users(id) on delete cascade,
  payload jsonb not null check (jsonb_typeof(payload)='object' and octet_length(payload::text)<=262144),
  updated_at timestamptz not null default now()
);
create table if not exists public.ad_roadmap_submission (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null check (char_length(title) between 1 and 100),
  graph jsonb not null check (jsonb_typeof(graph)='object' and octet_length(graph::text)<=65536),
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  created_at timestamptz not null default now()
);
create table if not exists public.ad_team (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  name text not null check (char_length(name) between 1 and 80),
  created_at timestamptz not null default now()
);
create table if not exists public.ad_team_member (
  team_id uuid not null references public.ad_team(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  primary key (team_id,user_id)
);
create table if not exists public.ad_team_progress (
  team_id uuid not null references public.ad_team(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  alias text not null check (char_length(alias) between 1 and 60),
  completed integer not null check (completed >= 0 and completed <= 10000),
  total integer not null check (total >= completed and total <= 10000),
  updated_at timestamptz not null default now(),
  primary key(team_id,user_id)
);
create schema if not exists ad_private;
revoke all on schema ad_private from public,anon,authenticated;
grant usage on schema ad_private to authenticated;
create or replace function ad_private.owns_team(t uuid) returns boolean language sql stable security definer set search_path='' as $$
  select exists(select 1 from public.ad_team where id=t and owner_id=(select auth.uid()))
$$;
create or replace function ad_private.in_team(t uuid) returns boolean language sql stable security definer set search_path='' as $$
  select ad_private.owns_team(t) or exists(select 1 from public.ad_team_member where team_id=t and user_id=(select auth.uid()))
$$;
revoke all on function ad_private.owns_team(uuid),ad_private.in_team(uuid) from public,anon,authenticated;
grant execute on function ad_private.owns_team(uuid),ad_private.in_team(uuid) to authenticated;
alter table public.ad_learning_backup enable row level security;
alter table public.ad_roadmap_submission enable row level security;
alter table public.ad_team enable row level security;
alter table public.ad_team_member enable row level security;
alter table public.ad_team_progress enable row level security;
revoke all on public.ad_learning_backup,public.ad_roadmap_submission,public.ad_team,public.ad_team_member,public.ad_team_progress from public,anon,authenticated;
grant select,insert,update,delete on public.ad_learning_backup to authenticated;
grant select on public.ad_roadmap_submission to anon,authenticated;
grant insert (user_id,title,graph) on public.ad_roadmap_submission to authenticated;
grant delete on public.ad_roadmap_submission to authenticated;
grant select,insert,delete on public.ad_team to authenticated;
grant select,insert,delete on public.ad_team_member to authenticated;
grant select,insert,update,delete on public.ad_team_progress to authenticated;
create policy backup_owner on public.ad_learning_backup for all to authenticated using (user_id=(select auth.uid())) with check (user_id=(select auth.uid()));
create policy roadmap_public on public.ad_roadmap_submission for select to anon,authenticated using (status='approved');
create policy roadmap_own on public.ad_roadmap_submission for select to authenticated using (user_id=(select auth.uid()));
create policy roadmap_submit on public.ad_roadmap_submission for insert to authenticated with check (user_id=(select auth.uid()) and status='pending');
create policy roadmap_delete on public.ad_roadmap_submission for delete to authenticated using (user_id=(select auth.uid()) and status='pending');
create policy team_read on public.ad_team for select to authenticated using (ad_private.in_team(id));
create policy team_create on public.ad_team for insert to authenticated with check (owner_id=(select auth.uid()));
create policy team_delete on public.ad_team for delete to authenticated using (owner_id=(select auth.uid()));
create policy member_read on public.ad_team_member for select to authenticated using (user_id=(select auth.uid()) or ad_private.owns_team(team_id));
create policy member_add on public.ad_team_member for insert to authenticated with check (ad_private.owns_team(team_id));
create policy member_delete on public.ad_team_member for delete to authenticated using (user_id=(select auth.uid()) or ad_private.owns_team(team_id));
create policy progress_read on public.ad_team_progress for select to authenticated using (ad_private.in_team(team_id));
create policy progress_write on public.ad_team_progress for insert to authenticated with check (ad_private.in_team(team_id) and user_id=(select auth.uid()));
create policy progress_update on public.ad_team_progress for update to authenticated using (ad_private.in_team(team_id) and user_id=(select auth.uid())) with check (ad_private.in_team(team_id) and user_id=(select auth.uid()));
create policy progress_delete on public.ad_team_progress for delete to authenticated using (user_id=(select auth.uid()) or ad_private.owns_team(team_id));
-- Remove published team progress when membership is revoked.
create or replace function ad_private.remove_member_progress() returns trigger language plpgsql security definer set search_path='' as $$begin delete from public.ad_team_progress where team_id=old.team_id and user_id=old.user_id; return old;end$$;
revoke all on function ad_private.remove_member_progress() from public,anon,authenticated;
drop trigger if exists ad_member_removed on public.ad_team_member;
create trigger ad_member_removed after delete on public.ad_team_member for each row execute function ad_private.remove_member_progress();
commit;
