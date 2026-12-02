-- Phase 1 starter schema for Supabase / PostgreSQL.
-- Run in the Supabase SQL Editor in a development project.
-- public.users stores profile data; authentication remains in auth.users.

create type public.app_role as enum ('admin', 'teacher', 'student', 'parent');

create table public.users (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text not null,
  email text not null unique,
  role public.app_role not null default 'student',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.classes (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  grade_level smallint not null check (grade_level between 1 and 13),
  academic_year text not null,
  homeroom_teacher_id uuid references public.users (id) on delete set null,
  created_at timestamptz not null default now(),
  unique (name, academic_year)
);

create table public.subjects (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  subject_code text unique,
  description text,
  created_at timestamptz not null default now()
);

create table public.students (
  id uuid primary key default gen_random_uuid(),
  user_id uuid unique references public.users (id) on delete set null,
  admission_number text not null unique,
  class_id uuid references public.classes (id) on delete set null,
  parent_id uuid references public.users (id) on delete set null,
  date_of_birth date,
  enrolled_on date not null default current_date,
  created_at timestamptz not null default now()
);

create table public.grades (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.students (id) on delete cascade,
  subject_id uuid not null references public.subjects (id) on delete restrict,
  class_id uuid references public.classes (id) on delete set null,
  teacher_id uuid references public.users (id) on delete set null,
  term text not null,
  score numeric(6, 2) not null check (score >= 0),
  maximum_score numeric(6, 2) not null default 100 check (maximum_score > 0),
  graded_at date not null default current_date,
  created_at timestamptz not null default now(),
  check (score <= maximum_score)
);

create index classes_teacher_idx on public.classes (homeroom_teacher_id);
create index students_class_idx on public.students (class_id);
create index students_parent_idx on public.students (parent_id);
create index grades_student_idx on public.grades (student_id);
create index grades_subject_idx on public.grades (subject_id);
create index grades_class_idx on public.grades (class_id);

-- Before exposing these tables to real users, enable Row Level Security and
-- create policies that enforce the correct access for each app_role.
