import { http, HttpResponse } from 'msw'

// --- Mock Data Store (In-Memory for session) ---

// 1. Users
const users = [
  { id: 'user-admin-1', email: 'admin@test.com', role: 'admin', full_name: 'Admin User' },
  { id: 'user-teacher-1', email: 'teacher@test.com', role: 'teacher', full_name: 'Prof. Snape', employee_code: 'T001' },
  { id: 'user-teacher-2', email: 'teacher2@test.com', role: 'teacher', full_name: 'Prof. McGonagall', employee_code: 'T002' },
  { id: 'user-student-1', email: 'student@test.com', role: 'student', full_name: 'Harry Potter', roll_number: 'CS001', batch_id: 'batch-1' },
  { id: 'user-student-2', email: 'student2@test.com', role: 'student', full_name: 'Ron Weasley', roll_number: 'CS002', batch_id: 'batch-1' },
  { id: 'user-student-3', email: 'student3@test.com', role: 'student', full_name: 'Hermione Granger', roll_number: 'CS003', batch_id: 'batch-1' },
]

// 2. Batches
const batches = [
  { id: 'batch-1', name: 'CS-A-2024', semester: 5, academic_year: '2024-25' },
  { id: 'batch-2', name: 'CS-B-2024', semester: 5, academic_year: '2024-25' },
]

// 3. Courses
const courses = [
  { id: 'course-1', code: 'CS101', name: 'Potions', course_type: 'Theory', credits: 3 },
  { id: 'course-2', code: 'CS102', name: 'Transfiguration', course_type: 'Theory', credits: 4 },
  { id: 'course-3', code: 'CS103', name: 'Defense Against Dark Arts', course_type: 'Lab', credits: 2 },
]

// 4. Day Orders (Assume 5 days)
const dayOrders = [
  { id: 'day-1', day_number: 1, date: '2024-01-01', is_holiday: false },
  { id: 'day-2', day_number: 2, date: '2024-01-02', is_holiday: false },
  { id: 'day-3', day_number: 3, date: '2024-01-03', is_holiday: false },
  { id: 'day-4', day_number: 4, date: '2024-01-04', is_holiday: false },
  { id: 'day-5', day_number: 5, date: '2024-01-05', is_holiday: false },
]

// 5. Time Slots (8 slots)
const timeSlots = [
  { id: 'slot-1', slot_number: 1, start_time: '09:00', end_time: '10:00' },
  { id: 'slot-2', slot_number: 2, start_time: '10:00', end_time: '11:00' },
  { id: 'slot-3', slot_number: 3, start_time: '11:15', end_time: '12:15' }, // Break before
  { id: 'slot-4', slot_number: 4, start_time: '12:15', end_time: '13:15' },
  { id: 'slot-5', slot_number: 5, start_time: '14:00', end_time: '15:00' }, // Lunch
  { id: 'slot-6', slot_number: 6, start_time: '15:00', end_time: '16:00' },
  { id: 'slot-7', slot_number: 7, start_time: '16:00', end_time: '17:00' },
]

// 6. Timetable (Mutable in memory)
let timetable = [
  // Initial entry: Day 1, Slot 1, Batch 1, Teacher 1, Course 1
  {
    id: 'tt-1',
    batch_id: 'batch-1',
    course_id: 'course-1',
    teacher_id: 'user-teacher-1',
    day_order_id: 'day-1',
    time_slot_id: 'slot-1',
    room_number: 'Dungeon-1',
    is_lab: false
  }
]

// 7. Attendance (Mutable)
let attendance = []

// --- Helper Functions ---
const getQueryParams = (url) => {
    const params = {}
    url.searchParams.forEach((val, key) => {
        // Simple parser for PostgREST syntax like `eq.value`
        if (key.includes('eq.')) {
            // This is wrong, key is the column. Value is eq.something
        }
    })
    return url.searchParams
}


