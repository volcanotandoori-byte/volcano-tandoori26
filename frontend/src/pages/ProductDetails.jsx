import { useEffect, useState } from 'react'
import { Link as RouterLink, useParams } from 'react-router-dom'
import { Alert, Box, Breadcrumbs, Button, CircularProgress, Container, Dialog, DialogContent, Grid, Link as MuiLink, Paper, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography } from '@mui/material'
import LocalFireDepartmentIcon from '@mui/icons-material/LocalFireDepartment'
import WhatsAppIcon from '@mui/icons-material/WhatsApp'
import api, { imageUrl, whatsAppUrl } from '../api/client'
import { useSite } from '../context/SiteContext'
import { mosaicDescription, mosaicSizes, tandooriSizes as defaultTandooriSizes } from '../data/siteData'
import Seo, { BRAND, absoluteUrl, truncate } from '../components/Seo'
import { productPath } from '../utils/slug'

export default function ProductDetails() {
  const { id } = useParams()
  const { site } = useSite()
  const [product, setProduct] = useState(null)
  const [tandooriSizes, setTandooriSizes] = useState(null)
  const [error, setError] = useState(false)
  const [sizesError, setSizesError] = useState(false)
  const [previewImage, setPreviewImage] = useState(null)

  useEffect(() => {
    setProduct(null)
    setError(false)
    api.get(`/api/products/${id}`).then((r) => setProduct(r.data)).catch(() => setError(true))
  }, [id])

  useEffect(() => {
    if (!product) return
    if (product.id === 4) {
      setTandooriSizes(mosaicSizes)
      return
    }
    api.get('/api/tandoori-sizes').then((r) => setTandooriSizes(r.data)).catch(() => {
      setTandooriSizes(defaultTandooriSizes)
      setSizesError(true)
    })
  }, [product])

  if (error) {
    return (
      <Container sx={{ py: 6 }}>
        <Seo title={`Product Not Found | ${BRAND}`} description="This product could not be found." noindex />
        <Typography variant="h4" component="h1" gutterBottom>Product not found</Typography>
        <Alert severity="warning" sx={{ mb: 3 }}>This product does not exist or is no longer available.</Alert>
        <Button variant="contained" component={RouterLink} to="/products">Browse all products</Button>
      </Container>
    )
  }
  if (!product) return <Box textAlign="center" py={8}><CircularProgress /></Box>

  const detailImages = product.imageUrl3
    ? [imageUrl(product.imageUrl2), imageUrl(product.imageUrl3)]
    : [imageUrl(product.imageUrl), imageUrl(product.imageUrl2)]
  const images = detailImages.filter(Boolean)
  const whatsappLink = whatsAppUrl(site?.whatsApp, `Hello ${site?.companyName || BRAND}! I’m interested in ${product.name}. Could you please share more details, pricing, and availability?`)
  const specs = [
    ['Production Capacity', product.capacity],
    ['Fuel Type', product.fuelType],
    ['Dimensions', product.dimensions],
  ].filter(([, v]) => v)

  const path = productPath(product)
  const baseAlt = `${product.name}${product.capacity ? ` – ${product.capacity}` : ''}`
  const title = product.id === 4
    ? `Commercial Clay Tandoor Oven – Mosaic Model | ${BRAND}`
    : `${product.name}${product.capacity ? ` – ${product.capacity}` : ''} | ${BRAND}`
  const description = truncate(
    `${product.id === 4 ? mosaicDescription : product.description || ''} ${specs.map(([k, v]) => `${k}: ${v}.`).join(' ')}`.trim() ||
      `${product.name} by ${BRAND}. Request a quote.`,
    155,
  )

  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: product.name,
      description: product.id === 4 ? mosaicDescription : product.description || undefined,
      image: images.map(absoluteUrl),
      sku: String(product.id),
      brand: { '@type': 'Brand', name: BRAND },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: absoluteUrl('/') },
        { '@type': 'ListItem', position: 2, name: 'Products', item: absoluteUrl('/products') },
        { '@type': 'ListItem', position: 3, name: product.name, item: absoluteUrl(path) },
      ],
    },
  ]

  return (
    <Container sx={{ py: 6 }}>
      <Seo title={title} description={description} path={path} image={images[0]} type="product" schema={schema} />

      <Breadcrumbs aria-label="Breadcrumb" sx={{ mb: 3 }}>
        <MuiLink component={RouterLink} to="/" underline="hover" color="inherit">Home</MuiLink>
        <MuiLink component={RouterLink} to="/products" underline="hover" color="inherit">Products</MuiLink>
        <Typography color="text.primary">{product.name}</Typography>
      </Breadcrumbs>

      <Grid container spacing={5}>
        <Grid item xs={12} md={6}>
          {images.length > 0 ? (
            <Grid container spacing={2}>
              {images.map((src, index) => (
                <Grid item xs={images.length === 1 ? 12 : 6} key={`${src}-${index}`}>
                  <Box
                    component="img"
                    src={src}
                    alt={index === 0 ? baseAlt : `${product.name} – additional view`}
                    onClick={() => setPreviewImage(src)}
                    sx={{ width: '100%', height: { xs: 240, sm: 320 }, objectFit: 'cover', borderRadius: 3, boxShadow: 3, cursor: 'pointer' }}
                  />
                </Grid>
              ))}
            </Grid>
          ) : (
            <Box sx={{ height: 360, borderRadius: 3, display: 'grid', placeItems: 'center', background: 'linear-gradient(135deg,#e08a4f,#8a3d12)' }}>
              <LocalFireDepartmentIcon sx={{ fontSize: 140, color: 'white' }} />
            </Box>
          )}
        </Grid>
        <Grid item xs={12} md={6}>
          {/* The product name is the page's H1 */}
          <Typography variant="h4" component="h1" gutterBottom>{product.name}</Typography>
          <Typography color="text.secondary" sx={{ whiteSpace: 'pre-line', mb: 3 }}>
            {product.id === 4 ? mosaicDescription : product.description}
          </Typography>
          {specs.length > 0 && (
            <Paper variant="outlined" sx={{ mb: 3 }}>
              <Table size="small">
                <TableBody>
                  {specs.map(([k, v]) => (
                    <TableRow key={k}>
                      <TableCell sx={{ fontWeight: 700, width: 160 }}>{k}</TableCell>
                      <TableCell>{v}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Paper>
          )}
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
            <Button variant="contained" size="large" component={RouterLink} to={`/contact?product=${product.id}`}>Request a Quote</Button>
            {whatsappLink && (
              <Button variant="outlined" color="success" size="large" startIcon={<WhatsAppIcon />}
                href={whatsappLink} target="_blank" rel="noopener noreferrer">
                WhatsApp
              </Button>
            )}
          </Stack>
        </Grid>
      </Grid>

      {product && (
        <Box sx={{ mt: 6 }}>
          <Typography variant="h5" component="h2" gutterBottom>
            {product.id === 4 ? 'Tandoori Mosaic sizes and technical specifications' : 'Tandoor oven sizes and technical specifications'}
          </Typography>
          {sizesError && product.id !== 4 && <Alert severity="warning" sx={{ mb: 2 }}>Could not load saved specifications; showing default values.</Alert>}
          {!tandooriSizes ? <CircularProgress /> : (
            <TableContainer component={Paper} variant="outlined">
              <Table sx={{ minWidth: 650 }}>
                <TableHead>
                  <TableRow sx={{ bgcolor: 'action.hover' }}>
                    {(product.id === 4
                      ? ['TANDOORI MOSAIC', 'WIDTH', 'DEPTH', 'HEIGHT', 'WEIGHT']
                      : ['Tandoori', 'Width', 'Depth', 'Height', 'Weight']
                    ).map((heading) => (
                      <TableCell key={heading} sx={{ fontWeight: 700 }}>{heading}</TableCell>
                    ))}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {tandooriSizes.map((row, index) => (
                    <TableRow key={`${row.size}-${index}`} sx={{ '&:nth-of-type(even)': { bgcolor: 'action.hover' } }}>
                      {[row.size, row.width, row.depth, row.height, row.weight].map((value, cellIndex) => (
                        <TableCell key={cellIndex}>{value}</TableCell>
                      ))}
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </Box>
      )}

      <Dialog open={!!previewImage} onClose={() => setPreviewImage(null)} maxWidth="lg">
        <DialogContent sx={{ p: 1 }}>
          {previewImage && (
            <Box component="img" src={previewImage} alt={baseAlt} sx={{ display: 'block', maxWidth: '100%', maxHeight: '85vh' }} />
          )}
        </DialogContent>
      </Dialog>
    </Container>
  )
}
