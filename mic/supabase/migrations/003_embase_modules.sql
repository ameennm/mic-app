-- 11. FEES MODULE
-- Fee Demands
create table public.fee_demands (
  id uuid default uuid_generate_v4() primary key,
  student_id uuid references public.students(id) not null,
  fee_type text not null, -- e.g., 'Tuition Term 1', 'Exam Fee'
  amount numeric(10, 2) not null,
  due_date date not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Fee Payments
create table public.fee_payments (
  id uuid default uuid_generate_v4() primary key,
  demand_id uuid references public.fee_demands(id) not null,
  amount_paid numeric(10, 2) not null,
  payment_date timestamp with time zone default timezone('utc'::text, now()) not null,
  payment_method text check (payment_method in ('online', 'cash', 'cheque')),
  transaction_id text, -- for online mock
  status text default 'paid'
);

-- RLS
alter table public.fee_demands enable row level security;
alter table public.fee_payments enable row level security;

create policy "Admins manage fees" on public.fee_demands
  for all using (exists (select 1 from public.users where id = auth.uid() and role = 'admin'));
create policy "Students view own demands" on public.fee_demands
  for select using (student_id = auth.uid());

create policy "Admins manage payments" on public.fee_payments
  for all using (exists (select 1 from public.users where id = auth.uid() and role = 'admin'));
create policy "Students view own payments" on public.fee_payments
  for select using (
    exists (select 1 from public.fee_demands where id = demand_id and student_id = auth.uid())
  );


-- 12. LEAVE MODULE
-- Leave Applications
create table public.leave_applications (
  id uuid default uuid_generate_v4() primary key,
  teacher_id uuid references public.teachers(id) not null,
  from_date date not null,
  to_date date not null,
  leave_type text not null, -- 'Sick', 'Casual'
  reason text,
  status text default 'pending' check (status in ('pending', 'approved', 'rejected')),
  approved_by uuid references public.users(id),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- RLS
alter table public.leave_applications enable row level security;
create policy "Teachers view/create own leave" on public.leave_applications
  for all using (teacher_id = auth.uid());
create policy "Admins manage leaves" on public.leave_applications
  for all using (exists (select 1 from public.users where id = auth.uid() and role = 'admin'));


-- 13. ADMISSIONS & CERTIFICATES
-- Admissions (Mock of application process)
create table public.admissions (
  id uuid default uuid_generate_v4() primary key,
  applicant_name text not null,
  email text not null,
  phone text,
  course_id uuid references public.courses(id),
  status text default 'applied' check (status in ('applied', 'reviewed', 'admitted', 'rejected')),
  interview_slot timestamp with time zone,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Certificates
create table public.certificates (
  id uuid default uuid_generate_v4() primary key,
  student_id uuid references public.students(id) not null,
  type text not null, -- 'TC', 'Bonafide', 'Conduct'
  issued_date date default current_date,
  status text default 'generated'
);

-- RLS
alter table public.admissions enable row level security;
create policy "Admins manage admissions" on public.admissions
  for all using (exists (select 1 from public.users where id = auth.uid() and role = 'admin'));

alter table public.certificates enable row level security;
create policy "Admins manage certs" on public.certificates
  for all using (exists (select 1 from public.users where id = auth.uid() and role = 'admin'));
create policy "Students view own certs" on public.certificates
  for select using (student_id = auth.uid());


-- 14. EXAM MODULE
-- Exam Schedules
create table public.exams (
  id uuid default uuid_generate_v4() primary key,
  name text not null, -- 'Mid Term 2024'
  start_date date not null,
  end_date date not null
);

create table public.exam_schedule (
  id uuid default uuid_generate_v4() primary key,
  exam_id uuid references public.exams(id) not null,
  course_id uuid references public.courses(id) not null,
  date date not null,
  time_slot_id uuid references public.time_slots(id) not null,
  room_number text not null,
  invigilator_id uuid references public.teachers(id)
);

-- RLS
alter table public.exams enable row level security;
alter table public.exam_schedule enable row level security;
create policy "Read access all" on public.exams for select using (auth.role() = 'authenticated');
create policy "Read access all" on public.exam_schedule for select using (auth.role() = 'authenticated');
create policy "Admins manage exams" on public.exams
  for all using (exists (select 1 from public.users where id = auth.uid() and role = 'admin'));
create policy "Admins manage exam schedule" on public.exam_schedule
  for all using (exists (select 1 from public.users where id = auth.uid() and role = 'admin'));
