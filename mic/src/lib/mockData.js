// Centralized Mock Data
export const mockData = {
  users: [
    { id: 'user-admin-1', email: 'admin@test.com', password: 'password', role: 'admin', full_name: 'Admin User', phone: '1234567890' },
    { id: 'user-teacher-1', email: 'teacher@test.com', password: 'password', role: 'teacher', full_name: 'Prof. Snape', phone: '0987654321', employee_code: 'T001' },
    { id: 'user-student-1', email: 'student@test.com', password: 'password', role: 'student', full_name: 'Harry Potter', phone: '1112223333', roll_number: 'CS001', batch_id: 'batch-1' },
    { id: 'user-student-2', email: 'student2@test.com', password: 'password', role: 'student', full_name: 'Ron Weasley', phone: '1112223334', roll_number: 'CS002', batch_id: 'batch-1' },
  ],
  batches: [
    { id: 'batch-1', name: 'CS-A-2024', semester: 5, academic_year: '2024-25' },
    { id: 'batch-2', name: 'CS-B-2024', semester: 5, academic_year: '2024-25' },
  ],
  courses: [
    { id: 'course-1', code: 'CS101', name: 'Potions', course_type: 'Theory', credits: 3 },
    { id: 'course-2', code: 'CS102', name: 'Transfiguration', course_type: 'Theory', credits: 4 },
  ],
  timeSlots: [
    { id: 'slot-1', slot_number: 1, start_time: '09:00', end_time: '10:00' },
    { id: 'slot-2', slot_number: 2, start_time: '10:00', end_time: '11:00' },
    { id: 'slot-3', slot_number: 3, start_time: '11:15', end_time: '12:15' },
    { id: 'slot-4', slot_number: 4, start_time: '12:15', end_time: '13:15' },
    { id: 'slot-5', slot_number: 5, start_time: '14:00', end_time: '15:00' },
  ],
  dayOrders: [
    { id: 'day-1', day_number: 1, date: '2024-11-28', is_holiday: false }, // Today
    { id: 'day-2', day_number: 2, date: '2024-11-29', is_holiday: false },
  ],
  timetable: [
     { id: 'tt-1', batch_id: 'batch-1', course_id: 'course-1', teacher_id: 'user-teacher-1', day_order_id: 'day-1', time_slot_id: 'slot-1', room_number: 'Hall 1' }
  ],
  attendance: [],
  feeDemands: [
     { id: 'fd-1', student_id: 'user-student-1', fee_type: 'Tuition Term 1', amount: 5000, due_date: '2024-12-31', created_at: '2024-11-01' }
  ],
  feePayments: [],
  leaves: [],
  admissions: [],
  exams: [
      { id: 'ex-1', name: 'Mid Term 2024', start_date: '2024-10-01', end_date: '2024-10-10' }
  ],
  examSchedule: []
};
