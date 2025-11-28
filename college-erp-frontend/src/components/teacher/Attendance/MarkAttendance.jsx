import { useState } from 'react';
import { Box, Typography, Button, TextField, MenuItem } from '@mui/material';
import { useDataStore } from '../../../store/dataStore';
import ColorCodedGrid from '../../shared/ColorCodedGrid';

export default function MarkAttendance() {
  const { students, attendance, addAttendance } = useDataStore();
  const [selectedBatch, setSelectedBatch] = useState('batch001'); // Default for demo
  const [editMode, setEditMode] = useState(false);
  const [currentAttendance, setCurrentAttendance] = useState({});

  // Filter students for batch
  const batchStudents = students.filter(s => s.batchId === selectedBatch);

  // Load initial state (mock: all present)
  useState(() => {
    const initial = {};
    batchStudents.forEach(s => initial[s.id] = 'present');
    setCurrentAttendance(initial);
  }, [selectedBatch]);

  const toggleStatus = (studentId) => {
    const statuses = ['present', 'absent', 'late', 'letoff'];
    const current = currentAttendance[studentId] || 'present';
    const next = statuses[(statuses.indexOf(current) + 1) % statuses.length];
    setCurrentAttendance(prev => ({ ...prev, [studentId]: next }));
  };

  const handleSubmit = () => {
    // In real app, format payload and send to API
    alert('Attendance Submitted!');
    setEditMode(false);
  };

  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h5">Mark Attendance</Typography>
        <Box>
          <Button onClick={() => setEditMode(!editMode)} variant="outlined" sx={{ mr: 2 }}>
            {editMode ? 'Cancel' : 'Edit Mode'}
          </Button>
          <Button onClick={handleSubmit} variant="contained" disabled={!editMode}>
            Submit
          </Button>
        </Box>
      </Box>

      <Box mb={3}>
        <TextField select label="Select Class" value={selectedBatch} onChange={(e) => setSelectedBatch(e.target.value)} sx={{ width: 200 }}>
          <MenuItem value="batch001">CS-A-2023</MenuItem>
          <MenuItem value="batch002">CS-B-2023</MenuItem>
        </TextField>
      </Box>

      <ColorCodedGrid
        students={batchStudents}
        attendance={currentAttendance}
        onToggle={toggleStatus}
        editMode={editMode}
      />
    </Box>
  );
}
