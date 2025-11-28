import { mockData } from './mockData'

// Helper to simulate delay
const delay = (ms = 500) => new Promise(resolve => setTimeout(resolve, ms))

export const mockService = {
  // Auth
  signIn: async (email, password) => {
    await delay()
    const user = mockData.users.find(u => u.email === email && u.password === password)
    if (!user) throw new Error('Invalid credentials')
    // Return Supabase-like structure
    return {
       user: {
           id: user.id,
           email: user.email,
           user_metadata: { role: user.role, full_name: user.full_name }
       },
       session: { access_token: 'fake-jwt' }
    }
  },

  getUserProfile: async (id) => {
      await delay(200)
      return mockData.users.find(u => u.id === id)
  },

  // Generic Getters
  getBatches: async () => { await delay(200); return mockData.batches },
  getCourses: async () => { await delay(200); return mockData.courses },
  getTimeSlots: async () => { await delay(200); return mockData.timeSlots },
  getDayOrders: async () => { await delay(200); return mockData.dayOrders },
  getTeachers: async () => { await delay(200); return mockData.users.filter(u => u.role === 'teacher') },
  getStudents: async () => { await delay(200); return mockData.users.filter(u => u.role === 'student') },

  // Timetable
  getTimetable: async (filters = {}) => {
      await delay(200)
      let data = mockData.timetable.map(t => ({
          ...t,
          courses: mockData.courses.find(c => c.id === t.course_id),
          batches: mockData.batches.find(b => b.id === t.batch_id),
          teachers: mockData.users.find(u => u.id === t.teacher_id),
          time_slots: mockData.timeSlots.find(ts => ts.id === t.time_slot_id),
          day_orders: mockData.dayOrders.find(d => d.id === t.day_order_id),
      }))

      if (filters.teacher_id) data = data.filter(t => t.teacher_id === filters.teacher_id)
      if (filters.batch_id) data = data.filter(t => t.batch_id === filters.batch_id)

      return data
  },

  addTimetableEntry: async (entry) => {
      await delay()
      const newEntry = { ...entry, id: 'tt-' + Date.now() }
      mockData.timetable.push(newEntry)
      return newEntry
  },

  // Attendance
  getAttendance: async (studentId) => {
      await delay(200)
      if (studentId) return mockData.attendance.filter(a => a.student_id === studentId)
      return mockData.attendance
  },

  markAttendance: async (records) => {
      await delay()
      const newRecords = records.map(r => ({ ...r, id: 'att-' + Date.now() + Math.random() }))
      // Remove duplicates
      mockData.attendance = mockData.attendance.filter(a =>
          !newRecords.some(nr => nr.student_id === a.student_id && nr.date === a.date && nr.time_slot_id === a.time_slot_id)
      )
      mockData.attendance.push(...newRecords)
      return newRecords
  },

  // Fees
  getFeeDemands: async (studentId) => {
      await delay(200)
      if (studentId) return mockData.feeDemands.filter(f => f.student_id === studentId)
      return mockData.feeDemands
  },

  addFeeDemand: async (demand) => {
      await delay()
      const newDemand = { ...demand, id: 'fd-' + Date.now() }
      mockData.feeDemands.push(newDemand)
      return newDemand
  },

  getFeePayments: async () => { await delay(200); return mockData.feePayments },

  payFee: async (payment) => {
      await delay(1000)
      const newPayment = { ...payment, id: 'fp-' + Date.now() }
      mockData.feePayments.push(newPayment)
      return newPayment
  },

  // Leaves
  getLeaves: async (teacherId) => {
      await delay(200)
      if (teacherId) return mockData.leaves.filter(l => l.teacher_id === teacherId)
      return mockData.leaves
  },

  applyLeave: async (leave) => {
      await delay()
      const newLeave = { ...leave, id: 'lv-' + Date.now(), status: 'pending' }
      mockData.leaves.push(newLeave)
      return newLeave
  },

  updateLeaveStatus: async (id, status) => {
      await delay()
      const idx = mockData.leaves.findIndex(l => l.id === id)
      if (idx > -1) mockData.leaves[idx].status = status
  },

  // Admissions
  getAdmissions: async () => { await delay(200); return mockData.admissions },

  submitAdmission: async (data) => {
      await delay()
      const newAdm = { ...data, id: 'adm-' + Date.now(), status: 'applied' }
      mockData.admissions.push(newAdm)
      return newAdm
  },

  // Exams
  getExams: async () => { await delay(200); return mockData.exams },
  getExamSchedule: async () => { await delay(200); return mockData.examSchedule },
  scheduleExam: async (data) => {
      await delay()
      const newSch = { ...data, id: 'es-' + Date.now() }
      mockData.examSchedule.push(newSch)
      return newSch
  }
}
