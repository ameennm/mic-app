import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
  palette: {
    primary: { main: '#4A90E2' }, // Blue
    secondary: { main: '#50C878' }, // Green
    error: { main: '#FF6B6B' }, // Red
    warning: { main: '#FFA500' }, // Orange/Yellow
    info: { main: '#17A2B8' }, // Light blue
    success: { main: '#28A745' },
    attendance: {
      present: '#50C878',
      absent: '#FF6B6B',
      late: '#FFA500',
      letoff: '#4A90E2'
    }
  },
  typography: {
    fontFamily: 'Poppins, Roboto, Arial, sans-serif',
    h4: { fontWeight: 600 },
    h5: { fontWeight: 600 },
    h6: { fontWeight: 500 }
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
        }
      }
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          textTransform: 'none',
          fontWeight: 500
        }
      }
    }
  }
});
