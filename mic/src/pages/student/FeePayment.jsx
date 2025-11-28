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
  Button,
  Grid,
  Dialog,
  DialogContent,
  Divider,
  Chip
} from '@mui/material'

const FeePayment = () => {
  const { user } = useAuthStore()
  const queryClient = useQueryClient()
  const [openPayment, setOpenPayment] = useState(false)
  const [selectedDemand, setSelectedDemand] = useState(null)
  const [showReceipt, setShowReceipt] = useState(null)

  const { data: demands } = useQuery({
      queryKey: ['myFees', user?.id],
      queryFn: () => mockService.getFeeDemands(user.id)
  })

  const { data: payments } = useQuery({
      queryKey: ['myPayments', user?.id],
      queryFn: mockService.getFeePayments
  })

  const payMutation = useMutation({
      mutationFn: async () => {
          await mockService.payFee({
              demand_id: selectedDemand.id,
              amount_paid: selectedDemand.amount,
              payment_method: 'online',
              transaction_id: 'TXN-' + Date.now()
          })
      },
      onSuccess: () => {
          toast.success('Payment Successful!')
          setOpenPayment(false)
          queryClient.invalidateQueries(['myPayments'])
          // Show receipt
          setShowReceipt({ ...selectedDemand, transaction_id: 'TXN-' + Date.now(), date: new Date().toLocaleDateString() })
      }
  })

  // Check if paid
  const isPaid = (demandId) => payments?.some(p => p.demand_id === demandId)

  return (
    <Box>
      <Typography variant="h5" gutterBottom fontWeight="bold">My Fees</Typography>

      <Grid container spacing={2}>
        {demands?.map(d => {
            const paid = isPaid(d.id)
            return (
                <Grid item xs={12} key={d.id}>
                    <Card sx={{ borderLeft: `6px solid ${paid ? '#4caf50' : '#f44336'}` }}>
                        <CardContent sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <Box>
                                <Typography variant="h6">{d.fee_type}</Typography>
                                <Typography variant="h5" fontWeight="bold">₹{d.amount}</Typography>
                                <Typography variant="caption" color="text.secondary">Due: {d.due_date}</Typography>
                            </Box>
                            <Box>
                                {paid ? (
                                    <Button variant="outlined" color="success" size="small" onClick={() => setShowReceipt({...d, transaction_id: 'HIST-123', date: 'Previously Paid'})}>
                                        View Receipt
                                    </Button>
                                ) : (
                                    <Button variant="contained" color="error" onClick={() => { setSelectedDemand(d); setOpenPayment(true); }}>
                                        Pay Now
                                    </Button>
                                )}
                            </Box>
                        </CardContent>
                    </Card>
                </Grid>
            )
        })}
      </Grid>

      {/* Payment Gateway Mock Modal */}
      <Dialog open={openPayment} onClose={() => setOpenPayment(false)}>
         <DialogContent sx={{ p: 4, textAlign: 'center' }}>
            <Typography variant="h6" gutterBottom>Secure Payment Gateway</Typography>
            <Divider sx={{ my: 2 }} />
            <Typography>Paying <b>₹{selectedDemand?.amount}</b> for {selectedDemand?.fee_type}</Typography>
            <Typography variant="caption" color="text.secondary" display="block" sx={{ mb: 3 }}>
                Merchant: College Treasury
            </Typography>
            <Button variant="contained" size="large" fullWidth onClick={() => payMutation.mutate()}>
                {payMutation.isPending ? 'Processing...' : 'Confirm Payment'}
            </Button>
         </DialogContent>
      </Dialog>

      {/* Receipt Modal (HTML View) */}
      <Dialog open={!!showReceipt} onClose={() => setShowReceipt(null)} maxWidth="sm" fullWidth>
         <DialogContent sx={{ p: 4, border: '4px solid #4A90E2' }}>
            <Box sx={{ textAlign: 'center', mb: 4 }}>
                <Typography variant="h4" fontWeight="bold" color="primary">RECEIPT</Typography>
                <Typography variant="caption">College Management System</Typography>
            </Box>
            <Grid container spacing={2}>
                <Grid item xs={6}><Typography color="text.secondary">Receipt No</Typography></Grid>
                <Grid item xs={6}><Typography fontWeight="bold" align="right">#{showReceipt?.transaction_id}</Typography></Grid>

                <Grid item xs={6}><Typography color="text.secondary">Date</Typography></Grid>
                <Grid item xs={6}><Typography fontWeight="bold" align="right">{showReceipt?.date}</Typography></Grid>

                <Grid item xs={12}><Divider /></Grid>

                <Grid item xs={6}><Typography color="text.secondary">Student</Typography></Grid>
                <Grid item xs={6}><Typography fontWeight="bold" align="right">{user?.user_metadata?.full_name}</Typography></Grid>

                <Grid item xs={6}><Typography color="text.secondary">Fee Type</Typography></Grid>
                <Grid item xs={6}><Typography fontWeight="bold" align="right">{showReceipt?.fee_type}</Typography></Grid>

                <Grid item xs={12}><Divider /></Grid>

                <Grid item xs={6}><Typography variant="h6">Total Paid</Typography></Grid>
                <Grid item xs={6}><Typography variant="h6" align="right" color="success.main">₹{showReceipt?.amount}</Typography></Grid>
            </Grid>

            <Box sx={{ mt: 4, textAlign: 'center' }}>
                <Chip label="PAID SUCCESSFULLY" color="success" variant="outlined" />
                <Typography variant="caption" display="block" sx={{ mt: 1 }}>Computer Generated Receipt</Typography>
            </Box>
         </DialogContent>
      </Dialog>
    </Box>
  )
}

export default FeePayment
