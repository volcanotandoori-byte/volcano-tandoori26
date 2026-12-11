import { Link as RouterLink } from 'react-router-dom'
import { Box, Button, Card, CardActions, CardContent, CardMedia, Chip, Stack, Typography } from '@mui/material'
import BoltIcon from '@mui/icons-material/Bolt'
import SpeedIcon from '@mui/icons-material/Speed'
import LocalFireDepartmentIcon from '@mui/icons-material/LocalFireDepartment'
import { imageUrl } from '../api/client'
import { productPath } from '../utils/slug'

export default function ProductCard({ product }) {
  const img = imageUrl(product.imageUrl)
  const detailsTo = productPath(product)
  const alt = `${product.name}${product.capacity ? ` – ${product.capacity}` : ''}`

  return (
    <Card component="article" sx={{ height: '100%', display: 'flex', flexDirection: 'column', transition: '0.2s', '&:hover': { transform: 'translateY(-4px)', boxShadow: 6 } }}>
      {img ? (
        <Box
          component={RouterLink}
          to={detailsTo}
          aria-label={`View details for ${product.name}`}
          sx={{ display: 'block', width: 'calc(100% - 32px)', mx: 'auto', mt: 2 }}
        >
          {/* Real <img> so search engines can read the alt text */}
          <CardMedia
            component="img"
            image={img}
            alt={alt}
            loading="lazy"
            width="400"
            height="220"
            sx={{ height: 220, width: '100%', objectFit: 'cover', borderRadius: 1, display: 'block' }}
          />
        </Box>
      ) : (
        <Box
          component={RouterLink}
          to={detailsTo}
          aria-label={`View details for ${product.name}`}
          sx={{
            height: 220,
            width: 'calc(100% - 32px)',
            mx: 'auto',
            mt: 2,
            borderRadius: 1,
            display: 'grid',
            placeItems: 'center',
            textDecoration: 'none',
            background: 'linear-gradient(135deg,#e08a4f,#8a3d12)',
          }}
        >
          <LocalFireDepartmentIcon sx={{ fontSize: 80, color: 'white', opacity: 0.85 }} />
        </Box>
      )}
      <CardContent sx={{ flexGrow: 1 }}>
        <Stack direction="row" justifyContent="space-between" alignItems="center" mb={1}>
          <Typography variant="h6" component="h3" fontWeight={700}>{product.name}</Typography>
          {product.isFeatured && <Chip label="Featured" color="primary" size="small" />}
        </Stack>
        <Typography color="text.secondary" sx={{ display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
          {product.description}
        </Typography>
        <Stack direction="row" spacing={1} mt={2} flexWrap="wrap" useFlexGap>
          {product.capacity && <Chip icon={<SpeedIcon />} label={product.capacity} size="small" variant="outlined" />}
          {product.fuelType && <Chip icon={<BoltIcon />} label={product.fuelType} size="small" variant="outlined" />}
        </Stack>
      </CardContent>
      <CardActions sx={{ p: 2, pt: 0 }}>
        <Button component={RouterLink} to={detailsTo} variant="outlined" fullWidth aria-label={`View details for ${product.name}`}>
          View Details
        </Button>
        <Button component={RouterLink} to={`/contact?product=${product.id}`} variant="contained" fullWidth aria-label={`Request a quote for ${product.name}`}>
          Get a Quote
        </Button>
      </CardActions>
    </Card>
  )
}
