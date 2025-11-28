import React, { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { mockService } from '../../lib/mockService'
import { toast } from 'react-toastify'
import {
  Box,
  Typography,
  Stepper,
  Step,
  StepLabel,
  Button,
  Paper,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Grid
} from '@mui/material'

const steps = ['Applicant Details', 'Parent Details', 'Course Selection', 'Review']

const AdmissionWizard = () => {
  const [activeStep, setActiveStep] = useState(0)
  const [formData, setFormData] = useState({
      full_name: '',
      email: '',
      phone: '',
      parent_name: '',
      parent_phone: '',
      course_id: '',
  })

  const { data: courses } = useQuery({ queryKey: ['courses'], queryFn: mockService.getCourses })

  const mutation = useMutation({
      mutationFn: async (data) => {
          await mockService.submitAdmission({
              applicant_name: data.full_name,
              email: data.email,
              phone: data.phone,
              course_id: data.course_id
          })
      },
      onSuccess: () => {
          toast.success('Application Submitted Successfully')
          setActiveStep(0)
          setFormData({ full_name: '', email: '', phone: '', parent_name: '', parent_phone: '', course_id: '' })
      }
  })

  const handleNext = () => {
      if (activeStep === steps.length - 1) {
          mutation.mutate(formData)
      } else {
          setActiveStep((prev) => prev + 1)
      }
  }

  const handleBack = () => {
      setActiveStep((prev) => prev - 1)
  }

  const getStepContent = (step) => {
      switch (step) {
          case 0:
              return (
                  <Grid container spacing={2}>
                      <Grid item xs={12}><TextField fullWidth label="Full Name" value={formData.full_name} onChange={e => setFormData({...formData, full_name: e.target.value})} /></Grid>
                      <Grid item xs={12}><TextField fullWidth label="Email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} /></Grid>
                      <Grid item xs={12}><TextField fullWidth label="Phone" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} /></Grid>
                  </Grid>
              )
          case 1:
               return (
                  <Grid container spacing={2}>
                      <Grid item xs={12}><TextField fullWidth label="Parent Name" value={formData.parent_name} onChange={e => setFormData({...formData, parent_name: e.target.value})} /></Grid>
                      <Grid item xs={12}><TextField fullWidth label="Parent Phone" value={formData.parent_phone} onChange={e => setFormData({...formData, parent_phone: e.target.value})} /></Grid>
                  </Grid>
              )
          case 2:
              return (
                  <FormControl fullWidth>
                      <InputLabel>Select Course</InputLabel>
                      <Select value={formData.course_id} label="Select Course" onChange={e => setFormData({...formData, course_id: e.target.value})}>
                          {courses?.map(c => <MenuItem key={c.id} value={c.id}>{c.name}</MenuItem>)}
                      </Select>
                  </FormControl>
              )
          case 3:
              return (
                  <Box>
                      <Typography variant="h6">Summary</Typography>
                      <Typography>Name: {formData.full_name}</Typography>
                      <Typography>Email: {formData.email}</Typography>
                      <Typography>Course: {courses?.find(c => c.id === formData.course_id)?.name}</Typography>
                  </Box>
              )
          default:
              return 'Unknown step'
      }
  }

  return (
    <Box sx={{ width: '100%' }}>
      <Typography variant="h4" gutterBottom>New Admission</Typography>
      <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
        {steps.map((label) => (
          <Step key={label}>
            <StepLabel>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>

      <Paper sx={{ p: 3, maxWidth: 600, mx: 'auto' }}>
          {getStepContent(activeStep)}

          <Box sx={{ display: 'flex', flexDirection: 'row', pt: 4 }}>
            <Button
              color="inherit"
              disabled={activeStep === 0}
              onClick={handleBack}
              sx={{ mr: 1 }}
            >
              Back
            </Button>
            <Box sx={{ flex: '1 1 auto' }} />
            <Button onClick={handleNext} variant="contained">
              {activeStep === steps.length - 1 ? 'Submit Application' : 'Next'}
            </Button>
          </Box>
      </Paper>
    </Box>
  )
}

export default AdmissionWizard
