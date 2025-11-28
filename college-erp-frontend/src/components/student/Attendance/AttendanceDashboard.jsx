import { Grid, Typography, Box } from '@mui/material';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import StatsCard from '../../shared/StatsCard';
import { CheckCircle, Cancel, AccessTime } from '@mui/icons-material';

export default function AttendanceDashboard() {
  const data = [{ name: 'Present', value: 85 }, { name: 'Absent', value: 15 }];
  const COLORS = ['#50C878', '#FF6B6B'];

  return (
    <Box>
      <Typography variant="h5" gutterBottom>Attendance Dashboard</Typography>
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Box height={300} bgcolor="white" borderRadius={2} p={2}>
            <ResponsiveContainer>
              <PieChart>
                <Pie data={data} innerRadius={60} outerRadius={80} dataKey="value">
                  {data.map((entry, index) => <Cell key={index} fill={COLORS[index]} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <Typography align="center" variant="h4" color="success.main">85%</Typography>
          </Box>
        </Grid>
        <Grid item xs={12} md={6}>
          <Grid container spacing={2}>
            <Grid item xs={12}><StatsCard title="Total Classes" value="120" icon={<AccessTime />} /></Grid>
            <Grid item xs={6}><StatsCard title="Present" value="102" icon={<CheckCircle />} color="#50C878" /></Grid>
            <Grid item xs={6}><StatsCard title="Absent" value="18" icon={<Cancel />} color="#FF6B6B" /></Grid>
          </Grid>
        </Grid>
      </Grid>
    </Box>
  );
}
