import { Grid, Typography, Box } from '@mui/material';
import { useDataStore } from '../../store/dataStore';
import StatsCard from '../shared/StatsCard';
import { People, School, AttachMoney, EventNote } from '@mui/icons-material';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';

export default function AdminDashboard() {
  const { students, teachers, fees, attendance } = useDataStore();

  const totalStudents = students.length;
  const totalTeachers = teachers.length;
  const pendingFees = fees.filter(f => f.status !== 'paid').reduce((sum, f) => sum + f.balance, 0);

  // Calculate average attendance
  const avgAttendance = (students.reduce((sum, s) => sum + s.totalAttendancePercentage, 0) / totalStudents).toFixed(1);

  // Mock data for charts
  const feeData = [
    { name: 'Aug', collected: 4000, pending: 2400 },
    { name: 'Sep', collected: 3000, pending: 1398 },
    { name: 'Oct', collected: 2000, pending: 9800 },
    { name: 'Nov', collected: 2780, pending: 3908 },
    { name: 'Dec', collected: 1890, pending: 4800 },
  ];

  const batchData = [
    { name: 'CS-A', value: 60 },
    { name: 'CS-B', value: 55 },
    { name: 'ECE-A', value: 50 },
  ];

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

  return (
    <Box>
      <Typography variant="h4" gutterBottom>Dashboard</Typography>

      <Grid container spacing={3} mb={4}>
        <Grid item xs={12} sm={6} md={3}>
          <StatsCard title="Total Students" value={totalStudents} icon={<School />} color="#4A90E2" />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatsCard title="Total Staff" value={totalTeachers} icon={<People />} color="#50C878" />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatsCard title="Pending Fees" value={`₹${(pendingFees/100000).toFixed(1)}L`} icon={<AttachMoney />} color="#FF6B6B" subtitle="Total Outstanding" />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatsCard title="Avg Attendance" value={`${avgAttendance}%`} icon={<EventNote />} color="#FFA500" />
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <Typography variant="h6" gutterBottom>Fee Collection Trends</Typography>
          <Box sx={{ height: 300, bgcolor: 'white', p: 2, borderRadius: 2 }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={feeData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="collected" stroke="#50C878" />
                <Line type="monotone" dataKey="pending" stroke="#FF6B6B" />
              </LineChart>
            </ResponsiveContainer>
          </Box>
        </Grid>
        <Grid item xs={12} md={4}>
          <Typography variant="h6" gutterBottom>Student Distribution</Typography>
          <Box sx={{ height: 300, bgcolor: 'white', p: 2, borderRadius: 2 }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={batchData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  fill="#8884d8"
                  paddingAngle={5}
                  dataKey="value"
                >
                  {batchData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
}
