import React, { useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { useAuthStore } from './store/authStore'
import { ThemeProvider } from '@mui/material/styles'
import CssBaseline from '@mui/material/CssBaseline'
import theme from './theme'

// Pages
import Login from './pages/Login'
import DashboardLayout from './layouts/DashboardLayout'
import TimetableBuilder from './pages/admin/TimetableBuilder'
import AttendanceMarking from './pages/teacher/AttendanceMarking'
import StudentDashboard from './pages/student/StudentDashboard'

// New Modules
import FeeDashboard from './pages/admin/FeeDashboard'
import FeePayment from './pages/student/FeePayment'
import LeaveApplication from './pages/teacher/LeaveApplication'
import LeaveRequests from './pages/admin/LeaveRequests'
import AdmissionWizard from './pages/admin/AdmissionWizard'
import ExamSetup from './pages/admin/ExamSetup'
import Certificates from './pages/student/Certificates'

// Protected Route Component
const RequireAuth = ({ children, allowedRoles }) => {
  const { user, role, loading } = useAuthStore()

  if (loading) return <div>Loading...</div>

  if (!user) {
    return <Navigate to="/login" replace />
  }

  if (allowedRoles && !allowedRoles.includes(role)) {
     // Redirect to their allowed dashboard or a 403 page
     return <Navigate to="/" replace />
  }

  return children
}

const queryClient = new QueryClient()

function App() {
  const { initializeAuth, role } = useAuthStore()

  useEffect(() => {
    initializeAuth()
  }, [initializeAuth])

  // Simple redirection based on role for the root path
  const HomeRedirect = () => {
    const { user, role } = useAuthStore()
    if (!user) return <Navigate to="/login" />
    if (role === 'admin') return <Navigate to="/admin/dashboard" />
    if (role === 'teacher') return <Navigate to="/teacher/dashboard" />
    if (role === 'student') return <Navigate to="/student/dashboard" />
    return <div>Unknown Role</div>
  }

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Router>
            <Routes>
                <Route path="/login" element={<Login />} />

                <Route path="/" element={<HomeRedirect />} />

                {/* Admin Routes */}
                <Route path="/admin" element={
                    <RequireAuth allowedRoles={['admin']}>
                        <DashboardLayout />
                    </RequireAuth>
                }>
                    <Route path="dashboard" element={<div>Admin Dashboard Content</div>} />
                    <Route path="timetable" element={<TimetableBuilder />} />
                    <Route path="fees" element={<FeeDashboard />} />
                    <Route path="admissions" element={<AdmissionWizard />} />
                    <Route path="leaves" element={<LeaveRequests />} />
                    <Route path="exams" element={<ExamSetup />} />
                </Route>

                {/* Teacher Routes */}
                <Route path="/teacher" element={
                    <RequireAuth allowedRoles={['teacher']}>
                        <DashboardLayout />
                    </RequireAuth>
                }>
                    <Route path="dashboard" element={<div>Teacher Dashboard</div>} />
                    <Route path="attendance" element={<AttendanceMarking />} />
                    <Route path="leave" element={<LeaveApplication />} />
                    <Route path="exams" element={<div>My Exam Duties</div>} />
                </Route>

                {/* Student Routes */}
                <Route path="/student" element={
                    <RequireAuth allowedRoles={['student']}>
                        <DashboardLayout />
                    </RequireAuth>
                }>
                    <Route path="dashboard" element={<StudentDashboard />} />
                    <Route path="attendance" element={<StudentDashboard />} />
                    <Route path="fees" element={<FeePayment />} />
                    <Route path="certificates" element={<Certificates />} />
                </Route>
            </Routes>
        </Router>
        <ToastContainer position="bottom-right" />
      </ThemeProvider>
    </QueryClientProvider>
  )
}

export default App
