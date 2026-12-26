-- The parent page (/parent): read-only progress for every student, opened with the parent code (app_settings 'parent_code'; the family code
-- never works here). Nothing in these functions can change a student's data. PINs, sign-in tokens, written answers, notes and logs are never returned.
-- Five wrong codes in a row pause new unlocks for 15 minutes. As in 006, a wrong code returns normally, because raising an error would undo the count.
create table if not exists private.parent_page_tries (one boolean primary key default true check (one), fails integer not null default 0, locked_until timestamptz);
insert into private.parent_page_tries default values on conflict do nothing;
create table if not exists private.parent_page_sessions (
  token_hash text primary key,
  code_hash text not null,            -- changing the parent code locks every device
  created_at timestamptz not null default now(),
  expires_at timestamptz not null
);
alter table private.parent_page_tries enable row level security;
alter table private.parent_page_sessions enable row level security;
revoke all on private.parent_page_tries, private.parent_page_sessions from public, anon, authenticated;

create or replace function private.pfhs_parent_code_hash()
returns text language sql stable security definer set search_path = ''
as $$ select encode(extensions.digest(lower(btrim(value)), 'sha256'), 'hex') from public.app_settings where key = 'parent_code' and btrim(value) <> ''; $$;
revoke all on function private.pfhs_parent_code_hash() from public, anon, authenticated;

-- Unlock: {ok, token}. p_remember keeps this device unlocked for 30 days, otherwise 12 hours.
create or replace function public.pfhs_parent_open(p_code text, p_remember boolean default false)
returns jsonb language plpgsql security definer set search_path = ''
as $$
declare t private.parent_page_tries%rowtype; want text; tok text;
begin
  select * into t from private.parent_page_tries for update;
  if t.locked_until > now() then return jsonb_build_object('ok', false, 'message', 'Too many wrong codes. Try again in 15 minutes.'); end if;
  want := private.pfhs_parent_code_hash();
  if want is null or encode(extensions.digest(lower(btrim(coalesce(p_code, ''))), 'sha256'), 'hex') <> want then
    update private.parent_page_tries set fails = case when fails >= 4 then 0 else fails + 1 end,
      locked_until = case when fails >= 4 then now() + interval '15 minutes' end where one;
    return jsonb_build_object('ok', false, 'message', 'That code is not right.');
  end if;
  update private.parent_page_tries set fails = 0, locked_until = null where one;
  delete from private.parent_page_sessions where expires_at < now();
  tok := encode(extensions.gen_random_bytes(32), 'hex');
  insert into private.parent_page_sessions(token_hash, code_hash, expires_at)
  values (encode(extensions.digest(tok, 'sha256'), 'hex'), want, now() + case when p_remember then interval '30 days' else interval '12 hours' end);
  return jsonb_build_object('ok', true, 'token', tok);
end;
$$;

-- Every student's progress records, exam grades, and questions answered per day. {ok:false} means the page is locked.
create or replace function public.pfhs_parent_data(p_token text)
returns jsonb language plpgsql stable security definer set search_path = ''
as $$
begin
  if not exists (select 1 from private.parent_page_sessions s where s.token_hash = encode(extensions.digest(coalesce(p_token, ''), 'sha256'), 'hex')
      and s.expires_at > now() and s.code_hash = private.pfhs_parent_code_hash()) then
    return jsonb_build_object('ok', false);
  end if;
  return jsonb_build_object('ok', true, 'students', (select coalesce(jsonb_agg(jsonb_build_object('id', p.id, 'name', p.name,
    'saved', (select coalesce(jsonb_object_agg(g.key, jsonb_build_object('v', g.value, 't', g.updated_at)), '{}'::jsonb) from public.progress g
      where g.profile_id = p.id and (g.key in ('sat-review-v1', 'sat-math-v1', 'sat-rw-v1', 'sat-tests-v1', 'sat-start-v1', 'vocab-word-progress-v1', 'vocab-question-progress-v1', 'college-prep-v1', 'site-recent-v1')
        or g.key ~ '-(mcq-progress|sections|last-nav|exams|cards)-v1$')),
    'grades', (select coalesce(jsonb_agg(jsonb_build_object('book', r.book, 'exam', r.exam, 'title', e.title, 'attempt', r.attempt, 'score', r.score, 'points', r.points, 'essay', r.essay_grade, 'at', r.submitted_at) order by r.submitted_at), '[]'::jsonb)
      from public.exam_results r join public.exams e using (book, exam) where r.profile_id = p.id),
    'days', (select coalesce(jsonb_agg(x), '[]'::jsonb) from (select (a.created_at at time zone 'America/New_York')::date as day, a.hub, count(*) as n, count(*) filter (where a.correct) as ok
      from public.attempts a where a.profile_id = p.id and a.created_at > now() - interval '30 days' group by 1, 2 order by 1) x)
  ) order by lower(p.name)), '[]'::jsonb) from public.profiles p));
end;
$$;

create or replace function public.pfhs_parent_close(p_token text)
returns void language sql security definer set search_path = ''
as $$ delete from private.parent_page_sessions where token_hash = encode(extensions.digest(coalesce(p_token, ''), 'sha256'), 'hex'); $$;

revoke all on function public.pfhs_parent_open(text, boolean), public.pfhs_parent_data(text), public.pfhs_parent_close(text) from public;
grant execute on function public.pfhs_parent_open(text, boolean), public.pfhs_parent_data(text), public.pfhs_parent_close(text) to anon, authenticated;
