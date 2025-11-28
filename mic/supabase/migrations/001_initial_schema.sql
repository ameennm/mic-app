-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- 1. USERS Table
-- Stores profile information for all user types. Links to auth.users.
create table public.users (
  id uuid references auth.users not null primary key,
  email text unique not null,
  role text not null check (role in ('admin', 'teacher', 'student')),
  full_name text not null,
  phone text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- RLS for users
alter table public.users enable row level security;

create policy "Users can view their own profile" on public.users
  for select using (auth.uid() = id);

create policy "Admins can view all profiles" on public.users
  for select using (
    exists (select 1 from public.users where id = auth.uid() and role = 'admin')
  );

-- 2. BATCHES Table
create table public.batches (
  id uuid default uuid_generate_v4() primary key,
  name text not null,
  semester int not null,
  academic_year text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- RLS for batches
alter table public.batches enable row level security;
create policy "Read access for all authenticated users" on public.batches
  for select using (auth.role() = 'authenticated');
create policy "Admins can insert/update/delete batches" on public.batches
  for all using (
    exists (select 1 from public.users where id = auth.uid() and role = 'admin')
  );

-- 3. STUDENTS Table
create table public.students (
  id uuid references public.users(id) not null primary key,
  roll_number text unique not null,
  batch_id uuid references public.batches(id) not null,
  parent_phone text,
  total_attendance_percentage numeric(5, 2) default 0.00
);

-- RLS for students
alter table public.students enable row level security;
create policy "Students can view their own record" on public.students
  for select using (auth.uid() = id);
create policy "Teachers and Admins can view all students" on public.students
  for select using (
    exists (select 1 from public.users where id = auth.uid() and role in ('admin', 'teacher'))
  );

-- 4. TEACHERS Table
create table public.teachers (
  id uuid references public.users(id) not null primary key,
  employee_code text unique not null,
  department_id uuid, -- Keeping generic UUID as requested, references to a potential departments table
  can_mark_engage boolean default false
);

-- RLS for teachers
alter table public.teachers enable row level security;
create policy "Teachers can view their own record" on public.teachers
  for select using (auth.uid() = id);
create policy "Everyone can view teacher list" on public.teachers
  for select using (auth.role() = 'authenticated');

-- 5. COURSES Table
create table public.courses (
  id uuid default uuid_generate_v4() primary key,
  code text unique not null,
  name text not null,
  course_type text not null, -- e.g., 'Theory', 'Lab'
  credits int default 3,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- RLS for courses
alter table public.courses enable row level security;
create policy "Read access for all authenticated users" on public.courses
  for select using (auth.role() = 'authenticated');
create policy "Admins can manage courses" on public.courses
  for all using (
    exists (select 1 from public.users where id = auth.uid() and role = 'admin')
  );

-- 6. DAY_ORDERS Table
create table public.day_orders (
  id uuid default uuid_generate_v4() primary key,
  day_number int not null, -- e.g., 1 to 5 or 1 to 6
  date date unique not null,
  is_holiday boolean default false
);

-- RLS for day_orders
alter table public.day_orders enable row level security;
create policy "Read access for all authenticated users" on public.day_orders
  for select using (auth.role() = 'authenticated');
create policy "Admins can manage day orders" on public.day_orders
  for all using (
    exists (select 1 from public.users where id = auth.uid() and role = 'admin')
  );

-- 7. TIME_SLOTS Table
create table public.time_slots (
  id uuid default uuid_generate_v4() primary key,
  slot_number int not null,
  start_time time not null,
  end_time time not null,
  is_break boolean default false
);

-- RLS for time_slots
alter table public.time_slots enable row level security;
create policy "Read access for all authenticated users" on public.time_slots
  for select using (auth.role() = 'authenticated');
create policy "Admins can manage time slots" on public.time_slots
  for all using (
    exists (select 1 from public.users where id = auth.uid() and role = 'admin')
  );

-- Helper function to handle new user creation (optional, but good practice for Supabase)
-- Trigger to automatically create a public.users entry when a new auth.users is created
-- Note: This requires the frontend to update the record with role/name later,
-- or pass metadata. For simplicity in this SQL, we will assume manual insertion or app-level handling
-- but here is a trigger if needed for basic sync.
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.users (id, email, role, full_name)
  values (new.id, new.email, 'student', 'New User'); -- Default to student
  return new;
end;
$$ language plpgsql security definer;

-- create trigger on_auth_user_created
--   after insert on auth.users
--   for each row execute procedure public.handle_new_user();
