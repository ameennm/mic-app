// Centralized Mock Data
export const mockData = {
  users: [
    // --- Admin ---
    { id: 'user-admin-1', email: 'admin@test.com', password: 'password', role: 'admin', full_name: 'Admin User', phone: '1234567890' },

    // --- Teachers ---
    { id: 'user-teacher-1', email: 'teacher@test.com', password: 'password', role: 'teacher', full_name: 'Prof. Severus Snape', phone: '0987654321', employee_code: 'T001' },
    { id: 'user-teacher-2', email: 'mcgonagall@test.com', password: 'password', role: 'teacher', full_name: 'Prof. Minerva McGonagall', phone: '0987654322', employee_code: 'T002' },
    { id: 'user-teacher-3', email: 'sprout@test.com', password: 'password', role: 'teacher', full_name: 'Prof. Pomona Sprout', phone: '0987654323', employee_code: 'T003' },
    { id: 'user-teacher-4', email: 'flitwick@test.com', password: 'password', role: 'teacher', full_name: 'Prof. Filius Flitwick', phone: '0987654324', employee_code: 'T004' },

    // --- Students (Batch 1: CS-A-2024) ---
    { id: 'user-student-1', email: 'student@test.com', password: 'password', role: 'student', full_name: 'Harry Potter', phone: '1112223333', roll_number: 'CS001', batch_id: 'batch-1' },
    { id: 'user-student-2', email: 'ron@test.com', password: 'password', role: 'student', full_name: 'Ron Weasley', phone: '1112223334', roll_number: 'CS002', batch_id: 'batch-1' },
    { id: 'user-student-3', email: 'hermione@test.com', password: 'password', role: 'student', full_name: 'Hermione Granger', phone: '1112223335', roll_number: 'CS003', batch_id: 'batch-1' },
    { id: 'user-student-4', email: 'neville@test.com', password: 'password', role: 'student', full_name: 'Neville Longbottom', phone: '1112223336', roll_number: 'CS004', batch_id: 'batch-1' },
    { id: 'user-student-5', email: 'draco@test.com', password: 'password', role: 'student', full_name: 'Draco Malfoy', phone: '1112223337', roll_number: 'CS005', batch_id: 'batch-1' },
    { id: 'user-student-6', email: 'luna@test.com', password: 'password', role: 'student', full_name: 'Luna Lovegood', phone: '1112223338', roll_number: 'CS006', batch_id: 'batch-1' },
    { id: 'user-student-7', email: 'ginny@test.com', password: 'password', role: 'student', full_name: 'Ginny Weasley', phone: '1112223339', roll_number: 'CS007', batch_id: 'batch-1' },
    { id: 'user-student-8', email: 'fred@test.com', password: 'password', role: 'student', full_name: 'Fred Weasley', phone: '1112223340', roll_number: 'CS008', batch_id: 'batch-1' },
    { id: 'user-student-9', email: 'george@test.com', password: 'password', role: 'student', full_name: 'George Weasley', phone: '1112223341', roll_number: 'CS009', batch_id: 'batch-1' },
    { id: 'user-student-10', email: 'cho@test.com', password: 'password', role: 'student', full_name: 'Cho Chang', phone: '1112223342', roll_number: 'CS010', batch_id: 'batch-1' },
  ],
  batches: [
    { id: 'batch-1', name: 'CS-A-2024', semester: 5, academic_year: '2024-25' },
    { id: 'batch-2', name: 'CS-B-2024', semester: 5, academic_year: '2024-25' },
  ],
  courses: [
    { id: 'course-1', code: 'CS101', name: 'Potions', course_type: 'Theory', credits: 3 },
    { id: 'course-2', code: 'CS102', name: 'Transfiguration', course_type: 'Theory', credits: 4 },
    { id: 'course-3', code: 'CS103', name: 'Herbology', course_type: 'Lab', credits: 2 },
    { id: 'course-4', code: 'CS104', name: 'Defense Against Dark Arts', course_type: 'Theory', credits: 3 },
    { id: 'course-5', code: 'CS105', name: 'Charms', course_type: 'Theory', credits: 3 },
  ],
  timeSlots: [
    { id: 'slot-1', slot_number: 1, start_time: '09:00', end_time: '10:00' },
    { id: 'slot-2', slot_number: 2, start_time: '10:00', end_time: '11:00' },
    { id: 'slot-3', slot_number: 3, start_time: '11:15', end_time: '12:15' },
    { id: 'slot-4', slot_number: 4, start_time: '12:15', end_time: '13:15' },
    { id: 'slot-5', slot_number: 5, start_time: '14:00', end_time: '15:00' }, // Lunch
    { id: 'slot-6', slot_number: 6, start_time: '15:00', end_time: '16:00' },
  ],
  dayOrders: [
    { id: 'day-1', day_number: 1, date: '2024-11-28', is_holiday: false }, // Assume this is "Today"
    { id: 'day-2', day_number: 2, date: '2024-11-29', is_holiday: false },
    { id: 'day-3', day_number: 3, date: '2024-11-30', is_holiday: false },
    { id: 'day-4', day_number: 4, date: '2024-12-01', is_holiday: false },
    { id: 'day-5', day_number: 5, date: '2024-12-02', is_holiday: false },
  ],
  timetable: [
     // --- Day 1 (Today) ---
     // Teacher 1 (Snape) - Slot 1 & 2
     { id: 'tt-1', batch_id: 'batch-1', course_id: 'course-1', teacher_id: 'user-teacher-1', day_order_id: 'day-1', time_slot_id: 'slot-1', room_number: 'Dungeon 1' },
     { id: 'tt-2', batch_id: 'batch-2', course_id: 'course-1', teacher_id: 'user-teacher-1', day_order_id: 'day-1', time_slot_id: 'slot-2', room_number: 'Dungeon 2' },
     // Teacher 2 (McGonagall) - Slot 3
     { id: 'tt-3', batch_id: 'batch-1', course_id: 'course-2', teacher_id: 'user-teacher-2', day_order_id: 'day-1', time_slot_id: 'slot-3', room_number: 'Tower 1' },

     // --- Day 2 ---
     { id: 'tt-4', batch_id: 'batch-1', course_id: 'course-4', teacher_id: 'user-teacher-1', day_order_id: 'day-2', time_slot_id: 'slot-1', room_number: 'Hall A' },
  ],
  attendance: [
      // Pre-fill some attendance for Student 1 (Harry) to show the chart
      { id: 'att-1', student_id: 'user-student-1', timetable_id: 'tt-100', date: '2024-11-20', time_slot_id: 'slot-1', attendance_type: 'present' },
      { id: 'att-2', student_id: 'user-student-1', timetable_id: 'tt-101', date: '2024-11-20', time_slot_id: 'slot-2', attendance_type: 'present' },
      { id: 'att-3', student_id: 'user-student-1', timetable_id: 'tt-102', date: '2024-11-21', time_slot_id: 'slot-1', attendance_type: 'absent' },
      { id: 'att-4', student_id: 'user-student-1', timetable_id: 'tt-103', date: '2024-11-21', time_slot_id: 'slot-2', attendance_type: 'present' },
  ],
  feeDemands: [
     { id: 'fd-1', student_id: 'user-student-1', fee_type: 'Tuition Term 1', amount: 50000, due_date: '2024-12-31', created_at: '2024-11-01' },
     { id: 'fd-2', student_id: 'user-student-1', fee_type: 'Lab Record Fee', amount: 2500, due_date: '2024-11-30', created_at: '2024-11-01' },
     { id: 'fd-3', student_id: 'user-student-2', fee_type: 'Tuition Term 1', amount: 50000, due_date: '2024-12-31', created_at: '2024-11-01' },
  ],
  feePayments: [
      // Harry paid Lab fee
      { id: 'fp-1', demand_id: 'fd-2', amount_paid: 2500, payment_date: '2024-11-15', payment_method: 'online', transaction_id: 'TXN-12345' }
  ],
  leaves: [
      { id: 'lv-1', teacher_id: 'user-teacher-1', from_date: '2024-11-10', to_date: '2024-11-11', leave_type: 'Sick', reason: 'Potion Accident', status: 'approved' },
      { id: 'lv-2', teacher_id: 'user-teacher-1', from_date: '2024-12-05', to_date: '2024-12-06', leave_type: 'Casual', reason: 'Ministry Visit', status: 'pending' }
  ],
  admissions: [
      { id: 'adm-1', applicant_name: 'Colin Creevey', email: 'colin@example.com', phone: '9876543210', course_id: 'course-1', status: 'applied', created_at: '2024-11-25' },
      { id: 'adm-2', applicant_name: 'Lavender Brown', email: 'lavender@example.com', phone: '9876543211', course_id: 'course-2', status: 'reviewed', created_at: '2024-11-26' }
  ],
  exams: [
      { id: 'ex-1', name: 'Winter Semester Finals', start_date: '2024-12-10', end_date: '2024-12-20' }
  ],
  examSchedule: [
      { id: 'es-1', exam_id: 'ex-1', course_id: 'course-1', date: '2024-12-10', time_slot_id: 'slot-1', room_number: 'Great Hall', invigilator_id: 'user-teacher-2' }
  ]
};
