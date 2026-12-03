-- =============================================================================
-- The Journal — Schema Multiusuário em Nuvem (Supabase / PostgreSQL)
-- Segurança garantida por Row Level Security (RLS) por auth.uid()
-- Escala padrão 12x36: 01/12/2026 = FOLGA
-- =============================================================================

create extension if not exists pgcrypto;

-- -----------------------------------------------------------------------------
-- Função utilitária para manter updated_at sempre atualizado
-- -----------------------------------------------------------------------------
create or replace function public.handle_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = timezone('utc', now());
  return new;
end;
$$;

-- -----------------------------------------------------------------------------
-- 1. Perfis de Usuário e Preferências da Escala 12x36
-- -----------------------------------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text not null default '',
  shift_reference_date date not null default date '2026-12-01',
  shift_reference_status text not null default 'folga'
    check (shift_reference_status in ('folga', 'plantao')),
  shift_type text not null default 'diurno'
    check (shift_type in ('diurno', 'noturno', 'personalizado')),
  shift_start_time text not null default '08:00',
  shift_end_time text not null default '20:00',
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

drop trigger if exists set_profiles_updated_at on public.profiles;
create trigger set_profiles_updated_at
  before update on public.profiles
  for each row execute function public.handle_updated_at();

-- Cria automaticamente o perfil quando um novo usuário se cadastra
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, display_name)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'display_name', split_part(new.email, '@', 1), '')
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- -----------------------------------------------------------------------------
-- 2. Entradas do Diário (uma página por data e usuário)
-- -----------------------------------------------------------------------------
create table if not exists public.journal_entries (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  entry_date date not null,
  title text not null default '',
  content text not null default '',
  gratitude text not null default '',
  highlights text not null default '',
  mood text null
    check (mood is null or mood in ('radiante', 'sereno', 'neutro', 'cansado', 'sobrecarregado')),
  energy smallint null
    check (energy is null or (energy >= 1 and energy <= 5)),
  is_favorite boolean not null default false,
  tags text[] not null default '{}',
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  unique (user_id, entry_date)
);

create index if not exists idx_journal_entries_user_date
  on public.journal_entries (user_id, entry_date desc);

drop trigger if exists set_journal_entries_updated_at on public.journal_entries;
create trigger set_journal_entries_updated_at
  before update on public.journal_entries
  for each row execute function public.handle_updated_at();

-- -----------------------------------------------------------------------------
-- 3. Tarefas & Intenções do Dia
-- -----------------------------------------------------------------------------
create table if not exists public.daily_tasks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  task_date date not null,
  text text not null,
  completed boolean not null default false,
  priority text not null default 'media'
    check (priority in ('alta', 'media', 'baixa')),
  position integer not null default 0,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_daily_tasks_user_date
  on public.daily_tasks (user_id, task_date);

drop trigger if exists set_daily_tasks_updated_at on public.daily_tasks;
create trigger set_daily_tasks_updated_at
  before update on public.daily_tasks
  for each row execute function public.handle_updated_at();

-- -----------------------------------------------------------------------------
-- 4. Hábitos Recorrentes (com filtro para Todos, Folga ou Plantão)
-- -----------------------------------------------------------------------------
create table if not exists public.habits (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  name text not null,
  category text not null default 'bem-estar',
  schedule_scope text not null default 'todos'
    check (schedule_scope in ('todos', 'folga', 'plantao')),
  accent_color text not null default '#713E4D',
  archived boolean not null default false,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_habits_user
  on public.habits (user_id, archived);

drop trigger if exists set_habits_updated_at on public.habits;
create trigger set_habits_updated_at
  before update on public.habits
  for each row execute function public.handle_updated_at();

-- -----------------------------------------------------------------------------
-- 5. Registros Diários de Hábitos
-- -----------------------------------------------------------------------------
create table if not exists public.habit_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  habit_id uuid not null references public.habits (id) on delete cascade,
  log_date date not null,
  completed boolean not null default true,
  created_at timestamptz not null default timezone('utc', now()),
  unique (user_id, habit_id, log_date)
);

create index if not exists idx_habit_logs_user_date
  on public.habit_logs (user_id, log_date desc);

-- -----------------------------------------------------------------------------
-- 6. Exceções / Ajustes Pontuais da Escala 12x36 (Trocas, Férias, etc.)
-- -----------------------------------------------------------------------------
create table if not exists public.shift_overrides (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  override_date date not null,
  status text not null
    check (status in ('plantao', 'folga', 'ferias', 'troca_plantao', 'troca_folga')),
  note text not null default '',
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  unique (user_id, override_date)
);

create index if not exists idx_shift_overrides_user_date
  on public.shift_overrides (user_id, override_date);

drop trigger if exists set_shift_overrides_updated_at on public.shift_overrides;
create trigger set_shift_overrides_updated_at
  before update on public.shift_overrides
  for each row execute function public.handle_updated_at();

