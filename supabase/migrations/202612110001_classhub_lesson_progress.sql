-- Additive, idempotent completions. No direct table access; tokens resolve the user.
create table public.classhub_lesson_progress (
  user_id uuid not null references public.community_users(id) on delete cascade,
  course text not null check (course in ('classhub-php-completed-materials-v2','classhub-pi-number-systems-v1','classhub-pi-logic-gates-v1','classhub-pi-digital-v1')),
  lesson text not null check (lesson ~ '^[a-z0-9][a-z0-9-]{0,95}$'),
  completed_at timestamptz not null default now(),
  primary key (user_id, course, lesson)
);
alter table public.classhub_lesson_progress enable row level security;
revoke all on public.classhub_lesson_progress from public, anon, authenticated;

create function public.classhub_lessons_sync(p_token text, p_items jsonb default '[]'::jsonb)
returns jsonb language plpgsql security definer set search_path = public, pg_temp as $$
declare me record; result jsonb;
begin
  select * into me from public.community_session_user(p_token);
  if me.user_id is null then
    raise exception 'Nieprawidłowa sesja.' using errcode = '28000';
  end if;
  if p_items is null or jsonb_typeof(p_items) <> 'array' then
    raise exception 'Nieprawidłowe dane.' using errcode = '22023';
  end if;
  if jsonb_array_length(p_items) > 500 or octet_length(p_items::text) > 100000 then
    raise exception 'Zbyt dużo danych.' using errcode = '22023';
  end if;
  if exists (select 1 from jsonb_array_elements(p_items) item where
    jsonb_typeof(item) is distinct from 'object' or
    jsonb_typeof(item->'course') is distinct from 'string' or
    jsonb_typeof(item->'lesson') is distinct from 'string' or
    (item->>'course') not in ('classhub-php-completed-materials-v2','classhub-pi-number-systems-v1','classhub-pi-logic-gates-v1','classhub-pi-digital-v1') or
    (item->>'lesson') !~ '^[a-z0-9][a-z0-9-]{0,95}$') then
    raise exception 'Nieprawidłowe dane.' using errcode = '22023';
  end if;
  insert into public.classhub_lesson_progress(user_id, course, lesson)
    select me.user_id, item->>'course', item->>'lesson' from jsonb_array_elements(p_items) item
    on conflict do nothing;
  select coalesce(jsonb_agg(jsonb_build_object('course',course,'lesson',lesson) order by course,lesson), '[]'::jsonb)
    into result from public.classhub_lesson_progress where user_id = me.user_id;
  return result;
end;
$$;
revoke all on function public.classhub_lessons_sync(text,jsonb) from public, anon, authenticated;
grant execute on function public.classhub_lessons_sync(text,jsonb) to anon, authenticated;
notify pgrst, 'reload schema';
