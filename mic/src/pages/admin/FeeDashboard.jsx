import React, { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { mockService } from '../../lib/mockService'
import { toast } from 'react-toastify'
import {
  Box,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Chip,
  MenuItem,
  Select,
  FormControl,
  InputLabel
} from '@mui/material'

const FeeDashboard = () => {
  const queryClient = useQueryClient()
  const [open, setOpen] = useState(false)
  const [formData, setFormData] = useState({ student_id: '', fee_type: '', amount: '', due_date: '' })

  const { data: demands } = useQuery({ queryKey: ['feeDemands'], queryFn: () => mockService.getFeeDemands() })
  const { data: students } = useQuery({ queryKey: ['students'], queryFn: mockService.getStudents })

  const mutation = useMutation({
    mutationFn: mockService.addFeeDemand,
    onSuccess: () => {
        queryClient.invalidateQueries(['feeDemands'])
        toast.success('Demand Added')
        setOpen(false)
    }
  })

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
         <Typography variant="h4">Fee Collection</Typography>
         <Button variant="contained" onClick={() => setOpen(true)}>+ Add Demand</Button>
      </Box>

      <TableContainer component={Paper} sx={{ overflowX: 'auto' }}>
        <Table sx={{ minWidth: 650 }}>
            <TableHead sx={{ bgcolor: 'primary.light' }}>
                <TableRow>
                    <TableCell>Student ID</TableCell>
                    <TableCell>Fee Type</TableCell>
                    <TableCell>Amount</TableCell>
                    <TableCell>Due Date</TableCell>
                    <TableCell>Status</TableCell>
                </TableRow>
            </TableHead>
            <TableBody>
                {demands?.map(d => (
                    <TableRow key={d.id}>
                        <TableCell>{d.student_id}</TableCell>
                        <TableCell>{d.fee_type}</TableCell>
                        <TableCell>₹{d.amount}</TableCell>
                        <TableCell>{d.due_date}</TableCell>
                        <TableCell><Chip label="Due" color="error" size="small" /></TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
      </TableContainer>

      <Dialog open={open} onClose={() => setOpen(false)}>
        <DialogTitle>Add Fee Demand</DialogTitle>
        <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, minWidth: 350, pt: 2 }}>
            <FormControl fullWidth>
                <InputLabel>Student</InputLabel>
                <Select value={formData.student_id} label="Student" onChange={e => setFormData({...formData, student_id: e.target.value})}>
                    {students?.map(s => <MenuItem key={s.id} value={s.id}>{s.roll_number}</MenuItem>)}
                </Select>
            </FormControl>
            <TextField label="Fee Type" value={formData.fee_type} onChange={e => setFormData({...formData, fee_type: e.target.value})} />
            <TextField label="Amount" type="number" value={formData.amount} onChange={e => setFormData({...formData, amount: e.target.value})} />
            <TextField type="date" label="Due Date" InputLabelProps={{shrink: true}} value={formData.due_date} onChange={e => setFormData({...formData, due_date: e.target.value})} />
        </DialogContent>
        <DialogActions>
            <Button onClick={() => setOpen(false)}>Cancel</Button>
            <Button variant="contained" onClick={() => mutation.mutate(formData)}>Save</Button>
        </DialogActions>
      </Dialog>
    </Box>
  )
}

export default FeeDashboard