-- -----------------------------------------------------------------------------
-- 7. Módulos Integrados da Plataforma (Rotina, Biblioteca, Bíblia, Radar,
--    Observações, Lab Criativo, Cursos, Acervo, Projetos, Revisões, Histórico)
-- -----------------------------------------------------------------------------
create table if not exists public.workspace_sections (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  section_key text not null,
  payload jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  unique (user_id, section_key)
);

create index if not exists idx_workspace_sections_user_key
  on public.workspace_sections (user_id, section_key);

drop trigger if exists set_workspace_sections_updated_at on public.workspace_sections;
create trigger set_workspace_sections_updated_at
  before update on public.workspace_sections
  for each row execute function public.handle_updated_at();

-- =============================================================================
-- ROW LEVEL SECURITY (RLS) — Isolamento Total por Usuário
-- =============================================================================

alter table public.profiles enable row level security;
alter table public.journal_entries enable row level security;
alter table public.daily_tasks enable row level security;
alter table public.habits enable row level security;
alter table public.habit_logs enable row level security;
alter table public.shift_overrides enable row level security;
alter table public.workspace_sections enable row level security;

-- Policies: profiles
drop policy if exists "profiles_select_own" on public.profiles;
create policy "profiles_select_own"
  on public.profiles for select
  using ((select auth.uid()) = id);

drop policy if exists "profiles_insert_own" on public.profiles;
create policy "profiles_insert_own"
  on public.profiles for insert
  with check ((select auth.uid()) = id);

drop policy if exists "profiles_update_own" on public.profiles;
create policy "profiles_update_own"
  on public.profiles for update
  using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);

drop policy if exists "profiles_delete_own" on public.profiles;
create policy "profiles_delete_own"
  on public.profiles for delete
  using ((select auth.uid()) = id);

-- Policies: journal_entries
drop policy if exists "journal_entries_select_own" on public.journal_entries;
create policy "journal_entries_select_own"
  on public.journal_entries for select
  using ((select auth.uid()) = user_id);

drop policy if exists "journal_entries_insert_own" on public.journal_entries;
create policy "journal_entries_insert_own"
  on public.journal_entries for insert
  with check ((select auth.uid()) = user_id);

drop policy if exists "journal_entries_update_own" on public.journal_entries;
create policy "journal_entries_update_own"
  on public.journal_entries for update
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

drop policy if exists "journal_entries_delete_own" on public.journal_entries;
create policy "journal_entries_delete_own"
  on public.journal_entries for delete
  using ((select auth.uid()) = user_id);

-- Policies: daily_tasks
drop policy if exists "daily_tasks_select_own" on public.daily_tasks;
create policy "daily_tasks_select_own"
  on public.daily_tasks for select
  using ((select auth.uid()) = user_id);

drop policy if exists "daily_tasks_insert_own" on public.daily_tasks;
create policy "daily_tasks_insert_own"
  on public.daily_tasks for insert
  with check ((select auth.uid()) = user_id);

drop policy if exists "daily_tasks_update_own" on public.daily_tasks;
create policy "daily_tasks_update_own"
  on public.daily_tasks for update
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

drop policy if exists "daily_tasks_delete_own" on public.daily_tasks;
create policy "daily_tasks_delete_own"
  on public.daily_tasks for delete
  using ((select auth.uid()) = user_id);

-- Policies: habits
drop policy if exists "habits_select_own" on public.habits;
create policy "habits_select_own"
  on public.habits for select
  using ((select auth.uid()) = user_id);

drop policy if exists "habits_insert_own" on public.habits;
create policy "habits_insert_own"
  on public.habits for insert
  with check ((select auth.uid()) = user_id);

drop policy if exists "habits_update_own" on public.habits;
create policy "habits_update_own"
  on public.habits for update
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

drop policy if exists "habits_delete_own" on public.habits;
create policy "habits_delete_own"
  on public.habits for delete
  using ((select auth.uid()) = user_id);

-- Policies: habit_logs
drop policy if exists "habit_logs_select_own" on public.habit_logs;
create policy "habit_logs_select_own"
  on public.habit_logs for select
  using ((select auth.uid()) = user_id);

drop policy if exists "habit_logs_insert_own" on public.habit_logs;
create policy "habit_logs_insert_own"
  on public.habit_logs for insert
  with check ((select auth.uid()) = user_id);

drop policy if exists "habit_logs_update_own" on public.habit_logs;
create policy "habit_logs_update_own"
  on public.habit_logs for update
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

drop policy if exists "habit_logs_delete_own" on public.habit_logs;
create policy "habit_logs_delete_own"
  on public.habit_logs for delete
  using ((select auth.uid()) = user_id);

-- Policies: shift_overrides
drop policy if exists "shift_overrides_select_own" on public.shift_overrides;
create policy "shift_overrides_select_own"
  on public.shift_overrides for select
  using ((select auth.uid()) = user_id);

