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
  { icon: <BuildIcon fontSize="large" />, title: 'Clay tandoor craftsmanship', text: 'Explore clay-chamber tandoors, including a distinctive mosaic model.' },
  { icon: <VerifiedIcon fontSize="large" />, title: 'Bakery oven range', text: 'Compare baladi, conveyor and rotary rack oven models.' },
  { icon: <SupportAgentIcon fontSize="large" />, title: 'Specifications & quotes', text: 'Review listed capacities, fuel options and dimensions, then contact us.' },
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
        title={`Handcrafted Tandoor & Bakery Ovens | ${BRAND}`}
        description="Explore handcrafted clay tandoor ovens, baladi bread ovens, conveyor ovens and rotary rack ovens. Compare listed specifications and request a quote."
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
        <Typography variant="h4" component="h2" gutterBottom>Clay tandoor ovens and bakery equipment for professional kitchens</Typography>
        <Typography color="text.secondary" sx={{ maxWidth: 800, mb: 4 }}>
          {BRAND} brings together clay tandoor ovens for tandoor cooking and commercial ovens for bakery
          production. Explore the models, compare the specifications provided, and contact us to discuss
          which oven may suit your kitchen or bakery.
        </Typography>
        <Grid container spacing={4}>
          <Grid item xs={12} md={6}>
            <Typography variant="h6" component="h3" gutterBottom>Tandoor ovens</Typography>
            <Typography color="text.secondary">
              Browse clay tandoor models, including a mosaic-finished oven. Size information for standard
              tandoor models and the Single and Twin mosaic configurations is listed on the product pages.
              Contact us to confirm details for your intended setup.
            </Typography>
          </Grid>
          <Grid item xs={12} md={6}>
            <Typography variant="h6" component="h3" gutterBottom>Bakery ovens</Typography>
            <Typography color="text.secondary">
              The range includes a traditional baladi bread oven, an automatic conveyor oven and a rotary
              rack oven. Check each listing for its stated capacity, fuel options and dimensions.
            </Typography>
          </Grid>
        </Grid>
      </Container>

      <Container id="products" sx={{ py: 8 }}>
        <Typography variant="h4" component="h2" align="center" gutterBottom>Our Products</Typography>
        <Typography align="center" color="text.secondary" mb={5}>
          Compare clay tandoors and bakery ovens by model and listed specifications.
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
        <Typography variant="h4" component="h2" gutterBottom>Discuss your oven requirements</Typography>
        <Typography color="text.secondary" sx={{ maxWidth: 800, mb: 3 }}>
          Need help comparing a tandoor, baladi bread oven, conveyor oven or rotary rack oven? Contact our team
          to discuss your requirements and confirm product specifications, availability and service details.
        </Typography>
        <Button variant="contained" size="large" component={RouterLink} to="/contact">Request a Quote</Button>
      </Container>
    </>
  )
}
