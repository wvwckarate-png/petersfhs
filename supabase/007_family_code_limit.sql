-- Already applied to petersfhs-study (2026-12-24).
-- Limits guesses at the family code: five wrong codes in a row pause new-profile creation for 15 minutes.
-- There is no profile to count against yet, so one shared row does the counting. Signing in is not affected.
-- As in 006, a wrong code returns normally with HTTP status 403, because raising an error would undo the count.
create table if not exists private.family_code_tries (
  one boolean primary key default true check (one),
  fails integer not null default 0,
  locked_until timestamptz
);
insert into private.family_code_tries default values on conflict do nothing;
alter table private.family_code_tries enable row level security;
revoke all on private.family_code_tries from public, anon, authenticated;

create or replace function public.pfhs_create_profile(p_name text, p_pin text, p_family_code text)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare code text; pid uuid; t private.family_code_tries%rowtype;
begin
  select * into t from private.family_code_tries for update;
  if t.locked_until is not null and t.locked_until > now() then
    raise exception 'too many wrong family codes; try again in a few minutes' using errcode = '28000';
  end if;
  select value into code from public.app_settings where key = 'family_code';
  if code is null or lower(btrim(coalesce(p_family_code, ''))) <> lower(btrim(code)) then
    update private.family_code_tries
       set fails = case when fails >= 4 then 0 else fails + 1 end,
           locked_until = case when fails >= 4 then now() + interval '15 minutes' else null end
     where one
     returning * into t;
    perform set_config('response.status', '403', true);
    return jsonb_build_object('code', '42501', 'message',
      case when t.locked_until is null then 'wrong family code' else 'too many wrong family codes; try again in 15 minutes' end);
  end if;
  update private.family_code_tries set fails = 0, locked_until = null where one;
  if p_pin !~ '^[0-9]{4,8}$' then
    raise exception 'PIN must be 4 to 8 digits' using errcode = '22023';
  end if;
  insert into public.profiles(name, pin_hash)
  values (btrim(p_name), extensions.crypt(p_pin, extensions.gen_salt('bf')))
  returning id into pid;
  return jsonb_build_object('id', pid, 'name', btrim(p_name), 'token', private.pfhs_new_session(pid));
exception when unique_violation then
  raise exception 'that name is already taken' using errcode = '23505';
end;
$$;
