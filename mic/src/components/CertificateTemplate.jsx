import React from 'react'
import { Box, Typography, Paper, Grid, Divider } from '@mui/material'

const CertificateTemplate = ({ student, type, date }) => {
  return (
    <Paper
        elevation={0}
        sx={{
            p: 8,
            border: '10px double #4A90E2',
            textAlign: 'center',
            maxWidth: 800,
            mx: 'auto',
            my: 4,
            printColorAdjust: 'exact'
        }}
    >
        <Box sx={{ mb: 4 }}>
            <Typography variant="h3" fontWeight="bold" color="primary" sx={{ textTransform: 'uppercase', fontFamily: 'serif' }}>
                College of Excellence
            </Typography>
            <Typography variant="subtitle1">Affiliated to University of Mock</Typography>
        </Box>

        <Divider sx={{ mb: 6 }} />

        <Typography variant="h4" gutterBottom sx={{ textDecoration: 'underline', mb: 4, fontFamily: 'serif' }}>
            {type === 'TC' ? 'TRANSFER CERTIFICATE' : type === 'Bonafide' ? 'BONAFIDE CERTIFICATE' : 'CONDUCT CERTIFICATE'}
        </Typography>

        <Typography variant="h6" sx={{ lineHeight: 2, textAlign: 'justify', mb: 6 }}>
            This is to certify that <b>{student?.full_name}</b> (Roll No: <b>{student?.roll_number}</b>)
            was a bonafide student of this institution studying in <b>{student?.course}</b> during the academic year <b>2024-2025</b>.
            {type === 'Conduct' ? ' His/Her conduct and character during the period of study has been GOOD.' : ''}
            {type === 'TC' ? ' He/She has paid all dues to the college and is hereby relieved.' : ''}
        </Typography>

        <Grid container alignItems="flex-end" sx={{ mt: 10 }}>
            <Grid item xs={4} textAlign="center">
                <Typography>Date: <b>{date}</b></Typography>
            </Grid>
            <Grid item xs={4} textAlign="center">
                {/* Mock QR Code */}
                <Box sx={{ width: 80, height: 80, border: '2px solid black', mx: 'auto', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Typography variant="caption">QR CODE</Typography>
                </Box>
            </Grid>
            <Grid item xs={4} textAlign="center">
                <Typography fontWeight="bold">PRINCIPAL</Typography>
                <Typography variant="caption">(Signature & Seal)</Typography>
            </Grid>
        </Grid>
    </Paper>
  )
}

export default CertificateTemplate
