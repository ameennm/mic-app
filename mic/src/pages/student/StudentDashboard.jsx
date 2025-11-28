import React from 'react'
import { useQuery } from '@tanstack/react-query'
import { mockService } from '../../lib/mockService'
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

  // 1. Fetch Student Details
  const { data: studentRecord } = useQuery({
      queryKey: ['studentRecord', user?.id],
      queryFn: () => mockService.getUserProfile(user.id)
  })

  // 2. Fetch Timetable
  const { data: timetable } = useQuery({
      queryKey: ['myTimetable', studentRecord?.batch_id],
      queryFn: () => mockService.getTimetable({ batch_id: studentRecord?.batch_id }),
      enabled: !!studentRecord
  })

  // 3. Fetch Attendance Stats
  const { data: attendance } = useQuery({
      queryKey: ['myAttendance', user?.id],
      queryFn: () => mockService.getAttendance(user.id),
      enabled: !!user
  })

  // Calc Stats
  const totalClasses = attendance?.length || 0
  const presentCount = attendance?.filter(a => a.attendance_type === 'present').length || 0
  const absentCount = attendance?.filter(a => a.attendance_type === 'absent').length || 0
  const percentage = totalClasses ? ((presentCount / totalClasses) * 100).toFixed(1) : 0

  const chartData = [
    { name: 'Present', value: presentCount || 1, color: '#4caf50' }, // fallback 1 for visual if empty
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
