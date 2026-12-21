-- Exams and grade book (project: petersfhs-study). The exam text and answer keys are NOT in this repo (the site and
-- repo are public): they live only in public.exams, which the browser cannot read directly. Questions are sent without
-- answers, grading happens here, and answers are shown only for an exam already turned in.

create table public.exams (
  book text not null,               -- the book's saved-progress key, e.g. 'ela9-beowulf'
  exam integer not null,            -- same number as the matching study unit
  title text not null,
  sections jsonb not null,          -- [{type: match|mc|essay, heading, notes?, items, choices?}]
  key jsonb not null,               -- {"<section>.<number>": "C" | {need, accept: [[words]], text}}
  points integer not null,
  primary key (book, exam)
);
create table public.exam_results (
  id bigint generated always as identity primary key,
  profile_id uuid not null references public.profiles(id) on delete cascade,
  book text not null,
  exam integer not null,
  attempt integer not null,
  answers jsonb not null check (pg_column_size(answers) <= 200000),
  marks jsonb not null,             -- {"<section>.<number>": 0 to 1}
  score numeric(7,2) not null,
  points integer not null,
  reviewed jsonb not null default '[]'::jsonb, -- items a parent has marked by hand
  essay_grade integer check (essay_grade between 0 and 100),
  submitted_at timestamptz not null default now(),
  foreign key (book, exam) references public.exams(book, exam),
  unique (profile_id, book, exam, attempt)
);
create table public.parent_tries (profile_id uuid primary key references public.profiles(id) on delete cascade, fails integer not null default 0, locked_until timestamptz);
alter table public.exams enable row level security;
alter table public.exam_results enable row level security;
alter table public.parent_tries enable row level security;
revoke all on public.exams, public.exam_results, public.parent_tries from public, anon, authenticated;

