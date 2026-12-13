-- CodeClimb question bank: question content is public only after review;
-- answer keys and explanations stay server-side.

create table if not exists public.topics (
  topic_code text primary key check (topic_code ~ '^PY-[A-Z]{3}$'),
  topic_name text not null check (length(btrim(topic_name)) > 0),
  created_at timestamptz not null default now()
);

create table if not exists public.questions (
  id text primary key check (id ~ '^PY[0-9]{6}$'),
  language text not null default 'Python' check (language = 'Python'),
  python_version text not null,
  topic_code text not null references public.topics(topic_code) on update cascade on delete restrict,
  subtopic text not null,
  difficulty text not null check (difficulty in ('beginner', 'elementary', 'intermediate', 'advanced', 'expert')),
  question_type text not null check (question_type in ('concept', 'code_trace', 'debugging', 'application', 'complexity')),
  learning_objective text not null,
  question_text text not null,
  code_language text,
  options jsonb not null check (jsonb_typeof(options) = 'array' and jsonb_array_length(options) = 4),
  tags jsonb not null check (jsonb_typeof(tags) = 'array' and jsonb_array_length(tags) >= 2),
  status text not null default 'draft' check (status in ('draft', 'published', 'archived')),
  created_at timestamptz not null default now()
);

create table if not exists public.question_answer_keys (
  question_id text primary key references public.questions(id) on delete cascade,
  correct_option_key text not null check (correct_option_key in ('A', 'B', 'C', 'D')),
  explanation text not null,
  option_explanations jsonb not null check (jsonb_typeof(option_explanations) = 'array' and jsonb_array_length(option_explanations) = 4),
  created_at timestamptz not null default now()
);

create index if not exists questions_practice_filter_idx
  on public.questions (topic_code, difficulty, id)
  where status = 'published';

create index if not exists questions_tags_idx
  on public.questions using gin (tags);

alter table public.topics enable row level security;
alter table public.questions enable row level security;
alter table public.question_answer_keys enable row level security;

revoke all on table public.topics from anon, authenticated;
revoke all on table public.questions from anon, authenticated;
revoke all on table public.question_answer_keys from anon, authenticated;
grant select on table public.topics to anon, authenticated;
grant select on table public.questions to anon, authenticated;
grant all on table public.topics to service_role;
grant all on table public.questions to service_role;
grant all on table public.question_answer_keys to service_role;

drop policy if exists "Topics are visible to learners" on public.topics;
create policy "Topics are visible to learners"
  on public.topics for select
  to anon, authenticated
  using (true);

drop policy if exists "Only published questions are visible to learners" on public.questions;
create policy "Only published questions are visible to learners"
  on public.questions for select
  to anon, authenticated
  using (status = 'published');

-- No anon or authenticated policy is intentionally created for answer keys.
