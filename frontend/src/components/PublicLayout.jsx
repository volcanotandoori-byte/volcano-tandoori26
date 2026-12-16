import { useState } from 'react'
import { Link as RouterLink, Outlet, useLocation } from 'react-router-dom'
import {
  AppBar, Box, Button, Container, Drawer, Fab, Grid, IconButton, List, ListItemButton,
  ListItemText, Stack, Toolbar, Typography,
} from '@mui/material'
import MenuIcon from '@mui/icons-material/Menu'
import WhatsAppIcon from '@mui/icons-material/WhatsApp'
import FacebookIcon from '@mui/icons-material/Facebook'
import PhoneIcon from '@mui/icons-material/Phone'
import EmailIcon from '@mui/icons-material/Email'
import PlaceIcon from '@mui/icons-material/Place'
import { useSite } from '../context/SiteContext'
import { whatsAppUrl } from '../api/client'
import { siteContent } from '../data/siteData'
import { BRAND } from './Seo'

const links = [
  { to: '/', label: 'Home' },
  { to: '/products', label: 'Products' },
  { to: '/about', label: 'About Us' },
  { to: '/contact', label: 'Buy Now' },
]

// Hero (and its H1) only for these pages. Product details and 404 have their own H1.
const heroes = {
  '/': {
    title: 'Handcrafted Tandoor Ovens & Bakery Ovens Built for Performance',
  },
  '/products': {
    title: 'Our Tandoor Ovens & Bakery Ovens',
    subtitle: 'Explore ovens designed for quality, efficiency, and lasting performance.',
  },
  '/about': {
    title: 'About Volcano Tandoori: Bakery & Tandoor Oven Manufacturer',
    subtitle: 'Learn about our craftsmanship and experience.',
  },
  '/contact': {
    title: 'Contact Us & Request a Quote',
    subtitle: 'Reach our team using the contact details below.',
  },
}

