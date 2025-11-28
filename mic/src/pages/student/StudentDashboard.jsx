import React from 'react'
import { useQuery } from '@tanstack/react-query'
import { supabase } from '../../lib/supabase'
import { useAuthStore } from '../../store/authStore'
import {
  Box,
  Typography,
  Paper,
  Grid,
  Card,
  CardContent,
  CircularProgress
} from '@mui/material'
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts'

const StudentDashboard = () => {
  const { user } = useAuthStore()

  // 1. Fetch Student Details (to get Batch ID)
  // Mock Note: In real app, we might store batch_id in metadata or context
  // Here we fetch from public.users -> public.students
  // But our mock /auth/user returns metadata. Let's assume we need to fetch student record
  const { data: studentRecord } = useQuery({
      queryKey: ['studentRecord', user?.id],
      queryFn: () => supabase.from('students').select('*').eq('id', user?.id).single().then(r => r.data)
  })

  // 2. Fetch Timetable
  const { data: timetable } = useQuery({
      queryKey: ['myTimetable', studentRecord?.batch_id],
      queryFn: () => supabase.from('timetable')
        .select('*, courses(*), teachers(*), time_slots(*), day_orders(*)')
        .eq('batch_id', studentRecord?.batch_id)
        .then(r => r.data),
      enabled: !!studentRecord
  })

  // 3. Fetch Attendance Stats
  const { data: attendance } = useQuery({
      queryKey: ['myAttendance', user?.id],
      queryFn: () => supabase.from('attendance').select('*').eq('student_id', user?.id).then(r => r.data),
      enabled: !!user
  })

  // Calc Stats
  const totalClasses = attendance?.length || 0
  const presentCount = attendance?.filter(a => a.attendance_type === 'present').length || 0
  const absentCount = attendance?.filter(a => a.attendance_type === 'absent').length || 0
  const percentage = totalClasses ? ((presentCount / totalClasses) * 100).toFixed(1) : 0

  const chartData = [
    { name: 'Present', value: presentCount, color: '#4caf50' },
    { name: 'Absent', value: absentCount, color: '#f44336' },
  ]

  return (
    <Box>
      <Typography variant="h4" gutterBottom>Student Dashboard</Typography>

      <Grid container spacing={3}>
        {/* Attendance Card */}
        <Grid item xs={12} md={4}>
            <Paper sx={{ p: 2, height: 300, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <Typography variant="h6">Attendance Overview</Typography>
                <Box sx={{ position: 'relative', width: '100%', height: '100%' }}>
                     <ResponsiveContainer>
                        <PieChart>
                            <Pie data={chartData} innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                                {chartData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.color} />
                                ))}
                            </Pie>
                            <Tooltip />
                        </PieChart>
                     </ResponsiveContainer>
                     <Box sx={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', textAlign: 'center' }}>
                        <Typography variant="h4">{percentage}%</Typography>
                        <Typography variant="caption">Present</Typography>
                     </Box>
                </Box>
            </Paper>
        </Grid>

        {/* Timetable Today */}
        <Grid item xs={12} md={8}>
            <Paper sx={{ p: 2, minHeight: 300 }}>
                <Typography variant="h6" gutterBottom>Today's Schedule (Day 1)</Typography>
                {/* Hardcoded Day 1 for demo since we don't have dynamic 'today' logic in mock fully */}
                <Grid container spacing={1}>
                    {timetable?.filter(t => t.day_orders?.day_number === 1).sort((a,b) => a.time_slots.slot_number - b.time_slots.slot_number).map(t => (
                        <Grid item xs={12} sm={6} md={4} key={t.id}>
                            <Card variant="outlined" sx={{ bgcolor: '#e3f2fd' }}>
                                <CardContent>
                                    <Typography variant="subtitle2" color="primary">{t.time_slots.start_time} - {t.time_slots.end_time}</Typography>
                                    <Typography variant="h6">{t.courses.code}</Typography>
                                    <Typography variant="body2">{t.courses.name}</Typography>
                                    <Typography variant="caption">{t.teachers.full_name}</Typography>
                                </CardContent>
                            </Card>
                        </Grid>
                    ))}
                    {(!timetable || timetable.filter(t => t.day_orders?.day_number === 1).length === 0) && (
                        <Typography variant="body1" sx={{ p: 2 }}>No classes scheduled for today.</Typography>
                    )}
                </Grid>
            </Paper>
        </Grid>
      </Grid>
    </Box>
  )
}

export default StudentDashboard
