import React, { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { mockService } from '../../lib/mockService'
import { useAuthStore } from '../../store/authStore'
import CertificateTemplate from '../../components/CertificateTemplate'
import { Box, Typography, Button, Grid, Card, CardContent, Dialog, DialogContent } from '@mui/material'

const Certificates = () => {
  const { user } = useAuthStore()
  const [viewCert, setViewCert] = useState(null) // { type, date }

  // Mock Student Data fetch
  const { data: student } = useQuery({ queryKey: ['me'], queryFn: () => mockService.getUserProfile(user.id) })

  const handlePrint = () => {
      window.print()
  }

  const certTypes = ['Bonafide', 'Conduct', 'TC']

  return (
    <Box>
      <Typography variant="h5" gutterBottom fontWeight="bold">My Certificates</Typography>
      <Grid container spacing={2}>
          {certTypes.map(type => (
              <Grid item xs={12} sm={6} key={type}>
                  <Card>
                      <CardContent>
                          <Typography variant="h6">{type} Certificate</Typography>
                          <Typography variant="caption" color="text.secondary">Ready for download</Typography>
                          <Box sx={{ mt: 2 }}>
                              <Button variant="outlined" size="small" onClick={() => setViewCert({ type, date: new Date().toLocaleDateString() })}>
                                  View / Print
                              </Button>
                          </Box>
                      </CardContent>
                  </Card>
              </Grid>
          ))}
      </Grid>

      <Dialog open={!!viewCert} onClose={() => setViewCert(null)} maxWidth="md" fullWidth>
          <DialogContent>
              <CertificateTemplate
                student={{ ...student, course: 'Computer Science', roll_number: 'CS001' }} // Mock enrichment
                type={viewCert?.type}
                date={viewCert?.date}
              />
              <Box sx={{ textAlign: 'center', mt: 4, display: 'print-none' }}>
                  <Button variant="contained" onClick={handlePrint}>Print to PDF</Button>
              </Box>
          </DialogContent>
      </Dialog>
    </Box>
  )
}

export default Certificates
