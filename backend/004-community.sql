-- Migration 004: moderated discussion, reactions and account deletion requests.
begin;
create table public.ad_roadmap_comment(
 id uuid primary key default gen_random_uuid(),
 roadmap_id uuid not null references public.ad_roadmap_submission(id) on delete cascade,
 author_id uuid not null references auth.users(id) on delete cascade,
 alias text not null check(char_length(alias) between 1 and 60),
 body text not null check(char_length(body) between 1 and 2000),
 status text not null default 'pending' check(status in ('pending','approved','rejected','withdrawn')),
 created_at timestamptz not null default now()
);
create index ad_comment_roadmap on public.ad_roadmap_comment(roadmap_id,status,created_at desc);
create index ad_comment_author on public.ad_roadmap_comment(author_id,created_at desc);
create table ad_private.roadmap_like(
 roadmap_id uuid not null references public.ad_roadmap_submission(id) on delete cascade,
 user_id uuid not null references auth.users(id) on delete cascade,
 created_at timestamptz not null default now(),
 primary key(roadmap_id,user_id)
);
create index ad_like_user on ad_private.roadmap_like(user_id);
create table ad_private.comment_audit(
 id bigint generated always as identity primary key,
 moderator_id uuid,
 target_id uuid not null,
 action text not null check(action in ('approved','rejected')),
 created_at timestamptz not null default now()
);
create table public.ad_account_deletion_request(
 user_id uuid primary key references auth.users(id) on delete cascade,
 requested_at timestamptz not null default now()
);
alter table public.ad_roadmap_comment enable row level security;
alter table public.ad_account_deletion_request enable row level security;
revoke all on public.ad_roadmap_comment,public.ad_account_deletion_request,ad_private.roadmap_like,ad_private.comment_audit from public,anon,authenticated;
grant select(id,roadmap_id,alias,body,status,created_at) on public.ad_roadmap_comment to anon,authenticated;
grant select,insert,delete on public.ad_account_deletion_request to authenticated;
create policy comment_public on public.ad_roadmap_comment for select to anon,authenticated using(status='approved' and exists(select 1 from public.ad_roadmap_submission s where s.id=roadmap_id and s.status='approved'));
create policy comment_own on public.ad_roadmap_comment for select to authenticated using(author_id=(select auth.uid()));
create policy comment_mod on public.ad_roadmap_comment for select to authenticated using(ad_private.is_moderator());
create policy deletion_own on public.ad_account_deletion_request for all to authenticated using(user_id=(select auth.uid())) with check(user_id=(select auth.uid()));
create function public.ad_post_comment(p_roadmap uuid,p_alias text,p_body text) returns uuid language plpgsql security definer set search_path='' as $$
declare who uuid:=(select auth.uid()); result uuid;
begin
 if who is null then raise exception 'Authentication required' using errcode='42501';end if;
 if p_alias is null or p_body is null or char_length(btrim(p_alias)) not between 1 and 60 or char_length(btrim(p_body)) not between 1 and 2000 then raise exception 'Invalid comment';end if;
 if not exists(select 1 from public.ad_roadmap_submission where id=p_roadmap and status='approved') then raise exception 'Roadmap unavailable';end if;
 perform pg_advisory_xact_lock(hashtextextended(who::text,1));
 if (select count(*) from public.ad_roadmap_comment where author_id=who and created_at>now()-interval '1 day')>=20 then raise exception 'Daily comment limit reached';end if;
 insert into public.ad_roadmap_comment(roadmap_id,author_id,alias,body) values(p_roadmap,who,btrim(p_alias),btrim(p_body)) returning id into result;
 return result;
end$$;
create function public.ad_my_comments() returns table(id uuid,roadmap_id uuid,alias text,body text,status text,created_at timestamptz) language sql stable security definer set search_path='' as $$
 select c.id,c.roadmap_id,c.alias,c.body,c.status,c.created_at from public.ad_roadmap_comment c where c.author_id=(select auth.uid()) order by c.created_at desc limit 100