drop policy if exists "shift_overrides_insert_own" on public.shift_overrides;
create policy "shift_overrides_insert_own"
  on public.shift_overrides for insert
  with check ((select auth.uid()) = user_id);

drop policy if exists "shift_overrides_update_own" on public.shift_overrides;
create policy "shift_overrides_update_own"
  on public.shift_overrides for update
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

drop policy if exists "shift_overrides_delete_own" on public.shift_overrides;
create policy "shift_overrides_delete_own"
  on public.shift_overrides for delete
  using ((select auth.uid()) = user_id);

-- Policies: workspace_sections
drop policy if exists "workspace_sections_select_own" on public.workspace_sections;
create policy "workspace_sections_select_own"
  on public.workspace_sections for select
  using ((select auth.uid()) = user_id);

drop policy if exists "workspace_sections_insert_own" on public.workspace_sections;
create policy "workspace_sections_insert_own"
  on public.workspace_sections for insert
  with check ((select auth.uid()) = user_id);

drop policy if exists "workspace_sections_update_own" on public.workspace_sections;
create policy "workspace_sections_update_own"
  on public.workspace_sections for update
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

drop policy if exists "workspace_sections_delete_own" on public.workspace_sections;
create policy "workspace_sections_delete_own"
  on public.workspace_sections for delete
  using ((select auth.uid()) = user_id);

-- -----------------------------------------------------------------------------
-- 8. Assinaturas Web Push (Notificações em Segundo Plano / App Fechado)
-- -----------------------------------------------------------------------------
create table if not exists public.push_subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  endpoint text not null,
  p256dh text not null,
  auth text not null,
  user_agent text not null default '',
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  unique (user_id, endpoint)
);

create index if not exists idx_push_subscriptions_user
  on public.push_subscriptions (user_id);

drop trigger if exists set_push_subscriptions_updated_at on public.push_subscriptions;
create trigger set_push_subscriptions_updated_at
  before update on public.push_subscriptions
  for each row execute function public.handle_updated_at();

-- -----------------------------------------------------------------------------
-- 9. Fila de Lembretes Agendados (Integrada à Programação do The Journal)
-- -----------------------------------------------------------------------------
create table if not exists public.scheduled_reminders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  reminder_key text not null,
  iso_date date not null,
  block_id text not null,
  title text not null,
  body text not null,
  target_url text not null default './',
  fire_at timestamptz not null,
  activity_start_at timestamptz not null,
  status text not null default 'pending'
    check (status in ('pending', 'sent', 'expired', 'cancelled')),
  sent_at timestamptz null,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  unique (user_id, reminder_key)
);

create index if not exists idx_scheduled_reminders_due
  on public.scheduled_reminders (status, fire_at);

create index if not exists idx_scheduled_reminders_user
  on public.scheduled_reminders (user_id, status, fire_at);

drop trigger if exists set_scheduled_reminders_updated_at on public.scheduled_reminders;
create trigger set_scheduled_reminders_updated_at
  before update on public.scheduled_reminders
  for each row execute function public.handle_updated_at();

alter table public.push_subscriptions enable row level security;
alter table public.scheduled_reminders enable row level security;

-- Policies: push_subscriptions
drop policy if exists "push_subscriptions_select_own" on public.push_subscriptions;
create policy "push_subscriptions_select_own"
  on public.push_subscriptions for select
  using ((select auth.uid()) = user_id);

drop policy if exists "push_subscriptions_insert_own" on public.push_subscriptions;
create policy "push_subscriptions_insert_own"
  on public.push_subscriptions for insert
  with check ((select auth.uid()) = user_id);

drop policy if exists "push_subscriptions_update_own" on public.push_subscriptions;
create policy "push_subscriptions_update_own"
  on public.push_subscriptions for update
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

drop policy if exists "push_subscriptions_delete_own" on public.push_subscriptions;
create policy "push_subscriptions_delete_own"
  on public.push_subscriptions for delete
  using ((select auth.uid()) = user_id);

-- Policies: scheduled_reminders
drop policy if exists "scheduled_reminders_select_own" on public.scheduled_reminders;
create policy "scheduled_reminders_select_own"
  on public.scheduled_reminders for select
  using ((select auth.uid()) = user_id);

drop policy if exists "scheduled_reminders_insert_own" on public.scheduled_reminders;
create policy "scheduled_reminders_insert_own"
  on public.scheduled_reminders for insert
  with check ((select auth.uid()) = user_id);

drop policy if exists "scheduled_reminders_update_own" on public.scheduled_reminders;
create policy "scheduled_reminders_update_own"
  on public.scheduled_reminders for update
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

drop policy if exists "scheduled_reminders_delete_own" on public.scheduled_reminders;
create policy "scheduled_reminders_delete_own"
  on public.scheduled_reminders for delete
  using ((select auth.uid()) = user_id);

