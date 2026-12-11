import { useEffect, useState } from 'react'
import { Link as RouterLink } from 'react-router-dom'
import { Card, CardActionArea, CardContent, Grid, Stack, Typography } from '@mui/material'
import InventoryIcon from '@mui/icons-material/Inventory'
import MailIcon from '@mui/icons-material/Mail'
import MarkEmailUnreadIcon from '@mui/icons-material/MarkEmailUnread'
import api from '../../api/client'

export default function Dashboard() {
  const [stats, setStats] = useState({ products: '-', messages: '-', unread: '-' })

  useEffect(() => {
    Promise.all([api.get('/api/products/all'), api.get('/api/messages')]).then(([p, m]) =>
      setStats({ products: p.data.length, messages: m.data.length, unread: m.data.filter((x) => !x.isRead).length }),
    )
  }, [])

  const cards = [
    { label: 'Products', value: stats.products, icon: <InventoryIcon />, to: '/admin/products', color: '#b5541c' },
    { label: 'All Messages', value: stats.messages, icon: <MailIcon />, to: '/admin/messages', color: '#3e2723' },
    { label: 'Unread Messages', value: stats.unread, icon: <MarkEmailUnreadIcon />, to: '/admin/messages', color: '#2e7d32' },
  ]

  return (
    <>
      <Typography variant="h5" mb={3}>Overview</Typography>
      <Grid container spacing={3}>
        {cards.map((c) => (
          <Grid item xs={12} sm={4} key={c.label}>
            <Card sx={{ borderLeft: 6, borderColor: c.color }}>
              <CardActionArea component={RouterLink} to={c.to}>
                <CardContent>
                  <Stack direction="row" justifyContent="space-between" alignItems="center">
                    <div>
                      <Typography color="text.secondary">{c.label}</Typography>
                      <Typography variant="h4">{c.value}</Typography>
                    </div>
                    <Stack sx={{ color: c.color, '& svg': { fontSize: 40 } }}>{c.icon}</Stack>
                  </Stack>
                </CardContent>
              </CardActionArea>
            </Card>
          </Grid>
        ))}
      </Grid>
    </>
  )
}