export default function PublicLayout() {
  const { site } = useSite()
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const normalizedPath = pathname.length > 1 ? pathname.replace(/\/$/, '') : pathname
  const hero = heroes[normalizedPath]
  const heroSubtitle = normalizedPath === '/' ? site?.slogan : hero?.subtitle
  const companyName = site?.companyName || BRAND

  const isActive = (to) => (to === '/' ? normalizedPath === '/' : normalizedPath === to || normalizedPath.startsWith(`${to}/`))

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <AppBar position="sticky" color="inherit" elevation={1} sx={{ bgcolor: 'white' }}>
        <Container>
          <Toolbar disableGutters>
            <Stack component={RouterLink} to="/" direction="row" alignItems="center" spacing={1}
              sx={{ textDecoration: 'none', color: 'primary.main', flexGrow: 1 }}>
              <Box component="img" src="/logo.jpg" alt={`${companyName} logo`} width="52" height="52" sx={{ height: 52, width: 52 }} />
              <Typography variant="h6" component="span" fontWeight={800}>{site?.companyName || '...'}</Typography>
            </Stack>
            <Stack component="nav" aria-label="Main navigation" direction="row" spacing={1} sx={{ display: { xs: 'none', md: 'flex' } }}>
              {links.map((l) => (
                <Button key={l.label} component={RouterLink} to={l.to} className={isActive(l.to) ? 'active' : undefined} color="secondary"
                  sx={{ '&.active': { color: 'primary.main', borderBottom: 2, borderRadius: 0 } }}>
                  {l.label}
                </Button>
              ))}
            </Stack>
            <IconButton sx={{ display: { md: 'none' } }} onClick={() => setOpen(true)} aria-label="Open menu">
              <MenuIcon />
            </IconButton>
          </Toolbar>
        </Container>
      </AppBar>

      {hero && (
        <Box
          sx={{
            backgroundImage: 'linear-gradient(90deg, rgba(30,15,10,0.88) 0%, rgba(62,39,35,0.65) 50%, rgba(62,39,35,0.15) 100%), url(/hero.jpg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            color: 'white',
            py: { xs: 8, md: 12 },
          }}
        >
          <Container>
            <Typography variant="h3" component="h1" gutterBottom>{hero.title}</Typography>
            {heroSubtitle && <Typography variant="h6" component="p" sx={{ opacity: 0.9, maxWidth: 700 }}>{heroSubtitle}</Typography>}
          </Container>
        </Box>
      )}

      <Drawer anchor="left" open={open} onClose={() => setOpen(false)}>
        <List component="nav" aria-label="Mobile navigation" sx={{ width: 240 }}>
          {links.map((l) => (
            <ListItemButton key={l.label} component={RouterLink} to={l.to} onClick={() => setOpen(false)} selected={isActive(l.to)}>
              <ListItemText primary={l.label} />
            </ListItemButton>
          ))}
        </List>
      </Drawer>

      <Box component="main" sx={{ flexGrow: 1 }}>
        <Outlet />
      </Box>

      <Box component="footer" sx={{ bgcolor: 'secondary.main', color: 'white', py: 5, mt: 6 }}>
        <Container>
          <Grid container spacing={4}>
            <Grid item xs={12} md={5}>
              <Stack direction="row" alignItems="center" spacing={1.5} mb={1}>
                <Box component="img" src="/logo.jpg" alt={`${companyName} logo`} width="64" height="64" loading="lazy" sx={{ height: 64, width: 64 }} />
                <Typography variant="h6" component="p" fontWeight={800}>{site?.companyName}</Typography>
              </Stack>
              <Typography sx={{ opacity: 0.8 }}>{site?.slogan}</Typography>
            </Grid>
            <Grid item xs={12} md={4}>
              <Typography variant="h6" component="p" gutterBottom>Get in Touch</Typography>
              <Stack spacing={1} sx={{ opacity: 0.9 }}>
                {site?.phone && (
                  <Stack direction="row" spacing={1}>
                    <PhoneIcon fontSize="small" />
                    <a href={`tel:${site.phone.replace(/[^\d+]/g, '')}`} dir="ltr" style={{ color: 'inherit', textDecoration: 'none' }}>{site.phone}</a>
                  </Stack>
                )}
                {site?.email && (
                  <Stack direction="row" spacing={1}>
                    <EmailIcon fontSize="small" />
                    <a href={`mailto:${site.email}`} style={{ color: 'inherit', textDecoration: 'none' }}>{site.email}</a>
                  </Stack>
                )}
                {site?.address && <Stack direction="row" spacing={1}><PlaceIcon fontSize="small" /><span>{site.address}</span></Stack>}
              </Stack>
            </Grid>
            <Grid item xs={12} md={3}>
              <Typography variant="h6" component="p" gutterBottom>Links</Typography>
              <Stack component="nav" aria-label="Footer navigation" spacing={0.5}>
                {[...links.filter((l) => l.to !== '/contact'), { to: '/contact', label: 'Contact Us' }].map((l) => (
                  <Typography key={l.label} component={RouterLink} to={l.to} sx={{ color: 'inherit', opacity: 0.85, textDecoration: 'none' }}>
                    {l.label}
                  </Typography>
                ))}
              </Stack>
            </Grid>
          </Grid>
          <Typography variant="body2" align="center" sx={{ mt: 4, opacity: 0.6 }}>
            © {new Date().getFullYear()} {site?.companyName} — All rights reserved
          </Typography>
        </Container>
      </Box>

      <Fab
        href={site?.facebookUrl || siteContent.facebookUrl}
        target="_blank"
        rel="noopener noreferrer"
        sx={{
          position: 'fixed',
          bottom: site?.whatsApp ? 88 : 24,
          right: 24,
          bgcolor: '#1877F2',
          color: '#fff',
          '&:hover': { bgcolor: '#166FE5' },
        }}
        aria-label="Visit us on Facebook"
      >
        <FacebookIcon />
      </Fab>
      {site?.whatsApp && (
        <Fab
          color="success"
          href={whatsAppUrl(site.whatsApp, `Hello ${companyName}! I’d like to learn more about your tandoor and bakery ovens. Could you please help me?`)}
          target="_blank"
          rel="noopener noreferrer"
          sx={{ position: 'fixed', bottom: 24, right: 24 }}
          aria-label="Chat on WhatsApp"
        >
          <WhatsAppIcon />
        </Fab>
      )}
    </Box>
  )
}
