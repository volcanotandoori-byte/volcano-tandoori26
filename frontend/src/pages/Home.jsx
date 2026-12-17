import { useEffect, useState } from 'react'
import { Link as RouterLink } from 'react-router-dom'
import { Alert, Box, Button, CircularProgress, Container, Grid, Stack, Typography } from '@mui/material'
import BuildIcon from '@mui/icons-material/Build'
import VerifiedIcon from '@mui/icons-material/Verified'
import SupportAgentIcon from '@mui/icons-material/SupportAgent'
import api from '../api/client'
import ProductCard from '../components/ProductCard'
import Seo, { BRAND, absoluteUrl } from '../components/Seo'
import { useSite } from '../context/SiteContext'

const features = [
  { icon: <BuildIcon fontSize="large" />, title: 'Handcrafted', text: 'Every oven is built by hand from top-grade materials' },
  { icon: <VerifiedIcon fontSize="large" />, title: 'Quality & Warranty', text: 'Manufacturing warranty and energy-efficient design' },
  { icon: <SupportAgentIcon fontSize="large" />, title: 'Installation & Service', text: 'Expert installation and after-sales support' },
]

export default function Home() {
  const { site } = useSite()
  const [products, setProducts] = useState(null)
  const [error, setError] = useState(false)

  useEffect(() => {
    api.get('/api/products').then((r) => setProducts(r.data)).catch(() => setError(true))
  }, [])

  // Show products flagged "showOnHome"; if none are flagged, show them all.
  const homeProducts = products?.some((p) => p.showOnHome) ? products.filter((p) => p.showOnHome) : products

  const orgSchema = site
    ? {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: site.companyName || BRAND,
        url: absoluteUrl('/'),
        logo: absoluteUrl('/logo.jpg'),
        ...(site.facebookUrl && { sameAs: [site.facebookUrl] }),
        ...(site.phone && { telephone: site.phone }),
        ...(site.email && { email: site.email }),
        ...(site.address && { address: { '@type': 'PostalAddress', streetAddress: site.address } }),
      }
    : undefined

  return (
    <>
      <Seo
        title={`Tandoor & Bakery Oven Manufacturer | ${BRAND}`}
        description="Volcano Tandoori manufactures handcrafted clay tandoor ovens and bakery ovens – baladi, conveyor and rotary. Warranty, installation and service. Get a quote."
        path="/"
        schema={orgSchema}
      />

      <Container sx={{ mt: -5 }}>
        <Grid container spacing={3}>
          {features.map((f) => (
            <Grid item xs={12} md={4} key={f.title}>
              <Stack direction="row" spacing={2} alignItems="center" sx={{ bgcolor: 'white', p: 3, borderRadius: 3, boxShadow: 3 }}>
                <Box sx={{ color: 'primary.main' }}>{f.icon}</Box>
                <Box>
                  <Typography component="h3" fontWeight={700}>{f.title}</Typography>
                  <Typography variant="body2" color="text.secondary">{f.text}</Typography>
                </Box>
              </Stack>
            </Grid>
          ))}
        </Grid>
      </Container>

      <Container sx={{ pt: 8 }}>
        <Typography variant="h4" component="h2" gutterBottom>Tandoor ovens and bakery ovens, made by hand</Typography>
        <Typography color="text.secondary" sx={{ maxWidth: 800, mb: 4 }}>
          {BRAND} is a manufacturer of handcrafted tandoor ovens and bakery ovens. Each oven is built from
          top-grade materials for even heat, efficient fuel use and a long service life in restaurants,
          bakeries and food businesses.
        </Typography>
        <Grid container spacing={4}>
          <Grid item xs={12} md={6}>
            <Typography variant="h6" component="h3" gutterBottom>Tandoor ovens</Typography>
            <Typography color="text.secondary">
              Our clay tandoor ovens are made for authentic cooking, with a heat-retaining clay core. They are
              available in sizes from domestic to jumbo, with the width, depth, height and weight listed on each
              tandoor product page.
            </Typography>
          </Grid>
          <Grid item xs={12} md={6}>
            <Typography variant="h6" component="h3" gutterBottom>Bakery ovens</Typography>
            <Typography color="text.secondary">
              Choose from traditional baladi bread ovens, automatic conveyor ovens for continuous production, and
              rotary rack ovens for bread, rolls and pastries. Fuel options such as gas, diesel or electric depend
              on the model.
            </Typography>
          </Grid>
        </Grid>
      </Container>

      <Container id="products" sx={{ py: 8 }}>
        <Typography variant="h4" component="h2" align="center" gutterBottom>Our Products</Typography>
        <Typography align="center" color="text.secondary" mb={5}>
          Explore ovens designed for quality, efficiency, and lasting performance.
        </Typography>
        {error && <Alert severity="error">Could not load products</Alert>}
        {!products && !error && <Box textAlign="center"><CircularProgress /></Box>}
        {products?.length === 0 && <Alert severity="info">No products available yet</Alert>}
        <Grid container spacing={3}>
          {homeProducts?.map((p) => (
            <Grid item xs={12} sm={6} md={4} key={p.id}>
              <ProductCard product={p} />
            </Grid>
          ))}
        </Grid>
        <Box textAlign="center" mt={5}>
          <Button variant="outlined" size="large" component={RouterLink} to="/products">View all products</Button>
        </Box>
      </Container>

      <Container sx={{ pb: 4 }}>
        <Typography variant="h4" component="h2" gutterBottom>Installation, warranty and service</Typography>
        <Typography color="text.secondary" sx={{ maxWidth: 800, mb: 3 }}>
          Every oven comes with a manufacturing warranty and an energy-efficient design. Our team provides expert
          installation and after-sales support, so your oven is ready for daily production.
        </Typography>
        <Button variant="contained" size="large" component={RouterLink} to="/contact">Request a Quote</Button>
      </Container>
    </>
  )
}
