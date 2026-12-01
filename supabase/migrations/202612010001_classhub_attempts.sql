-- German learning-platform attempts. Account IDs and login tokens use the
-- existing RejHub community accounts; direct table access stays disabled.
create table if not exists public.classhub_attempts (
  id bigint generated always as identity primary key,
  user_id uuid not null references public.community_users(id) on delete cascade,
  skill text not null check (skill = any (array['pytania','polacz','zdania','liczby','czasowniki','opis']::text[])),
  item_key text not null check (length(item_key) between 1 and 64),
  correct boolean not null,
  created_at timestamptz not null default clock_timestamp()
);

create index if not exists classhub_attempts_user_created_idx
  on public.classhub_attempts (user_id, created_at desc, id desc);

alter table public.classhub_attempts enable row level security;
revoke all on public.classhub_attempts from public, anon, authenticated;

drop function if exists public.classhub_attempts_get(text);
create function public.classhub_attempts_get(p_token text)
returns jsonb
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  me record;
  records jsonb;
begin
  select * into me from public.community_session_user(p_token);
  if me.user_id is null then
    raise exception 'Nieprawidłowa sesja.' using errcode = '28000';
  end if;

  select coalesce(
    jsonb_agg(jsonb_build_object(
      'skill', recent.skill,
      'item_key', recent.item_key,
      'correct', recent.correct,
      'created_at', recent.created_at
    ) order by recent.created_at desc, recent.id desc),
    '[]'::jsonb
  ) into records
  from (
    select id, skill, item_key, correct, created_at
    from public.classhub_attempts
    where user_id = me.user_id
    order by created_at desc, id desc
    limit 600
  ) as recent;

  return jsonb_build_object('user_id', me.user_id, 'username', me.username, 'items', records);
end;
$$;

create or replace function public.classhub_attempts_save(p_token text, p_items jsonb)
returns integer
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  me record;
  item record;
  saved integer;
begin
  select * into me from public.community_session_user(p_token);
  if me.user_id is null then
    raise exception 'Nieprawidłowa sesja.' using errcode = '28000';
  end if;
  if p_items is null or jsonb_typeof(p_items) <> 'array'
     or length(p_items::text) > 24000
     or jsonb_array_length(p_items) > 100 then
    raise exception 'Nieprawidłowe dane postępów.' using errcode = '22023';
  end if;

  for item in select value from jsonb_array_elements(p_items) loop
    if jsonb_typeof(item.value) <> 'object'
       or item.value->>'skill' <> all(array['pytania','polacz','zdania','liczby','czasowniki','opis']::text[])
       or jsonb_typeof(item.value->'key') <> 'string'
       or length(item.value->>'key') not between 1 and 64
       or jsonb_typeof(item.value->'correct') <> 'boolean' then
      raise exception 'Nieprawidłowe dane postępów.' using errcode = '22023';
    end if;
  end loop;

  insert into public.classhub_attempts (user_id, skill, item_key, correct)
  select me.user_id, value->>'skill', value->>'key', (value->>'correct')::boolean
  from jsonb_array_elements(p_items);
  get diagnostics saved = row_count;
  return saved;
end;
$$;

revoke all on function public.classhub_attempts_get(text) from public, anon, authenticated;
revoke all on function public.classhub_attempts_save(text, jsonb) from public, anon, authenticated;
grant execute on function public.classhub_attempts_get(text) to anon, authenticated;
grant execute on function public.classhub_attempts_save(text, jsonb) to anon, authenticated;

notify pgrst, 'reload schema';
