-- Supabaseダッシュボード > SQL Editor で実行してください

-- 受講生テーブル
create table students (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  business_stage text not null,
  missing_element text not null,
  concern text not null,
  ideal_future text not null,
  monthly_goals text not null,
  main_activity text not null,
  note_to_risa text default '',
  created_at timestamp with time zone default now()
);

-- 日々の活動記録テーブル
create table daily_logs (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references students(id) on delete cascade,
  date date not null default current_date,
  group_consulting boolean default false,
  core_live boolean default false,
  seminar boolean default false,
  content_viewing boolean default false,
  sns_reel boolean default false,
  sns_threads boolean default false,
  sns_stories boolean default false,
  sns_live boolean default false,
  sales_offer boolean default false,
  description text default '',
  ai_message text default '',
  created_at timestamp with time zone default now(),
  unique(student_id, date)
);

-- インデックス
create index idx_daily_logs_student_id on daily_logs(student_id);
create index idx_daily_logs_date on daily_logs(date);
create index idx_students_name on students(name);

-- RLS (Row Level Security) を無効化（簡易版）
alter table students enable row level security;
alter table daily_logs enable row level security;

-- 全アクセス許可ポリシー（簡易版 - 本番では適切に設定）
create policy "Allow all access to students" on students for all using (true) with check (true);
create policy "Allow all access to daily_logs" on daily_logs for all using (true) with check (true);
