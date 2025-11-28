import { Grid, Typography, Box } from '@mui/material';
import { useAuthStore } from '../../store/authStore';
import { useDataStore } from '../../store/dataStore';
import StatsCard from '../shared/StatsCard';
import { EventNote, AttachMoney, Assignment } from '@mui/icons-material';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

export default function StudentDashboard() {
  const { user } = useAuthStore();
  const { students, timetable } = useDataStore();

  const studentData = students.find(s => s.userId === user.id);
  const attendance = studentData?.totalAttendancePercentage || 0;
  const todayClasses = timetable.filter(t => t.dayOrder === 1).length; // Mock

  const data = [
    { name: 'Present', value: attendance },
    { name: 'Absent', value: 100 - attendance },
  ];
  const COLORS = ['#50C878', '#FF6B6B'];

  return (
    <Box>
      <Typography variant="h5" gutterBottom>Hi, {user?.fullName}</Typography>

      <Grid container spacing={2} mb={3}>
        <Grid item xs={12}>
          <Box p={2} bgcolor="white" borderRadius={2} display="flex" alignItems="center" justifyContent="space-between">
            <Box>
              <Typography variant="h6" gutterBottom>Attendance</Typography>
              <Typography variant="h3" color={attendance > 75 ? 'success.main' : 'error.main'}>
                {attendance}%
              </Typography>
              <Typography variant="caption" color="textSecondary">Overall</Typography>
            </Box>
            <Box width={100} height={100}>
              <ResponsiveContainer>
                <PieChart>
                  <Pie data={data} innerRadius={30} outerRadius={40} paddingAngle={5} dataKey="value">
                    {data.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index]} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </Box>
          </Box>
        </Grid>

        <Grid item xs={6}>
          <StatsCard title="Classes Today" value={todayClasses} icon={<Assignment />} color="#4A90E2" />
        </Grid>
        <Grid item xs={6}>
          <StatsCard title="Fee Due" value="₹5k" icon={<AttachMoney />} color="#FF6B6B" />
        </Grid>
      </Grid>

      <Typography variant="h6" gutterBottom>Today's Schedule</Typography>
      {/* Timeline view would go here */}
      <Box p={2} bgcolor="white" borderRadius={2}>
        <Typography color="textSecondary">No classes scheduled.</Typography>
      </Box>
    </Box>
  );
}
