import { useState } from 'react'
import { NavLink, Outlet, Link as RouterLink } from 'react-router-dom'
import {
  AppBar, Box, Button, Divider, Drawer, IconButton, List, ListItemButton, ListItemIcon,
  ListItemText, Toolbar, Typography,
} from '@mui/material'
import MenuIcon from '@mui/icons-material/Menu'
import DashboardIcon from '@mui/icons-material/Dashboard'
import InventoryIcon from '@mui/icons-material/Inventory'
import StraightenIcon from '@mui/icons-material/Straighten'
import ArticleIcon from '@mui/icons-material/Article'
import MailIcon from '@mui/icons-material/Mail'
import PeopleIcon from '@mui/icons-material/People'
import LogoutIcon from '@mui/icons-material/Logout'
import OpenInNewIcon from '@mui/icons-material/OpenInNew'
import { useAuth } from '../context/AuthContext'

const width = 240
const items = [
  { to: '/admin', label: 'Dashboard', icon: <DashboardIcon />, end: true },
  { to: '/admin/products', label: 'Products', icon: <InventoryIcon /> },
  { to: '/admin/tandoori-sizes', label: 'Tandoori Sizes', icon: <StraightenIcon /> },
  { to: '/admin/content', label: 'About / Contact', icon: <ArticleIcon /> },
  { to: '/admin/messages', label: 'Messages', icon: <MailIcon /> },
  { to: '/admin/admins', label: 'Admins', icon: <PeopleIcon /> },
]

export default function AdminLayout() {
  const { admin, logout } = useAuth()
  const [mobileOpen, setMobileOpen] = useState(false)

  const drawer = (
    <Box>
      <Toolbar sx={{ gap: 1 }}>
        <Box component="img" src="/logo.jpg" alt="logo" sx={{ height: 40, width: 40 }} />
        <Typography variant="h6" fontWeight={800} color="primary">Admin Panel</Typography>
      </Toolbar>
      <Divider />
      <List>
        {items.map((i) => (
          <ListItemButton key={i.to} component={NavLink} to={i.to} end={i.end} onClick={() => setMobileOpen(false)}
            sx={{ '&.active': { bgcolor: 'primary.main', color: 'white', '& .MuiListItemIcon-root': { color: 'white' } }, mx: 1, borderRadius: 2 }}>
            <ListItemIcon>{i.icon}</ListItemIcon>
            <ListItemText primary={i.label} />
          </ListItemButton>
        ))}
      </List>
    </Box>
  )

  return (
    <Box sx={{ display: 'flex' }}>
      <AppBar position="fixed" sx={{ width: { md: `calc(100% - ${width}px)` }, ml: { md: `${width}px` } }} color="secondary">
        <Toolbar>
          <IconButton color="inherit" sx={{ display: { md: 'none' }, mr: 1 }} onClick={() => setMobileOpen(true)}><MenuIcon /></IconButton>
          <Typography sx={{ flexGrow: 1 }}>Welcome, {admin?.fullName || admin?.username}</Typography>
          <Button color="inherit" component={RouterLink} to="/" target="_blank" startIcon={<OpenInNewIcon />}>View Site</Button>
          <Button color="inherit" onClick={logout} startIcon={<LogoutIcon />}>Logout</Button>
        </Toolbar>
      </AppBar>
      <Box component="nav" sx={{ width: { md: width }, flexShrink: { md: 0 } }}>
        <Drawer anchor="left" variant="temporary" open={mobileOpen} onClose={() => setMobileOpen(false)}
          sx={{ display: { xs: 'block', md: 'none' }, '& .MuiDrawer-paper': { width } }}>{drawer}</Drawer>
        <Drawer anchor="left" variant="permanent" open
          sx={{ display: { xs: 'none', md: 'block' }, '& .MuiDrawer-paper': { width } }}>{drawer}</Drawer>
      </Box>
      <Box component="main" sx={{ flexGrow: 1, p: 3, width: { md: `calc(100% - ${width}px)` }, minHeight: '100vh' }}>
        <Toolbar />
        <Outlet />
      </Box>
    </Box>
  )
}
