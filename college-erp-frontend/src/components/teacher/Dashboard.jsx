import { Grid, Typography, Box } from '@mui/material';
import { useAuthStore } from '../../store/authStore';
import { useDataStore } from '../../store/dataStore';
import StatsCard from '../shared/StatsCard';
import { EventNote, EventBusy, Assignment } from '@mui/icons-material';

export default function TeacherDashboard() {
  const { user } = useAuthStore();
  const { timetable, leaveApplications } = useDataStore();

  const todayClasses = timetable.filter(t => t.teacherId === user.id && t.dayOrder === 1).length; // Mock day order 1
  const leavesTaken = leaveApplications.filter(l => l.applicantId === user.id).length;

  return (
    <Box>
      <Typography variant="h5" gutterBottom>Welcome, {user?.fullName}</Typography>

      <Grid container spacing={2} mb={3}>
        <Grid item xs={12} sm={4}>
          <StatsCard title="Classes Today" value={todayClasses} icon={<Assignment />} color="#4A90E2" />
        </Grid>
        <Grid item xs={12} sm={4}>
          <StatsCard title="Leaves Taken" value={leavesTaken} icon={<EventBusy />} color="#FFA500" />
        </Grid>
        <Grid item xs={12} sm={4}>
          <StatsCard title="Pending Tasks" value="3" icon={<EventNote />} color="#FF6B6B" />
        </Grid>
      </Grid>

      <Typography variant="h6" gutterBottom>Today's Schedule</Typography>
      {/* List of classes would go here */}
      <Box p={2} bgcolor="white" borderRadius={2}>
        <Typography color="textSecondary">No classes scheduled for the rest of the day.</Typography>
      </Box>
    </Box>
  );
}
