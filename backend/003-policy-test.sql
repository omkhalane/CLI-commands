begin;
insert into auth.users(id) values ('00000000-0000-0000-0000-000000000021'),('00000000-0000-0000-0000-000000000022');
set local role authenticated;
select set_config('request.jwt.claim.sub','00000000-0000-0000-0000-000000000021',true);
do $$begin
 if public.ad_save_backup(0,'{"version":1}')<>1 then raise exception 'First revision failed';end if;
 if public.ad_save_backup(1,'{"version":1,"storage":{}}')<>2 then raise exception 'Revision increment failed';end if;
 begin perform public.ad_save_backup(1,'{}');raise exception 'Stale write accepted';exception when serialization_failure then null;end;
 begin perform public.ad_delete_backup(1);raise exception 'Stale delete accepted';exception when serialization_failure then null;end;
 begin update public.ad_learning_backup set payload='{}';raise exception 'Direct write permitted';exception when insufficient_privilege then null;end;
end$$;
select set_config('request.jwt.claim.sub','00000000-0000-0000-0000-000000000022',true);
do $$begin
 if (select count(*) from public.ad_learning_backup)<>0 then raise exception 'Foreign backup leaked';end if;
 begin perform public.ad_save_backup(2,'{}');raise exception 'Foreign write accepted';exception when serialization_failure then null;end;
 if public.ad_save_backup(0,'{}')<>1 then raise exception 'Second user backup failed';end if;
end$$;
select set_config('request.jwt.claim.sub','00000000-0000-0000-0000-000000000021',true);
do $$begin
 if (select revision from public.ad_learning_backup)<>2 then raise exception 'Revision changed';end if;
 if not public.ad_delete_backup(2) then raise exception 'Delete failed';end if;
 if (select count(*) from public.ad_learning_backup)<>0 then raise exception 'Delete not applied';end if;
end$$;
reset role;
set local role anon;
do $$begin
 begin perform public.ad_save_backup(0,'{}');raise exception 'Anonymous backup permitted';exception when insufficient_privilege then null;end;
end$$;
rollback;
