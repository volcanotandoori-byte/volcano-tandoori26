import { Link as RouterLink } from 'react-router-dom'
import { Box, Button, CircularProgress, Container, Grid, Paper, Stack, Typography } from '@mui/material'
import VisibilityIcon from '@mui/icons-material/Visibility'
import FlagIcon from '@mui/icons-material/Flag'
import { useSite } from '../context/SiteContext'
import Seo, { BRAND } from '../components/Seo'

export default function About() {
  const { site } = useSite()

  const seo = (
    <Seo
      title={`About Us – Bakery & Tandoor Oven Maker | ${BRAND}`}
      description="Learn about Volcano Tandoori, a manufacturer of handcrafted tandoor ovens and bakery ovens, and our approach to quality, installation and service."
      path="/about"
    />
  )

  if (!site) return <Box textAlign="center" py={8}>{seo}<CircularProgress /></Box>

  return (
    <Container sx={{ py: 6 }}>
      {seo}
      <Typography variant="h4" component="h2" gutterBottom>Our Story</Typography>
      <Typography sx={{ whiteSpace: 'pre-line', fontSize: 18, lineHeight: 2, mb: 5, maxWidth: 900 }}>{site.aboutText}</Typography>
      <Grid container spacing={3}>
        {[
          { icon: <VisibilityIcon />, title: 'Our Vision', text: site.vision },
          { icon: <FlagIcon />, title: 'Our Mission', text: site.mission },
        ].filter((x) => x.text).map((x) => (
          <Grid item xs={12} md={6} key={x.title}>
            <Paper sx={{ p: 3, height: '100%', borderTop: 4, borderColor: 'primary.main' }}>
              <Typography variant="h6" component="h3" sx={{ display: 'flex', alignItems: 'center', gap: 1, color: 'primary.main' }} gutterBottom>
                {x.icon} {x.title}
              </Typography>
              <Typography>{x.text}</Typography>
            </Paper>
          </Grid>
        ))}
      </Grid>

      <Box sx={{ mt: 6 }}>
        <Typography variant="h4" component="h2" gutterBottom>Why choose {BRAND}</Typography>
        <Typography color="text.secondary" sx={{ maxWidth: 800, mb: 3 }}>
          Every oven is handcrafted from top-grade materials, backed by a manufacturing warranty, and supported by
          expert installation and after-sales service.
        </Typography>
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
          <Button variant="contained" component={RouterLink} to="/products">See our ovens</Button>
          <Button variant="outlined" component={RouterLink} to="/contact">Request a quote</Button>
        </Stack>
      </Box>
    </Container>
  )
}
