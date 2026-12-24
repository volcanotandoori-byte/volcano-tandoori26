import { useEffect, useState } from 'react'
import { Alert, Box, CircularProgress, Container, Grid, Typography } from '@mui/material'
import api from '../api/client'
import ProductCard from '../components/ProductCard'
import Seo, { BRAND, absoluteUrl } from '../components/Seo'
import { productPath } from '../utils/slug'

export default function Products() {
  const [products, setProducts] = useState(null)
  const [error, setError] = useState(false)

  useEffect(() => {
    api.get('/api/products').then((r) => setProducts(r.data)).catch(() => setError(true))
  }, [])

  const listSchema = products?.length
    ? {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        itemListElement: products.map((p, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: p.name,
          url: absoluteUrl(productPath(p)),
        })),
      }
    : undefined

  return (
    <Container sx={{ py: 6 }}>
      <Seo
        title={`Commercial Clay Tandoor Oven & Bakery Oven | ${BRAND}`}
        description="Explore a commercial clay tandoor oven for restaurant kitchens and an electric baladi bread oven. Review product details and request a quote."
        path="/products"
        schema={listSchema}
      />
      <Typography variant="h4" component="h2" gutterBottom>Commercial Clay Tandoor Ovens & Bakery Ovens</Typography>
      <Typography color="text.secondary" mb={5} sx={{ maxWidth: 800 }}>
        Explore clay-chamber tandoor ovens and an electric baladi bread oven. Review the capacity, fuel type
        and dimensions listed for each model, open a product for more details, or contact us to discuss your
        requirements and request a quote.
      </Typography>
      {error && <Alert severity="error">Could not load products. Please try again later.</Alert>}
      {!products && !error && <Box textAlign="center"><CircularProgress /></Box>}
      {products?.length === 0 && <Alert severity="info">No products available yet.</Alert>}
      <Grid container spacing={3}>
        {products?.map((p) => (
          <Grid item xs={12} sm={6} md={4} key={p.id}>
            <ProductCard product={p} />
          </Grid>
        ))}
      </Grid>
    </Container>
  )
}
