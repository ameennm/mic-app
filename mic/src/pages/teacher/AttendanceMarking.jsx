import React, { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { supabase } from '../../lib/supabase'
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
        // In real app, query DB. Here mock assumes simple mapping or returns list.
        // Let's assume we pick the first match from mock data for simplicity
        const { data } = await supabase.from('day_orders').select('*').eq('date', selectedDate).maybeSingle()
        if (!data) {
             // Fallback for mock if specific date not in mock list, pick Day 1
             const all = await supabase.from('day_orders').select('*')
             return all.data[0]
        }
        return data
    }
  })

  // 2. Fetch Teacher's Classes for that Day
  const { data: myClasses, isLoading: loadingClasses } = useQuery({
    queryKey: ['myClasses', user?.id, dayOrder?.id],
    queryFn: () => supabase.from('timetable')
        .select('*, batches(*), courses(*), time_slots(*)')
        .eq('teacher_id', user?.id)
        .eq('day_order_id', dayOrder?.id)
        .then(r => r.data),
    enabled: !!dayOrder && !!user
  })

  // 3. Fetch Students for selected Class
  const selectedClass = myClasses?.find(c => c.time_slot_id === selectedSlot)

  const { data: students, isLoading: loadingStudents } = useQuery({
    queryKey: ['students', selectedClass?.batch_id],
    queryFn: () => supabase.from('students')
        .select('*') // actually fetch users too for names
        .eq('batch_id', selectedClass?.batch_id)
        .then(async r => {
             // Enrich with user details (mock specific)
             // In real Supabase, use join: select('*, users(*)')
             // Here we manually merge for mock consistency
             const { data: allUsers } = await supabase.from('users').select('*')
             return r.data.map(s => ({
                 ...s,
                 user: allUsers.find(u => u.id === s.id)
             }))
        }),
    enabled: !!selectedClass
  })

  // 4. Local State for Marking
  const [attendanceState, setAttendanceState] = useState({}) // { studentId: 'present' | 'absent' ... }

  // Initialize state when students load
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
        const { error } = await supabase.from('attendance').insert(payload)
        if (error) throw error

        // Trigger SMS for absentees (Mock Edge Function)
        const absentees = payload.filter(p => p.attendance_type === 'absent')
        if (absentees.length > 0) {
            await supabase.functions.invoke('send-attendance-sms', { body: { absentees } })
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
                        let color = '#4caf50' // green
                        if (status === 'absent') color = '#f44336' // red
                        if (status === 'late') color = '#ff9800' // orange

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
                                        <Typography variant="body2">{student.user?.full_name}</Typography>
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
