-- Migration 003: conflict-safe backups. Apply after migrations 001 and 002.
begin;
alter table public.ad_learning_backup add column revision bigint not null default 1 check(revision>0);
revoke insert,update,delete on public.ad_learning_backup from authenticated;
create function public.ad_save_backup(p_expected bigint,p_payload jsonb) returns bigint language plpgsql security definer set search_path='' as $$
declare who uuid := (select auth.uid()); next_revision bigint;
begin
 if who is null then raise exception 'Authentication required' using errcode='42501'; end if;
 if p_expected is null or p_expected<0 or p_payload is null or jsonb_typeof(p_payload)<>'object' or octet_length(p_payload::text)>262144 then raise exception 'Invalid backup'; end if;
 if p_expected=0 then
   insert into public.ad_learning_backup(user_id,payload,revision) values(who,p_payload,1) on conflict(user_id) do nothing returning revision into next_revision;
 else
   update public.ad_learning_backup set payload=p_payload,revision=revision+1,updated_at=now() where user_id=who and revision=p_expected returning revision into next_revision;
 end if;
 if next_revision is null then raise exception 'Backup revision conflict; download latest backup and reconcile before retrying' using errcode='40001';end if;
 return next_revision;
end$$;
create function public.ad_delete_backup(p_expected bigint) returns boolean language plpgsql security definer set search_path='' as $$
declare who uuid := (select auth.uid());
begin
 if who is null then raise exception 'Authentication required' using errcode='42501';end if;
 if p_expected is null or p_expected<1 then raise exception 'Invalid revision';end if;
 delete from public.ad_learning_backup where user_id=who and revision=p_expected;
 if not found then raise exception 'Backup revision conflict; check latest revision' using errcode='40001';end if;
 return true;
end$$;
revoke all on function public.ad_save_backup(bigint,jsonb),public.ad_delete_backup(bigint) from public,anon,authenticated;
grant execute on function public.ad_save_backup(bigint,jsonb),public.ad_delete_backup(bigint) to authenticated;
commit;