$$;
create function public.ad_withdraw_comment(p_id uuid) returns boolean language plpgsql security definer set search_path='' as $$
begin
 if (select auth.uid()) is null then raise exception 'Authentication required' using errcode='42501';end if;
 update public.ad_roadmap_comment set status='withdrawn' where id=p_id and author_id=(select auth.uid()) and status<>'withdrawn';
 return found;
end$$;
create function public.ad_moderate_comment(p_id uuid,p_action text) returns void language plpgsql security definer set search_path='' as $$
begin
 if not ad_private.is_moderator() then raise exception 'Moderator required' using errcode='42501';end if;
 if p_action is null or p_action not in ('approved','rejected') then raise exception 'Invalid moderation action';end if;
 update public.ad_roadmap_comment set status=p_action where id=p_id and status<>'withdrawn';
 if not found then raise exception 'Comment unavailable';end if;
 insert into ad_private.comment_audit(moderator_id,target_id,action) values((select auth.uid()),p_id,p_action);
end$$;
create function public.ad_roadmap_reactions(p_roadmap uuid) returns jsonb language plpgsql stable security definer set search_path='' as $$
begin
 if not exists(select 1 from public.ad_roadmap_submission where id=p_roadmap and status='approved') then raise exception 'Roadmap unavailable';end if;
 return jsonb_build_object('count',(select count(*) from ad_private.roadmap_like where roadmap_id=p_roadmap),'liked',exists(select 1 from ad_private.roadmap_like where roadmap_id=p_roadmap and user_id=(select auth.uid())));
end$$;
create function public.ad_set_roadmap_like(p_roadmap uuid,p_liked boolean) returns jsonb language plpgsql security definer set search_path='' as $$
declare who uuid:=(select auth.uid());
begin
 if who is null then raise exception 'Authentication required' using errcode='42501';end if;
 if p_liked is null then raise exception 'Invalid reaction';end if;
 if not exists(select 1 from public.ad_roadmap_submission where id=p_roadmap and status='approved') then raise exception 'Roadmap unavailable';end if;
 perform pg_advisory_xact_lock(hashtextextended(who::text,2));
 if p_liked then
  if not exists(select 1 from ad_private.roadmap_like where roadmap_id=p_roadmap and user_id=who) and (select count(*) from ad_private.roadmap_like where user_id=who)>=2000 then raise exception 'Reaction limit reached';end if;
  insert into ad_private.roadmap_like(roadmap_id,user_id) values(p_roadmap,who) on conflict do nothing;
 else delete from ad_private.roadmap_like where roadmap_id=p_roadmap and user_id=who;
 end if;
 return public.ad_roadmap_reactions(p_roadmap);
end$$;
create function public.ad_moderation_history() returns table(kind text,target_id uuid,action text,created_at timestamptz) language plpgsql stable security definer set search_path='' as $$
begin
 if not ad_private.is_moderator() then raise exception 'Moderator required' using errcode='42501';end if;
 return query select a.kind,a.target_id,a.action,a.created_at from (
 select 'roadmap'::text as kind,m.roadmap_id as target_id,m.action,m.created_at from ad_private.moderation_audit m
 union all select 'comment'::text,c.target_id,c.action,c.created_at from ad_private.comment_audit c
 ) a order by a.created_at desc limit 100;
end$$;
revoke all on function public.ad_post_comment(uuid,text,text),public.ad_my_comments(),public.ad_withdraw_comment(uuid),public.ad_moderate_comment(uuid,text),public.ad_roadmap_reactions(uuid),public.ad_set_roadmap_like(uuid,boolean),public.ad_moderation_history() from public,anon,authenticated;
grant execute on function public.ad_post_comment(uuid,text,text),public.ad_my_comments(),public.ad_withdraw_comment(uuid),public.ad_moderate_comment(uuid,text),public.ad_set_roadmap_like(uuid,boolean),public.ad_moderation_history() to authenticated;
grant execute on function public.ad_roadmap_reactions(uuid) to anon,authenticated;
commit;
