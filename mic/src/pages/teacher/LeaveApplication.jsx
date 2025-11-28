import React, { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { mockService } from '../../lib/mockService'
import { useAuthStore } from '../../store/authStore'
import { toast } from 'react-toastify'
import {
  Box,
  Typography,
  Card,
  CardContent,
  Fab,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Chip,
  MenuItem
} from '@mui/material'
import AddIcon from '@mui/icons-material/Add'

const LeaveApplication = () => {
  const { user } = useAuthStore()
  const queryClient = useQueryClient()
  const [open, setOpen] = useState(false)
  const [formData, setFormData] = useState({ from_date: '', to_date: '', leave_type: 'Casual', reason: '' })

  const { data: leaves } = useQuery({
      queryKey: ['myLeaves', user?.id],
      queryFn: () => mockService.getLeaves(user.id)
  })

  const mutation = useMutation({
      mutationFn: async (data) => {
          await mockService.applyLeave({
              ...data,
              teacher_id: user.id
          })
      },
      onSuccess: () => {
          toast.success('Leave Applied')
          setOpen(false)
          queryClient.invalidateQueries(['myLeaves'])
      }
  })

  const getStatusColor = (status) => {
      if (status === 'approved') return 'success'
      if (status === 'rejected') return 'error'
      return 'warning'
  }

  return (
    <Box sx={{ position: 'relative', minHeight: '80vh' }}>
      <Typography variant="h5" gutterBottom fontWeight="bold">My Leaves</Typography>

      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        {leaves?.map(leave => (
            <Card key={leave.id}>
                <CardContent sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                    <Box>
                        <Typography variant="h6">{leave.leave_type} Leave</Typography>
                        <Typography variant="body2" color="text.secondary">
                             {leave.from_date} to {leave.to_date}
                        </Typography>
                        <Typography variant="caption" display="block" sx={{ mt: 1 }}>Reason: {leave.reason}</Typography>
                    </Box>
                    <Chip label={leave.status} color={getStatusColor(leave.status)} size="small" />
                </CardContent>
            </Card>
        ))}
      </Box>

      {/* FAB */}
      <Fab color="primary" sx={{ position: 'fixed', bottom: 80, right: 20 }} onClick={() => setOpen(true)}>
          <AddIcon />
      </Fab>

      <Dialog open={open} onClose={() => setOpen(false)}>
          <DialogTitle>Apply for Leave</DialogTitle>
          <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, minWidth: 300, pt: 2 }}>
              <TextField
                select
                label="Type"
                value={formData.leave_type}
                onChange={e => setFormData({...formData, leave_type: e.target.value})}
              >
                  <MenuItem value="Casual">Casual</MenuItem>
                  <MenuItem value="Sick">Sick</MenuItem>
                  <MenuItem value="Duty">On Duty</MenuItem>
              </TextField>
              <TextField
                type="date"
                label="From"
                InputLabelProps={{shrink: true}}
                value={formData.from_date}
                onChange={e => setFormData({...formData, from_date: e.target.value})}
              />
              <TextField
                type="date"
                label="To"
                InputLabelProps={{shrink: true}}
                value={formData.to_date}
                onChange={e => setFormData({...formData, to_date: e.target.value})}
              />
              <TextField
                label="Reason"
                multiline
                rows={3}
                value={formData.reason}
                onChange={e => setFormData({...formData, reason: e.target.value})}
              />
          </DialogContent>
          <DialogActions>
              <Button onClick={() => setOpen(false)}>Cancel</Button>
              <Button variant="contained" onClick={() => mutation.mutate(formData)}>Apply</Button>
          </DialogActions>
      </Dialog>
    </Box>
  )
}

export default LeaveApplication
