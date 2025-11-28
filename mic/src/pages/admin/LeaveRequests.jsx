import React from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { mockService } from '../../lib/mockService'
import { toast } from 'react-toastify'
import {
  Box,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
  Chip
} from '@mui/material'

const LeaveRequests = () => {
  const queryClient = useQueryClient()
  const { data: leaves } = useQuery({ queryKey: ['allLeaves'], queryFn: () => mockService.getLeaves() }) // get all
  const { data: teachers } = useQuery({ queryKey: ['teachers'], queryFn: mockService.getTeachers })

  const updateMutation = useMutation({
      mutationFn: async ({ id, status }) => {
          await mockService.updateLeaveStatus(id, status)
      },
      onSuccess: () => {
          toast.success('Status Updated')
          queryClient.invalidateQueries(['allLeaves'])
      }
  })

  const getTeacherName = (id) => teachers?.find(t => t.id === id)?.full_name || id

  return (
    <Box>
      <Typography variant="h4" gutterBottom>Leave Requests</Typography>

      <TableContainer component={Paper} sx={{ overflowX: 'auto' }}>
          <Table sx={{ minWidth: 650 }}>
              <TableHead sx={{ bgcolor: 'primary.light' }}>
                  <TableRow>
                      <TableCell>Teacher</TableCell>
                      <TableCell>Dates</TableCell>
                      <TableCell>Reason</TableCell>
                      <TableCell>Status</TableCell>
                      <TableCell>Actions</TableCell>
                  </TableRow>
              </TableHead>
              <TableBody>
                  {leaves?.map(leave => (
                      <TableRow key={leave.id}>
                          <TableCell fontWeight="bold">{getTeacherName(leave.teacher_id)}</TableCell>
                          <TableCell>{leave.from_date} to {leave.to_date}</TableCell>
                          <TableCell>{leave.reason}</TableCell>
                          <TableCell>
                              <Chip
                                label={leave.status}
                                color={leave.status === 'approved' ? 'success' : leave.status === 'rejected' ? 'error' : 'warning'}
                                size="small"
                              />
                          </TableCell>
                          <TableCell>
                              {leave.status === 'pending' && (
                                  <Box sx={{ display: 'flex', gap: 1 }}>
                                      <Button variant="contained" color="success" size="small" onClick={() => updateMutation.mutate({ id: leave.id, status: 'approved' })}>
                                          Approve
                                      </Button>
                                      <Button variant="outlined" color="error" size="small" onClick={() => updateMutation.mutate({ id: leave.id, status: 'rejected' })}>
                                          Reject
                                      </Button>
                                  </Box>
                              )}
                          </TableCell>
                      </TableRow>
                  ))}
              </TableBody>
          </Table>
      </TableContainer>
    </Box>
  )
}

export default LeaveRequests
