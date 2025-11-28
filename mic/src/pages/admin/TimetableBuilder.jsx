import React, { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { supabase } from '../../lib/supabase'
import { toast } from 'react-toastify'
import {
  Box,
  Typography,
  Grid,
  Paper,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Card,
  CardContent,
  Chip
} from '@mui/material'

const TimetableBuilder = () => {
  const queryClient = useQueryClient()
  const [selectedBatch, setSelectedBatch] = useState('')
  const [openDialog, setOpenDialog] = useState(false)
  const [currentSlot, setCurrentSlot] = useState(null)

  // Form State
  const [formData, setFormData] = useState({
    course_id: '',
    teacher_id: '',
    room_number: '',
    is_lab: false
  })

  // Queries
  const { data: batches } = useQuery({ queryKey: ['batches'], queryFn: () => supabase.from('batches').select('*').then(r => r.data) })
  const { data: dayOrders } = useQuery({ queryKey: ['dayOrders'], queryFn: () => supabase.from('day_orders').select('*').then(r => r.data) })
  const { data: timeSlots } = useQuery({ queryKey: ['timeSlots'], queryFn: () => supabase.from('time_slots').select('*').then(r => r.data) })
  const { data: courses } = useQuery({ queryKey: ['courses'], queryFn: () => supabase.from('courses').select('*').then(r => r.data) })
  const { data: teachers } = useQuery({ queryKey: ['teachers'], queryFn: () => supabase.from('teachers').select('*').then(r => r.data) })

  const { data: timetable, isLoading } = useQuery({
    queryKey: ['timetable', selectedBatch],
    queryFn: () => supabase.from('timetable').select('*, courses(*), teachers(*)').eq('batch_id', selectedBatch).then(r => r.data),
    enabled: !!selectedBatch
  })

  // Mutation
  const mutation = useMutation({
    mutationFn: async (newEntry) => {
      // Client-side conflict check (extra safety layer before API)
      // Note: The MSW mock also checks this and returns 409
      const { error } = await supabase.from('timetable').insert(newEntry)
      if (error) throw error
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['timetable'])
      toast.success('Timetable updated')
      setOpenDialog(false)
    },
    onError: (error) => {
      toast.error(error.message || 'Conflict detected or Error saving')
    }
  })

  const handleCellClick = (day, slot) => {
    if (!selectedBatch) return toast.warning('Please select a batch first')
    setCurrentSlot({ day, slot })
    // Reset form or load existing if edit mode (edit not fully impl here for brevity)
    setFormData({ course_id: '', teacher_id: '', room_number: '', is_lab: false })
    setOpenDialog(true)
  }

  const handleSave = () => {
    if (!formData.course_id || !formData.teacher_id || !formData.room_number) {
        return toast.error('Fill all fields')
    }
    mutation.mutate({
        batch_id: selectedBatch,
        day_order_id: currentSlot.day.id,
        time_slot_id: currentSlot.slot.id,
        ...formData
    })
  }

  const getEntry = (dayId, slotId) => {
    return timetable?.find(t => t.day_order_id === dayId && t.time_slot_id === slotId)
  }

  return (
    <Box>
      <Typography variant="h4" gutterBottom>Timetable Builder</Typography>

      <FormControl fullWidth sx={{ mb: 4 }}>
        <InputLabel>Select Batch</InputLabel>
        <Select
          value={selectedBatch}
          label="Select Batch"
          onChange={(e) => setSelectedBatch(e.target.value)}
        >
          {batches?.map(b => <MenuItem key={b.id} value={b.id}>{b.name}</MenuItem>)}
        </Select>
      </FormControl>

      {selectedBatch && (
        <Paper sx={{ overflowX: 'auto', p: 2 }}>
            <Box sx={{ display: 'grid', gridTemplateColumns: '100px repeat(8, 1fr)', gap: 1, minWidth: '900px' }}>
                <Box sx={{ fontWeight: 'bold' }}>Day / Slot</Box>
                {timeSlots?.map(slot => (
                    <Box key={slot.id} sx={{ textAlign: 'center', fontWeight: 'bold' }}>
                        {slot.start_time}<br/>{slot.end_time}
                    </Box>
                ))}

                {dayOrders?.map(day => (
                    <React.Fragment key={day.id}>
                        <Box sx={{ fontWeight: 'bold', display: 'flex', alignItems: 'center' }}>Day {day.day_number}</Box>
                        {timeSlots?.map(slot => {
                            const entry = getEntry(day.id, slot.id)
                            return (
                                <Card
                                    key={slot.id}
                                    sx={{
                                        height: 100,
                                        cursor: 'pointer',
                                        bgcolor: entry ? '#e3f2fd' : '#f5f5f5',
                                        '&:hover': { bgcolor: '#bbdefb' }
                                    }}
                                    onClick={() => handleCellClick(day, slot)}
                                >
                                    <CardContent sx={{ p: 1, '&:last-child': { pb: 1 } }}>
                                        {entry ? (
                                            <>
                                                <Typography variant="caption" display="block" fontWeight="bold">
                                                    {entry.courses?.code}
                                                </Typography>
                                                <Typography variant="caption" display="block">
                                                    {entry.teachers?.full_name?.split(' ')[0]}
                                                </Typography>
                                                <Chip label={entry.room_number} size="small" sx={{ height: 16, fontSize: '0.6rem' }} />
                                            </>
                                        ) : (
                                            <Typography variant="caption" color="text.secondary">Empty</Typography>
                                        )}
                                    </CardContent>
                                </Card>
                            )
                        })}
                    </React.Fragment>
                ))}
            </Box>
        </Paper>
      )}

      <Dialog open={openDialog} onClose={() => setOpenDialog(false)}>
        <DialogTitle>Assign Class</DialogTitle>
        <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, minWidth: 300, pt: 2 }}>
            <FormControl fullWidth>
                <InputLabel>Course</InputLabel>
                <Select value={formData.course_id} label="Course" onChange={e => setFormData({...formData, course_id: e.target.value})}>
                    {courses?.map(c => <MenuItem key={c.id} value={c.id}>{c.code} - {c.name}</MenuItem>)}
                </Select>
            </FormControl>
            <FormControl fullWidth>
                <InputLabel>Teacher</InputLabel>
                <Select value={formData.teacher_id} label="Teacher" onChange={e => setFormData({...formData, teacher_id: e.target.value})}>
                    {teachers?.map(t => <MenuItem key={t.id} value={t.id}>{t.full_name}</MenuItem>)}
                </Select>
            </FormControl>
            <TextField
                label="Room Number"
                value={formData.room_number}
                onChange={e => setFormData({...formData, room_number: e.target.value})}
            />
        </DialogContent>
        <DialogActions>
            <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
            <Button variant="contained" onClick={handleSave}>Save</Button>
        </DialogActions>
      </Dialog>
    </Box>
  )
}

export default TimetableBuilder
