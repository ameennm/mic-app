import { createTheme } from '@mui/material/styles'

const theme = createTheme({
  palette: {
    primary: {
      main: '#4A90E2', // EMBASE Blue
      light: '#e3f2fd',
      dark: '#1565c0',
    },
    secondary: {
      main: '#f50057',
    },
    success: {
      main: '#4caf50', // Green for Present/Paid
    },
    error: {
      main: '#f44336', // Red for Absent/Due
    },
    warning: {
      main: '#ff9800', // Yellow for Late
    },
    info: {
      main: '#2196f3', // Blue for Let-off
    },
    background: {
      default: '#f4f6f8',
      paper: '#ffffff',
    },
    text: {
      primary: '#2d3436',
      secondary: '#636e72',
    }
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h4: {
      fontWeight: 600,
      fontSize: '1.5rem',
      color: '#2d3436'
    },
    h6: {
      fontWeight: 500,
    },
    subtitle1: {
      fontWeight: 500,
    }
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          boxShadow: 'none', // Flat Design
          border: '1px solid #e0e0e0',
          borderRadius: 8,
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          textTransform: 'none',
          fontWeight: 600
        },
        contained: {
          boxShadow: 'none',
          '&:hover': {
            boxShadow: 'none'
          }
        }
      }
    },
    MuiPaper: {
      styleOverrides: {
        root: {
            backgroundImage: 'none'
        }
      }
    },
    MuiBottomNavigationAction: {
        styleOverrides: {
            label: {
                fontSize: '0.7rem',
                '&.Mui-selected': {
                    fontSize: '0.75rem'
                }
            }
        }
    }
  },
})

export default theme
