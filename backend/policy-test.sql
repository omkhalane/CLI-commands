-- Run only in a disposable PostgreSQL database after creating the mock auth schema.
begin;
insert into auth.users(id) values ('00000000-0000-0000-0000-000000000001'),('00000000-0000-0000-0000-000000000002'),('00000000-0000-0000-0000-000000000003');
set local role authenticated;
select set_config('request.jwt.claim.sub','00000000-0000-0000-0000-000000000001',true);
insert into public.ad_learning_backup(user_id,payload) values ('00000000-0000-0000-0000-000000000001','{"version":1}');
insert into public.ad_roadmap_submission(user_id,title,graph) values ('00000000-0000-0000-0000-000000000001','Pending graph','{}');
insert into public.ad_team(id,owner_id,name) values ('10000000-0000-0000-0000-000000000001','00000000-0000-0000-0000-000000000001','Test team');
insert into public.ad_team_member values ('10000000-0000-0000-0000-000000000001','00000000-0000-0000-0000-000000000002');
select set_config('request.jwt.claim.sub','00000000-0000-0000-0000-000000000002',true);
do $$begin
if (select count(*) from public.ad_learning_backup)<>0 then raise exception 'Foreign backup leaked';end if;
if (select count(*) from public.ad_roadmap_submission)<>0 then raise exception 'Pending graph leaked';end if;
if (select count(*) from public.ad_team)<>1 then raise exception 'Member cannot read team';end if;
begin insert into public.ad_learning_backup(user_id,payload) values ('00000000-0000-0000-0000-000000000001','{}');raise exception 'Foreign backup insert allowed';exception when insufficient_privilege then null;end;
begin update public.ad_roadmap_submission set status='approved';raise exception 'Untrusted moderation allowed';exception when insufficient_privilege then null;end;
begin insert into public.ad_team_member values ('10000000-0000-0000-0000-000000000001','00000000-0000-0000-0000-000000000003');raise exception 'Unauthorized member invite allowed';exception when insufficient_privilege then null;end;
end$$;
insert into public.ad_team_progress(team_id,user_id,alias,completed,total) values ('10000000-0000-0000-0000-000000000001','00000000-0000-0000-0000-000000000002','Learner',2,10);
select set_config('request.jwt.claim.sub','00000000-0000-0000-0000-000000000003',true);
do $$begin
if (select count(*) from public.ad_team)<>0 or (select count(*) from public.ad_team_progress)<>0 then raise exception 'Team information leaked';end if;
end$$;
select set_config('request.jwt.claim.sub','00000000-0000-0000-0000-000000000001',true);
delete from public.ad_team_member where team_id='10000000-0000-0000-0000-000000000001' and user_id='00000000-0000-0000-0000-000000000002';
do $$begin if (select count(*) from public.ad_team_progress)<>0 then raise exception 'Revoked member progress not removed';end if;end$$;
reset role;
update public.ad_roadmap_submission set status='approved';
set local role anon;
do $$begin if (select count(*) from public.ad_roadmap_submission)<>1 then raise exception 'Approved roadmap unavailable';end if;end$$;
rollback;