create or replace function private.pfhs_grade(p_key jsonb, p_answers jsonb)
returns jsonb
language sql
immutable
set search_path = ''
as $$
  select coalesce(jsonb_object_agg(k.key, case
    when jsonb_typeof(k.value) = 'string' then
      case when upper(btrim(coalesce(p_answers->>k.key, ''))) = upper(k.value #>> '{}') then 1 else 0 end
    else least(1, round((
      select count(*) from jsonb_array_elements(k.value->'accept') g
      where exists (select 1 from jsonb_array_elements_text(g) w where position(w in lower(coalesce(p_answers->>k.key, ''))) > 0)
    )::numeric / (k.value->>'need')::numeric, 2)) end), '{}'::jsonb)
  from jsonb_each(p_key) k;
$$;
create or replace function private.pfhs_total(p_marks jsonb)
returns numeric language sql immutable set search_path = ''
as $$ select coalesce(sum(value::numeric), 0) from jsonb_each_text(p_marks); $$;
revoke all on function private.pfhs_grade(jsonb, jsonb), private.pfhs_total(jsonb) from public, anon, authenticated;

-- The list of exams plus this student's results.
create or replace function public.pfhs_exam_home(p_token text)
returns jsonb language plpgsql security definer set search_path = ''
as $$
declare pid uuid;
begin
  pid := private.pfhs_auth(p_token);
  return jsonb_build_object(
    'exams', (select coalesce(jsonb_agg(jsonb_build_object('book', e.book, 'exam', e.exam, 'title', e.title, 'points', e.points) order by e.book, e.exam), '[]'::jsonb) from public.exams e),
    'results', (select coalesce(jsonb_agg(jsonb_build_object('id', r.id, 'book', r.book, 'exam', r.exam, 'attempt', r.attempt, 'score', r.score, 'points', r.points,
        'essay_grade', r.essay_grade, 'submitted_at', r.submitted_at) order by r.submitted_at), '[]'::jsonb)
      from public.exam_results r where r.profile_id = pid));
end;
$$;

-- One exam to take: questions only. If it was already taken, says so unless a retake is asked for.
create or replace function public.pfhs_exam_get(p_token text, p_book text, p_exam integer, p_retake boolean default false)
returns jsonb language plpgsql security definer set search_path = ''
as $$
declare pid uuid; ex public.exams%rowtype; last public.exam_results%rowtype;
begin
  pid := private.pfhs_auth(p_token);
  select * into ex from public.exams where book = p_book and exam = p_exam;
  if not found then raise exception 'exam not found' using errcode = 'P0002'; end if;
  select * into last from public.exam_results where profile_id = pid and book = p_book and exam = p_exam order by attempt desc limit 1;
  if found and not p_retake then return jsonb_build_object('taken', last.id); end if;
  return jsonb_build_object('book', ex.book, 'exam', ex.exam, 'title', ex.title, 'points', ex.points, 'sections', ex.sections, 'attempt', coalesce(last.attempt, 0) + 1);
end;
$$;

-- Turn in an exam: grades it and saves it as a new attempt. Sending the same attempt twice returns the saved one.
create or replace function public.pfhs_exam_submit(p_token text, p_book text, p_exam integer, p_attempt integer, p_answers jsonb)
returns jsonb language plpgsql security definer set search_path = ''
as $$
declare pid uuid; ex public.exams%rowtype; last public.exam_results%rowtype; m jsonb; rid bigint;
begin
  pid := private.pfhs_auth(p_token);
  if p_answers is null or jsonb_typeof(p_answers) <> 'object' then raise exception 'bad payload' using errcode = '22023'; end if;
  select * into ex from public.exams where book = p_book and exam = p_exam;
  if not found then raise exception 'exam not found' using errcode = 'P0002'; end if;
  perform 1 from public.profiles where id = pid for update; -- one at a time per student
  select * into last from public.exam_results where profile_id = pid and book = p_book and exam = p_exam order by attempt desc limit 1;
  if found and p_attempt is distinct from last.attempt + 1 then return jsonb_build_object('id', last.id); end if;
  m := private.pfhs_grade(ex.key, p_answers);
  insert into public.exam_results(profile_id, book, exam, attempt, answers, marks, score, points)
  values (pid, p_book, p_exam, coalesce(last.attempt, 0) + 1, p_answers, m, private.pfhs_total(m), ex.points)
  returning id into rid;
  return jsonb_build_object('id', rid);
end;
$$;

-- A turned-in exam, with the student's answers and the key.
create or replace function public.pfhs_exam_result(p_token text, p_id bigint)
returns jsonb language plpgsql security definer set search_path = ''
as $$
declare pid uuid; out jsonb;
begin
  pid := private.pfhs_auth(p_token);
  select jsonb_build_object('id', r.id, 'book', r.book, 'exam', r.exam, 'attempt', r.attempt, 'title', e.title, 'sections', e.sections, 'key', e.key,
      'answers', r.answers, 'marks', r.marks, 'score', r.score, 'points', r.points, 'reviewed', r.reviewed, 'essay_grade', r.essay_grade, 'submitted_at', r.submitted_at)
    into out from public.exam_results r join public.exams e using (book, exam) where r.id = p_id and r.profile_id = pid;
  if out is null then raise exception 'result not found' using errcode = 'P0002'; end if;
  return out;
end;
$$;

-- Parent tools, for the signed-in student's results. Needs the parent code: app_settings 'parent_code', or the family
-- code until one is set. Returns {ok:false} for a wrong code (an exception would undo the count of wrong tries).
--   p_action: 'check' | 'mark' (p_item, p_value 0 to 1) | 'essay' (p_value 0 to 100, null clears)
create or replace function public.pfhs_exam_parent(p_token text, p_code text, p_action text, p_id bigint default null, p_item text default null, p_value numeric default null)
returns jsonb language plpgsql security definer set search_path = ''
as $$
declare pid uuid; code text; t public.parent_tries%rowtype; r public.exam_results%rowtype;
begin
  pid := private.pfhs_auth(p_token);
  insert into public.parent_tries(profile_id) values (pid) on conflict do nothing;
  select * into t from public.parent_tries where profile_id = pid for update;
  if t.locked_until > now() then return jsonb_build_object('ok', false, 'message', 'Too many wrong codes. Try again in 15 minutes.'); end if;
  select value into code from public.app_settings where key in ('parent_code', 'family_code') order by key desc limit 1;
  if code is null or lower(btrim(coalesce(p_code, ''))) <> lower(btrim(code)) then
    update public.parent_tries set fails = case when fails >= 4 then 0 else fails + 1 end,
      locked_until = case when fails >= 4 then now() + interval '15 minutes' end where profile_id = pid;
    return jsonb_build_object('ok', false, 'message', 'That code is not right.');
  end if;
  update public.parent_tries set fails = 0, locked_until = null where profile_id = pid;
  if p_action = 'check' then return jsonb_build_object('ok', true); end if;
  select * into r from public.exam_results where id = p_id and profile_id = pid for update;
  if not found then raise exception 'result not found' using errcode = 'P0002'; end if;
  if p_action = 'mark' then
    if p_item is null or not (r.marks ? p_item) or p_value is null or p_value < 0 or p_value > 1 then raise exception 'bad mark' using errcode = '22023'; end if;
    r.marks := jsonb_set(r.marks, array[p_item], to_jsonb(round(p_value, 2)));
    update public.exam_results set marks = r.marks, score = private.pfhs_total(r.marks),
      reviewed = case when reviewed ? p_item then reviewed else reviewed || to_jsonb(p_item) end where id = r.id;
  elsif p_action = 'essay' then update public.exam_results set essay_grade = round(p_value) where id = r.id;
  else raise exception 'unknown action' using errcode = '22023';
  end if;
  return jsonb_build_object('ok', true);
end;
$$;

revoke all on function public.pfhs_exam_home(text), public.pfhs_exam_get(text, text, integer, boolean), public.pfhs_exam_submit(text, text, integer, integer, jsonb),
  public.pfhs_exam_result(text, bigint), public.pfhs_exam_parent(text, text, text, bigint, text, numeric) from public;
grant execute on function public.pfhs_exam_home(text), public.pfhs_exam_get(text, text, integer, boolean), public.pfhs_exam_submit(text, text, integer, integer, jsonb),
  public.pfhs_exam_result(text, bigint), public.pfhs_exam_parent(text, text, text, bigint, text, numeric) to anon, authenticated;

-- A separate parent code (so the family code the kids know cannot change grades): replace the word, then run.
-- insert into public.app_settings(key, value) values ('parent_code', 'YOUR-WORD-HERE') on conflict (key) do update set value = excluded.value;