export const handlers = [
  // --- Auth Handlers ---
  http.post('https://mock.supabase.co/auth/v1/token', async ({ request }) => {
    const { email } = await request.json()
    const user = users.find(u => u.email === email)
    if (user) {
      return HttpResponse.json({
        access_token: 'mock-token-' + user.id,
        user: {
            id: user.id,
            email: user.email,
            user_metadata: { role: user.role, full_name: user.full_name }
        }
      })
    }
    return HttpResponse.json({ error: 'Invalid credentials' }, { status: 400 })
  }),

  http.get('https://mock.supabase.co/auth/v1/user', ({ request }) => {
    const token = request.headers.get('Authorization')?.split(' ')[1]
    const userId = token?.replace('mock-token-', '')
    const user = users.find(u => u.id === userId)
    if (user) return HttpResponse.json({ id: user.id, email: user.email, user_metadata: { role: user.role, full_name: user.full_name } })
    return HttpResponse.json({ error: 'User not found' }, { status: 404 })
  }),

  // --- Generic Data Getters ---
  http.get('https://mock.supabase.co/rest/v1/batches', () => HttpResponse.json(batches)),
  http.get('https://mock.supabase.co/rest/v1/courses', () => HttpResponse.json(courses)),
  http.get('https://mock.supabase.co/rest/v1/teachers', () => HttpResponse.json(users.filter(u => u.role === 'teacher'))),
  http.get('https://mock.supabase.co/rest/v1/students', ({request}) => {
    const url = new URL(request.url)
    const batchId = url.searchParams.get('batch_id')?.replace('eq.', '')
    if (batchId) {
        return HttpResponse.json(users.filter(u => u.role === 'student' && u.batch_id === batchId))
    }
    return HttpResponse.json(users.filter(u => u.role === 'student'))
  }),
  http.get('https://mock.supabase.co/rest/v1/day_orders', () => HttpResponse.json(dayOrders)),
  http.get('https://mock.supabase.co/rest/v1/time_slots', () => HttpResponse.json(timeSlots)),

  // --- Timetable Handlers ---
  http.get('https://mock.supabase.co/rest/v1/timetable', ({ request }) => {
    const url = new URL(request.url)
    const teacherId = url.searchParams.get('teacher_id')?.replace('eq.', '')
    const batchId = url.searchParams.get('batch_id')?.replace('eq.', '')

    let result = timetable
    if (teacherId) result = result.filter(t => t.teacher_id === teacherId)
    if (batchId) result = result.filter(t => t.batch_id === batchId)

    // Join logic (Mocking Supabase select(*, courses(*), ...))
    // We will just embed data manually for simplicity if needed, or frontend handles IDs
    // For this mock, let's return IDs and let frontend look up or we enrich
    // Actually, let's enrich standard joins to make frontend easier
    const enriched = result.map(t => ({
        ...t,
        courses: courses.find(c => c.id === t.course_id),
        batches: batches.find(b => b.id === t.batch_id),
        teachers: users.find(u => u.id === t.teacher_id),
        time_slots: timeSlots.find(ts => ts.id === t.time_slot_id),
        day_orders: dayOrders.find(d => d.id === t.day_order_id)
    }))

    return HttpResponse.json(enriched)
  }),

  http.post('https://mock.supabase.co/rest/v1/timetable', async ({ request }) => {
    const body = await request.json()
    // Conflict Check
    const conflict = timetable.find(t =>
        (t.teacher_id === body.teacher_id && t.day_order_id === body.day_order_id && t.time_slot_id === body.time_slot_id) ||
        (t.room_number === body.room_number && t.day_order_id === body.day_order_id && t.time_slot_id === body.time_slot_id) ||
        (t.batch_id === body.batch_id && t.day_order_id === body.day_order_id && t.time_slot_id === body.time_slot_id)
    )

    if (conflict) {
        return HttpResponse.json({
            message: 'Conflict detected: Teacher, Room or Batch is busy.',
            details: 'Unique constraint violation'
        }, { status: 409 })
    }

    const newEntry = { ...body, id: 'tt-' + Date.now() }
    timetable.push(newEntry)
    return HttpResponse.json(newEntry, { status: 201 })
  }),

  // --- Attendance Handlers ---
  http.post('https://mock.supabase.co/rest/v1/attendance', async ({ request }) => {
    // Handle upsert (array of records)
    const body = await request.json()
    const records = Array.isArray(body) ? body : [body]

    records.forEach(rec => {
        // Remove existing for same student/date/slot
        attendance = attendance.filter(a => !(a.student_id === rec.student_id && a.date === rec.date && a.time_slot_id === rec.time_slot_id))
        attendance.push({ ...rec, id: 'att-' + Date.now() + Math.random() })
    })

    return HttpResponse.json(records, { status: 201 })
  }),

  http.get('https://mock.supabase.co/rest/v1/attendance', ({ request }) => {
      // Basic filtering
      const url = new URL(request.url)
      const studentId = url.searchParams.get('student_id')?.replace('eq.', '')

      let result = attendance
      if (studentId) result = result.filter(a => a.student_id === studentId)

      return HttpResponse.json(result)
  }),

  // Edge function mock
  http.post('https://mock.supabase.co/functions/v1/send-attendance-sms', async () => {
      console.log('Mock: SMS Sent to Parents')
      return HttpResponse.json({ success: true, message: 'SMS Sent' })
  })
]
