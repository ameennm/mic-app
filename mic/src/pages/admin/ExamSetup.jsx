import React, { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { mockService } from '../../lib/mockService'
import { toast } from 'react-toastify'
import {
  Box,
  Typography,
  Paper,
  Button,
  Grid,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  TextField,
  Chip
} from '@mui/material'

const ExamSetup = () => {
  const queryClient = useQueryClient()
  const [open, setOpen] = useState(false)
  const [formData, setFormData] = useState({ course_id: '', date: '', start_time: '09:00', end_time: '12:00', room_number: '' })

  // Data
  const { data: exams } = useQuery({ queryKey: ['exams'], queryFn: mockService.getExams })
  const { data: schedule } = useQuery({ queryKey: ['examSchedule'], queryFn: mockService.getExamSchedule })
  const { data: courses } = useQuery({ queryKey: ['courses'], queryFn: mockService.getCourses })

  const mutation = useMutation({
      mutationFn: async (data) => {
          await mockService.scheduleExam({
              ...data,
              exam_id: exams?.[0]?.id,
              time_slot_id: 'slot-1'
          })
      },
      onSuccess: () => {
          toast.success('Exam Scheduled')
          setOpen(false)
          queryClient.invalidateQueries(['examSchedule'])
      }
  })

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4">Exam Setup - {exams?.[0]?.name}</Typography>
        <Button variant="contained" onClick={() => setOpen(true)}>+ Add Exam</Button>
      </Box>

      {/* Room Allocation Grid (Mock Visual) */}
      <Paper sx={{ p: 2 }}>
          <Typography variant="h6" gutterBottom>Room Allocation View</Typography>
          <Box sx={{ display: 'grid', gridTemplateColumns: '100px repeat(5, 1fr)', gap: 1, minWidth: 800, overflowX: 'auto' }}>
              <Box sx={{ fontWeight: 'bold', p: 1 }}>Room / Date</Box>
              {['2024-10-01', '2024-10-02', '2024-10-03', '2024-10-04', '2024-10-05'].map(d => (
                  <Box key={d} sx={{ fontWeight: 'bold', textAlign: 'center', p: 1, bgcolor: '#f5f5f5' }}>{d}</Box>
              ))}

              {['Hall A', 'Hall B', 'Lab 1'].map(room => (
                  <React.Fragment key={room}>
                      <Box sx={{ fontWeight: 'bold', p: 1, borderRight: '1px solid #eee' }}>{room}</Box>
                      {['2024-10-01', '2024-10-02', '2024-10-03', '2024-10-04', '2024-10-05'].map(d => {
                          const exam = schedule?.find(s => s.room_number === room && s.date === d)
                          return (
                              <Box key={d} sx={{ p: 1, border: '1px dashed #ccc', minHeight: 50 }}>
                                  {exam ? (
                                      <Chip
                                        label={courses?.find(c => c.id === exam.course_id)?.code}
                                        color="primary"
                                        size="small"
                                      />
                                  ) : null}
                              </Box>
                          )
                      })}
                  </React.Fragment>
              ))}
          </Box>
      </Paper>

      <Dialog open={open} onClose={() => setOpen(false)}>
          <DialogTitle>Schedule Exam</DialogTitle>
          <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, minWidth: 300, pt: 2 }}>
              <FormControl fullWidth>
                  <InputLabel>Course</InputLabel>
                  <Select value={formData.course_id} label="Course" onChange={e => setFormData({...formData, course_id: e.target.value})}>
                      {courses?.map(c => <MenuItem key={c.id} value={c.id}>{c.name}</MenuItem>)}
                  </Select>
              </FormControl>
              <TextField type="date" label="Date" InputLabelProps={{shrink: true}} value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} />
              <TextField label="Room Number" value={formData.room_number} onChange={e => setFormData({...formData, room_number: e.target.value})} />
          </DialogContent>
          <DialogActions>
              <Button onClick={() => setOpen(false)}>Cancel</Button>
              <Button variant="contained" onClick={() => mutation.mutate(formData)}>Save</Button>
          </DialogActions>
      </Dialog>
    </Box>
  )
}

export default ExamSetup
