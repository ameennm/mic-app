-- 8. TIMETABLE Table
-- Links batches, courses, teachers, and rooms to specific time slots.
create table public.timetable (
  id uuid default uuid_generate_v4() primary key,
  batch_id uuid references public.batches(id) not null,
  course_id uuid references public.courses(id) not null,
  teacher_id uuid references public.teachers(id) not null,
  day_order_id uuid references public.day_orders(id) not null, -- using ID instead of number for FK integrity
  time_slot_id uuid references public.time_slots(id) not null,
  room_number text not null,
  is_lab boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,

  -- Conflict Prevention Constraints
  -- 1. Batch cannot be in two places at once
  constraint unique_batch_slot unique (batch_id, day_order_id, time_slot_id),
  -- 2. Teacher cannot be in two places at once
  constraint unique_teacher_slot unique (teacher_id, day_order_id, time_slot_id),
  -- 3. Room cannot be used by two classes at once
  constraint unique_room_slot unique (room_number, day_order_id, time_slot_id)
);

-- RLS for timetable
alter table public.timetable enable row level security;
create policy "Read access for all authenticated users" on public.timetable
  for select using (auth.role() = 'authenticated');
create policy "Admins can manage timetable" on public.timetable
  for all using (
    exists (select 1 from public.users where id = auth.uid() and role = 'admin')
  );

-- 9. ATTENDANCE Table
create table public.attendance (
  id uuid default uuid_generate_v4() primary key,
  student_id uuid references public.students(id) not null,
  timetable_id uuid references public.timetable(id) not null,
  date date not null,
  time_slot_id uuid references public.time_slots(id) not null, -- Denormalized for easy querying
  attendance_type text check (attendance_type in ('present', 'absent', 'late', 'letoff', 'on_duty')) default 'present',
  status text default 'marked', -- marked, approved, etc.
  marked_by uuid references public.users(id),
  marked_at timestamp with time zone default timezone('utc'::text, now()),
  remarks text,

  -- Constraint: Student can have only one status per slot per date
  constraint unique_student_attendance unique (student_id, date, time_slot_id)
);

-- Indexes for Attendance Performance
create index idx_attendance_student_date on public.attendance(student_id, date);
create index idx_attendance_date_slot on public.attendance(date, time_slot_id);
create index idx_attendance_timetable on public.attendance(timetable_id);

-- RLS for attendance
alter table public.attendance enable row level security;
create policy "Students view own attendance" on public.attendance
  for select using (auth.uid() = student_id);
create policy "Teachers can view and insert attendance" on public.attendance
  for all using (
    exists (select 1 from public.users where id = auth.uid() and role in ('teacher', 'admin'))
  );

-- 10. SUPPORTING TABLES

-- Event Attendance (Non-timetable events)
create table public.event_attendance (
  id uuid default uuid_generate_v4() primary key,
  event_name text not null,
  date date not null,
  student_id uuid references public.students(id) not null,
  status text check (status in ('present', 'absent')),
  marked_by uuid references public.users(id)
);

-- Let-off Records (Early dismissal logs)
create table public.letoff_records (
  id uuid default uuid_generate_v4() primary key,
  batch_id uuid references public.batches(id) not null,
  date date not null,
  from_slot_id uuid references public.time_slots(id) not null,
  reason text,
  marked_by uuid references public.users(id)
);

-- Substitutions (Teacher replacements)
create table public.substitutions (
  id uuid default uuid_generate_v4() primary key,
  original_teacher_id uuid references public.teachers(id) not null,
  substitute_teacher_id uuid references public.teachers(id) not null,
  timetable_id uuid references public.timetable(id) not null,
  date date not null,
  reason text,
  status text default 'pending' -- pending, approved, rejected
);

-- Attendance Alerts (SMS Logs)
create table public.attendance_alerts (
  id uuid default uuid_generate_v4() primary key,
  student_id uuid references public.students(id) not null,
  date date not null,
  message text not null,
  sent_at timestamp with time zone default timezone('utc'::text, now()),
  sms_sent boolean default false
);
