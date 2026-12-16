import { Box, Container, Grid, Paper, Stack, Typography } from '@mui/material'
import PhoneIcon from '@mui/icons-material/Phone'
import EmailIcon from '@mui/icons-material/Email'
import PlaceIcon from '@mui/icons-material/Place'
import AccessTimeIcon from '@mui/icons-material/AccessTime'
import WhatsAppIcon from '@mui/icons-material/WhatsApp'
import FacebookIcon from '@mui/icons-material/Facebook'
import { whatsAppUrl } from '../api/client'
import { siteContent } from '../data/siteData'
import { useSite } from '../context/SiteContext'
import Seo, { BRAND, absoluteUrl } from '../components/Seo'

export default function Contact() {
  const { site } = useSite()

  const info = [
    { icon: <PhoneIcon />, label: 'Phone', value: site?.phone, href: `tel:${site?.phone?.replace(/[^\d+]/g, '')}`, ltr: true },
    { icon: <WhatsAppIcon />, label: 'WhatsApp', value: site?.whatsApp, href: whatsAppUrl(site?.whatsApp, `Hello ${site?.companyName || BRAND}! I’d like to request a quote. Could you please share more details?`), ltr: true, external: true },
    { icon: <EmailIcon />, label: 'Email', value: site?.email, href: `mailto:${site?.email}` },
    { icon: <PlaceIcon />, label: 'Address', value: site?.address },
    { icon: <AccessTimeIcon />, label: 'Working Hours', value: site?.workingHours },
    { icon: <FacebookIcon />, label: 'Facebook', value: 'Our page', href: site?.facebookUrl || siteContent.facebookUrl, external: true },
  ].filter((i) => i.value)

  const localBusinessSchema = site
    ? {
        '@context': 'https://schema.org',
        '@type': 'LocalBusiness',
        name: site.companyName || BRAND,
        url: absoluteUrl('/'),
        image: absoluteUrl('/logo.jpg'),
        ...(site.phone && { telephone: site.phone }),
        ...(site.email && { email: site.email }),
        ...(site.address && { address: { '@type': 'PostalAddress', streetAddress: site.address } }),
      }
    : undefined

  return (
    <Container sx={{ py: 6 }}>
      <Seo
        title={`Contact & Request a Quote | ${BRAND}`}
        description="Contact Volcano Tandoori by phone, WhatsApp or email to request a quote for tandoor ovens and bakery ovens. Address and working hours."
        path="/contact"
        schema={localBusinessSchema}
      />
      <Typography variant="h4" component="h2" gutterBottom>Contact details</Typography>
      <Typography color="text.secondary" mb={4}>
        Call, message us on WhatsApp or send an email to request a quote for a tandoor oven or bakery oven.
      </Typography>
      <Grid container spacing={4}>
        <Grid item xs={12}>
          <Paper sx={{ p: 3 }}>
            <Stack spacing={2.5}>
              {info.map((i) => (
                <Stack key={i.label} direction="row" spacing={2} alignItems="center">
                  <Box sx={{ color: 'primary.main' }}>{i.icon}</Box>
                  <Box>
                    <Typography variant="body2" color="text.secondary">{i.label}</Typography>
                    {i.href ? (
                      <Typography component="a" href={i.href} dir={i.ltr ? 'ltr' : undefined}
                        {...(i.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                        sx={{ color: 'inherit', fontWeight: 600, textDecoration: 'none' }}>{i.value}</Typography>
                    ) : (
                      <Typography fontWeight={600}>{i.value}</Typography>
                    )}
                  </Box>
                </Stack>
              ))}
            </Stack>
          </Paper>
          {site?.mapEmbedUrl && (
            <Box component="iframe" src={site.mapEmbedUrl} title={`Map showing the location of ${BRAND}`} loading="lazy"
              sx={{ mt: 3, width: '100%', height: 260, border: 0, borderRadius: 3 }} />
          )}
        </Grid>
      </Grid>
    </Container>
  )
}
