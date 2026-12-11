import { Link as RouterLink } from 'react-router-dom'
import { Button, Container, Stack, Typography } from '@mui/material'
import Seo, { BRAND } from '../components/Seo'

export default function NotFound() {
  return (
    <Container sx={{ py: 10, textAlign: 'center' }}>
      <Seo title={`Page Not Found | ${BRAND}`} description="The page you are looking for does not exist." noindex />
      <Typography variant="h3" component="h1" gutterBottom>Page not found</Typography>
      <Typography color="text.secondary" mb={4}>
        The page you are looking for does not exist or has moved.
      </Typography>
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} justifyContent="center">
        <Button variant="contained" component={RouterLink} to="/">Go to homepage</Button>
        <Button variant="outlined" component={RouterLink} to="/products">Browse products</Button>
      </Stack>
    </Container>
  )
}
