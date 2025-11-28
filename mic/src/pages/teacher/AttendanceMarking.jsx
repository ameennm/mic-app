import React, { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { mockService } from '../../lib/mockService'
import { useAuthStore } from '../../store/authStore'
import { toast } from 'react-toastify'
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Button,
  Chip,
  CircularProgress
} from '@mui/material'
import { format } from 'date-fns'

const AttendanceMarking = () => {
  const { user } = useAuthStore()
  const queryClient = useQueryClient()
  const [selectedDate, setSelectedDate] = useState(format(new Date(), 'yyyy-MM-dd'))
  const [selectedSlot, setSelectedSlot] = useState('')

  // 1. Fetch Day Order for Date
  const { data: dayOrder } = useQuery({
    queryKey: ['dayOrder', selectedDate],
    queryFn: async () => {
        const orders = await mockService.getDayOrders()
        // Simple logic: If mock has exact date use it, else default to Day 1
        return orders.find(d => d.date === selectedDate) || orders[0]
    }
  })

  // 2. Fetch Teacher's Classes for that Day
  const { data: myClasses, isLoading: loadingClasses } = useQuery({
    queryKey: ['myClasses', user?.id, dayOrder?.id],
    queryFn: async () => {
        const allTimetable = await mockService.getTimetable({ teacher_id: user.id })
        return allTimetable.filter(t => t.day_order_id === dayOrder?.id)
    },
    enabled: !!dayOrder && !!user
  })

  // 3. Fetch Students
  const selectedClass = myClasses?.find(c => c.time_slot_id === selectedSlot)

  const { data: students, isLoading: loadingStudents } = useQuery({
    queryKey: ['students', selectedClass?.batch_id],
    queryFn: async () => {
        const allStudents = await mockService.getStudents()
        return allStudents.filter(s => s.batch_id === selectedClass?.batch_id)
            .map(s => ({ ...s, user: s })) // mock structure flatten
    },
    enabled: !!selectedClass
  })

  // 4. Local State
  const [attendanceState, setAttendanceState] = useState({})

  React.useEffect(() => {
    if (students) {
        const initial = {}
        students.forEach(s => initial[s.id] = 'present')
        setAttendanceState(initial)
    }
  }, [students])

  const toggleStatus = (studentId) => {
    const statuses = ['present', 'absent', 'late']
    const current = attendanceState[studentId] || 'present'
    const next = statuses[(statuses.indexOf(current) + 1) % statuses.length]
    setAttendanceState(prev => ({ ...prev, [studentId]: next }))
  }

  const submitMutation = useMutation({
    mutationFn: async () => {
        const payload = Object.entries(attendanceState).map(([studentId, status]) => ({
            student_id: studentId,
            timetable_id: selectedClass.id,
            date: selectedDate,
            time_slot_id: selectedClass.time_slot_id,
            attendance_type: status,
            marked_by: user.id
        }))
        await mockService.markAttendance(payload)

        // Mock SMS
        const absentees = payload.filter(p => p.attendance_type === 'absent')
        if (absentees.length > 0) {
            console.log("SMS Sent to:", absentees)
        }
    },
    onSuccess: () => {
        toast.success('Attendance Marked & SMS Sent!')
        setSelectedSlot('')
    }
  })

  if (!dayOrder) return <Box p={3}>Loading Day Schedule...</Box>

  return (
    <Box>
      <Typography variant="h4" gutterBottom>Mark Attendance</Typography>

      <Box sx={{ display: 'flex', gap: 2, mb: 3 }}>
        <TextField
            type="date"
            label="Date"
            value={selectedDate}
            onChange={e => setSelectedDate(e.target.value)}
            InputLabelProps={{ shrink: true }}
        />
        <FormControl sx={{ minWidth: 200 }}>
            <InputLabel>Select Class Slot</InputLabel>
            <Select value={selectedSlot} label="Select Class Slot" onChange={e => setSelectedSlot(e.target.value)}>
                {myClasses?.map(c => (
                    <MenuItem key={c.time_slot_id} value={c.time_slot_id}>
                        {c.time_slots.start_time} - {c.courses.code} ({c.batches.name})
                    </MenuItem>
                ))}
            </Select>
        </FormControl>
      </Box>

      {selectedClass && (
        <>
            <Typography variant="h6" gutterBottom>
                {selectedClass.batches.name} - {selectedClass.courses.name}
            </Typography>

            {loadingStudents ? <CircularProgress /> : (
                <Grid container spacing={2}>
                    {students?.map(student => {
                        const status = attendanceState[student.id]
                        let color = '#4caf50'
                        if (status === 'absent') color = '#f44336'
                        if (status === 'late') color = '#ff9800'

                        return (
                            <Grid item xs={6} sm={4} md={3} lg={2} key={student.id}>
                                <Card
                                    onClick={() => toggleStatus(student.id)}
                                    sx={{
                                        cursor: 'pointer',
                                        bgcolor: color,
                                        color: 'white',
                                        transition: '0.2s',
                                        '&:hover': { opacity: 0.9 }
                                    }}
                                >
                                    <CardContent sx={{ textAlign: 'center', p: 1, '&:last-child': { pb: 1 } }}>
                                        <Typography variant="h6">{student.roll_number}</Typography>
                                        <Typography variant="body2">{student.full_name}</Typography>
                                        <Typography variant="caption" sx={{ textTransform: 'uppercase' }}>{status}</Typography>
                                    </CardContent>
                                </Card>
                            </Grid>
                        )
                    })}
                </Grid>
            )}

            <Box sx={{ mt: 4, display: 'flex', justifyContent: 'flex-end' }}>
                <Button
                    variant="contained"
                    size="large"
                    onClick={() => submitMutation.mutate()}
                    disabled={submitMutation.isPending}
                >
                    {submitMutation.isPending ? 'Submitting...' : 'Submit Attendance'}
                </Button>
            </Box>
        </>
      )}
    </Box>
  )
}

export default AttendanceMarking
