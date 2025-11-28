import React from 'react'
import { Outlet, useNavigate, useLocation } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'
import {
  AppBar,
  Box,
  Toolbar,
  Typography,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Divider,
  Paper,
  BottomNavigation,
  BottomNavigationAction,
  useMediaQuery,
  Avatar
} from '@mui/material'
import { useTheme } from '@mui/material/styles'
// Icons
import DashboardIcon from '@mui/icons-material/Dashboard'
import LogoutIcon from '@mui/icons-material/Logout'
import PersonIcon from '@mui/icons-material/Person'
import EventNoteIcon from '@mui/icons-material/EventNote' // Attendance
import AttachMoneyIcon from '@mui/icons-material/AttachMoney' // Fees
import EventBusyIcon from '@mui/icons-material/EventBusy' // Leave
import SchoolIcon from '@mui/icons-material/School' // Admission/Cert
import AssignmentIcon from '@mui/icons-material/Assignment' // Exams
import MenuIcon from '@mui/icons-material/Menu'

const drawerWidth = 260

const DashboardLayout = () => {
  const { user, role, signOut } = useAuthStore()
  const navigate = useNavigate()
  const location = useLocation()
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('md'))
  const [mobileOpen, setMobileOpen] = React.useState(false)

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen)
  }

  const handleLogout = async () => {
    await signOut()
    navigate('/login')
  }

  // Define Menus based on Role
  const getMenuItems = () => {
    if (role === 'admin') {
        return [
            { text: 'Dashboard', icon: <DashboardIcon />, path: '/admin/dashboard' },
            { text: 'Timetable', icon: <EventNoteIcon />, path: '/admin/timetable' },
            { text: 'Fees', icon: <AttachMoneyIcon />, path: '/admin/fees' },
            { text: 'Admission & TC', icon: <SchoolIcon />, path: '/admin/admissions' },
            { text: 'Exam Setup', icon: <AssignmentIcon />, path: '/admin/exams' },
            { text: 'Leave Requests', icon: <EventBusyIcon />, path: '/admin/leaves' },
        ]
    } else if (role === 'teacher') {
        return [
            { text: 'Home', icon: <DashboardIcon />, path: '/teacher/dashboard' },
            { text: 'Attendance', icon: <EventNoteIcon />, path: '/teacher/attendance' },
            { text: 'Leave', icon: <EventBusyIcon />, path: '/teacher/leave' },
            { text: 'Exams', icon: <AssignmentIcon />, path: '/teacher/exams' }, // Invigilation
        ]
    } else if (role === 'student') {
        return [
            { text: 'Home', icon: <DashboardIcon />, path: '/student/dashboard' },
            { text: 'Attendance', icon: <EventNoteIcon />, path: '/student/attendance' },
            { text: 'Fees', icon: <AttachMoneyIcon />, path: '/student/fees' },
            { text: 'Certificates', icon: <SchoolIcon />, path: '/student/certificates' },
        ]
    }
    return []
  }

  const menuItems = getMenuItems()

  // Sidebar Content (Admin)
  const drawer = (
    <Box sx={{ height: '100%', bgcolor: '#fff' }}>
      <Toolbar sx={{ bgcolor: 'primary.main', color: 'white' }}>
        <Typography variant="h6" noWrap component="div" fontWeight="bold">
          EMBASE Pro
        </Typography>
      </Toolbar>
      <Box sx={{ p: 2, display: 'flex', alignItems: 'center', gap: 2, bgcolor: '#f5f5f5' }}>
         <Avatar sx={{ bgcolor: 'secondary.main' }}>{user?.user_metadata?.full_name?.[0]}</Avatar>
         <Box>
            <Typography variant="subtitle2" fontWeight="bold">{user?.user_metadata?.full_name}</Typography>
            <Typography variant="caption" color="text.secondary">{role.toUpperCase()}</Typography>
         </Box>
      </Box>
      <List>
        {menuItems.map((item) => (
          <ListItem key={item.text} disablePadding>
            <ListItemButton
                selected={location.pathname === item.path}
                onClick={() => {
                    navigate(item.path)
                    setMobileOpen(false)
                }}
                sx={{
                    '&.Mui-selected': {
                        bgcolor: 'primary.light',
                        color: 'primary.main',
                        borderRight: '4px solid',
                        borderColor: 'primary.main'
                    }
                }}
            >
              <ListItemIcon sx={{ color: location.pathname === item.path ? 'primary.main' : 'inherit' }}>
                {item.icon}
              </ListItemIcon>
              <ListItemText primary={item.text} primaryTypographyProps={{ fontWeight: 500 }} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
      <Divider />
      <List>
         <ListItem disablePadding>
            <ListItemButton onClick={handleLogout}>
              <ListItemIcon>
                <LogoutIcon />
              </ListItemIcon>
              <ListItemText primary="Logout" />
            </ListItemButton>
          </ListItem>
      </List>
    </Box>
  )

  // Layout for Teacher/Student (Mobile Friendly with Bottom Nav)
  if (role !== 'admin') {
      return (
        <Box sx={{ pb: 7, minHeight: '100vh', bgcolor: '#f4f6f8' }}>
            <AppBar position="sticky" elevation={0} sx={{ bgcolor: 'white', color: 'text.primary', borderBottom: '1px solid #eee' }}>
                <Toolbar>
                    <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: 'bold', color: 'primary.main' }}>
                        {menuItems.find(m => m.path === location.pathname)?.text || 'EMBASE'}
                    </Typography>
                    <IconButton edge="end" color="inherit" onClick={handleLogout}>
                        <LogoutIcon />
                    </IconButton>
                </Toolbar>
            </AppBar>

            <Box component="main" sx={{ p: 2 }}>
                <Outlet />
            </Box>

            <Paper sx={{ position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 1000 }} elevation={3}>
                <BottomNavigation
                    showLabels
                    value={location.pathname}
                    onChange={(event, newValue) => {
                        navigate(newValue)
                    }}
                >
                    {menuItems.map(item => (
                        <BottomNavigationAction
                            key={item.path}
                            label={item.text}
                            value={item.path}
                            icon={item.icon}
                        />
                    ))}
                </BottomNavigation>
            </Paper>
        </Box>
      )
  }

  // Layout for Admin (Sidebar)
  return (
    <Box sx={{ display: 'flex', bgcolor: '#f4f6f8', minHeight: '100vh' }}>
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          width: { sm: `calc(100% - ${drawerWidth}px)` },
          ml: { sm: `${drawerWidth}px` },
          bgcolor: 'white',
          color: 'text.primary',
          borderBottom: '1px solid #eee'
        }}
      >
        <Toolbar>
          <IconButton
            color="inherit"
            aria-label="open drawer"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ mr: 2, display: { sm: 'none' } }}
          >
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" noWrap component="div" sx={{ flexGrow: 1 }}>
            {/* Header Content */}
          </Typography>
        </Toolbar>
      </AppBar>
      <Box
        component="nav"
        sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}
      >
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{ keepMounted: true }}
          sx={{
            display: { xs: 'block', sm: 'none' },
            '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth },
          }}
        >
          {drawer}
        </Drawer>
        <Drawer
          variant="permanent"
          sx={{
            display: { xs: 'none', sm: 'block' },
            '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth, borderRight: '1px solid #eee' },
          }}
          open
        >
          {drawer}
        </Drawer>
      </Box>
      <Box
        component="main"
        sx={{ flexGrow: 1, p: 3, width: { sm: `calc(100% - ${drawerWidth}px)` } }}
      >
        <Toolbar />
        <Outlet />
      </Box>
    </Box>
  )
}

export default DashboardLayout
