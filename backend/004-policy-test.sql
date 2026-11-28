begin;
insert into auth.users(id) values ('00000000-0000-0000-0000-000000000031'),('00000000-0000-0000-0000-000000000032'),('00000000-0000-0000-0000-000000000033');
insert into ad_private.moderators values ('00000000-0000-0000-0000-000000000033');
insert into public.ad_roadmap_submission(id,user_id,title,graph,status) values ('10000000-0000-0000-0000-000000000031','00000000-0000-0000-0000-000000000031','Approved','{}','approved'),('10000000-0000-0000-0000-000000000032','00000000-0000-0000-0000-000000000031','Pending','{}','pending');
set local role authenticated;
select set_config('request.jwt.claim.sub','00000000-0000-0000-0000-000000000031',true);
select public.ad_post_comment('10000000-0000-0000-0000-000000000031','Alias','Test comment');
do $$begin
 if (select count(*) from public.ad_my_comments())<>1 then raise exception 'Own comment missing';end if;
 begin perform public.ad_moderate_comment((select id from public.ad_my_comments()),'approved');raise exception 'Unauthorized moderation';exception when insufficient_privilege then null;end;
 if (public.ad_set_roadmap_like('10000000-0000-0000-0000-000000000031',true)->>'count')::int<>1 then raise exception 'Like failed';end if;
 if (public.ad_set_roadmap_like('10000000-0000-0000-0000-000000000031',true)->>'count')::int<>1 then raise exception 'Like duplicated';end if;
end$$;
insert into public.ad_account_deletion_request(user_id) values ('00000000-0000-0000-0000-000000000031');
select set_config('request.jwt.claim.sub','00000000-0000-0000-0000-000000000032',true);
do $$begin
 if (select count(id) from public.ad_roadmap_comment)<>0 then raise exception 'Pending comment leaked';end if;
 if (select count(*) from public.ad_account_deletion_request)<>0 then raise exception 'Deletion request leaked';end if;
 if (public.ad_roadmap_reactions('10000000-0000-0000-0000-000000000031')->>'liked')::boolean then raise exception 'Reaction ownership leaked';end if;
 begin perform public.ad_moderation_history();raise exception 'Audit leaked';exception when insufficient_privilege then null;end;
 begin insert into public.ad_account_deletion_request(user_id) values ('00000000-0000-0000-0000-000000000033');raise exception 'Foreign deletion request allowed';exception when insufficient_privilege then null;end;
end$$;
select set_config('request.jwt.claim.sub','00000000-0000-0000-0000-000000000033',true);
select public.ad_moderate_comment((select id from public.ad_roadmap_comment where status='pending'),'approved');
do $$begin if (select count(*) from public.ad_moderation_history())<>1 then raise exception 'Missing audit';end if;end$$;
reset role;
set local role anon;
select set_config('request.jwt.claim.sub','',true);
do $$begin
 if (select count(id) from public.ad_roadmap_comment)<>1 then raise exception 'Approved comment unavailable';end if;
 begin perform author_id from public.ad_roadmap_comment;raise exception 'Author identity leaked';exception when insufficient_privilege then null;end;
 begin perform public.ad_set_roadmap_like('10000000-0000-0000-0000-000000000031',true);raise exception 'Anonymous write allowed';exception when insufficient_privilege then null;end;
end$$;
reset role;
set local role authenticated;
select set_config('request.jwt.claim.sub','00000000-0000-0000-0000-000000000031',true);
do $$begin
 if not public.ad_withdraw_comment((select id from public.ad_my_comments())) then raise exception 'Withdraw failed';end if;
 if (public.ad_set_roadmap_like('10000000-0000-0000-0000-000000000031',false)->>'count')::int<>0 then raise exception 'Unlike failed';end if;
end$$;
delete from public.ad_account_deletion_request where user_id='00000000-0000-0000-0000-000000000031';
reset role;
set local role anon;
select set_config('request.jwt.claim.sub','',true);
do $$begin if (select count(id) from public.ad_roadmap_comment)<>0 then raise exception 'Withdrawn comment visible';end if;end$$;
rollback;
