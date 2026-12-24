-- Already applied to petersfhs-study (2026-12-24).
-- Makes the PIN lockout work. Before this, a wrong PIN was counted and then "raise exception" rolled the count back,
-- so nobody was ever locked out. Now a wrong PIN returns normally (so the count is saved) and sets the HTTP status
-- to 403 with the same message the site already shows. Five wrong PINs in a row lock that profile for 15 minutes.
create or replace function private.pfhs_wrong_pin(p_profile_id uuid)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare until_at timestamptz;
begin
  update public.profiles
     set failed_attempts = case when failed_attempts >= 4 then 0 else failed_attempts + 1 end,
         locked_until = case when failed_attempts >= 4 then now() + interval '15 minutes' else null end
   where id = p_profile_id
   returning locked_until into until_at;
  perform set_config('response.status', '403', true);
  return jsonb_build_object('code', '28000', 'message',
    case when until_at is null then 'wrong PIN' else 'too many wrong PINs; try again in 15 minutes' end);
end;
$$;
revoke all on function private.pfhs_wrong_pin(uuid) from public, anon, authenticated;

create or replace function public.pfhs_login(p_profile_id uuid, p_pin text)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare rec public.profiles%rowtype;
begin
  select * into rec from public.profiles where id = p_profile_id for update;
  if not found then
    raise exception 'profile not found' using errcode = '28000';
  end if;
  if rec.locked_until is not null and rec.locked_until > now() then
    raise exception 'too many wrong PINs; try again in a few minutes' using errcode = '28000';
  end if;
  if rec.pin_hash = extensions.crypt(coalesce(p_pin, ''), rec.pin_hash) then
    update public.profiles set failed_attempts = 0, locked_until = null where id = rec.id;
    return jsonb_build_object('id', rec.id, 'name', rec.name, 'token', private.pfhs_new_session(rec.id));
  end if;
  return private.pfhs_wrong_pin(rec.id);
end;
$$;

create or replace function public.pfhs_rename_profile(p_token text, p_pin text, p_new_name text)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare pid uuid; rec public.profiles%rowtype; nn text;
begin
  pid := private.pfhs_auth(p_token);
  select * into rec from public.profiles where id = pid for update;
  if rec.locked_until is not null and rec.locked_until > now() then
    raise exception 'too many wrong PINs; try again in a few minutes' using errcode = '28000';
  end if;
  nn := btrim(coalesce(p_new_name, ''));
  if char_length(nn) < 1 or char_length(nn) > 40 then
    raise exception 'name must be 1 to 40 characters' using errcode = '22023';
  end if;
  if rec.pin_hash <> extensions.crypt(coalesce(p_pin, ''), rec.pin_hash) then
    return private.pfhs_wrong_pin(pid);
  end if;
  if exists (select 1 from public.profiles where name_key = lower(nn) and id <> pid) then
    raise exception 'that name is already taken' using errcode = '23505';
  end if;
  update public.profiles set name = nn, failed_attempts = 0, locked_until = null where id = pid;
  return jsonb_build_object('id', pid, 'name', nn);
end;
$$;
