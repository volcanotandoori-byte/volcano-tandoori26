import { useEffect, useState } from 'react'
import { Box, Card, CardActions, CardContent, Chip, IconButton, Stack, Tooltip, Typography } from '@mui/material'
import DoneIcon from '@mui/icons-material/Done'
import DeleteIcon from '@mui/icons-material/Delete'
import WhatsAppIcon from '@mui/icons-material/WhatsApp'
import PhoneIcon from '@mui/icons-material/Phone'
import api, { whatsAppUrl } from '../../api/client'

export default function MessagesAdmin() {
  const [messages, setMessages] = useState([])
  const load = () => api.get('/api/messages').then((r) => setMessages(r.data))
  useEffect(() => { load() }, [])

  const markRead = async (id) => { await api.put(`/api/messages/${id}/read`); load() }
  const remove = async (id) => {
    if (!window.confirm('Delete this message?')) return
    await api.delete(`/api/messages/${id}`)
    load()
  }
  return (
    <>
      <Typography variant="h5" mb={3}>Customer Messages</Typography>
      {messages.length === 0 && <Typography color="text.secondary">No messages</Typography>}
      <Stack spacing={2}>
        {messages.map((m) => (
          <Card key={m.id} sx={{ borderLeft: 5, borderColor: m.isRead ? 'divider' : 'primary.main' }}>
            <CardContent>
              <Stack direction="row" justifyContent="space-between" flexWrap="wrap" gap={1}>
                <Box>
                  <Typography fontWeight={700}>{m.name}</Typography>
                  <Typography variant="body2" color="text.secondary">
                    {m.phone}{m.email ? ` • ${m.email}` : ''}
                  </Typography>
                </Box>
                <Stack direction="row" spacing={1} alignItems="center">
                  {m.productName && <Chip size="small" label={m.productName} variant="outlined" color="primary" />}
                  {!m.isRead && <Chip size="small" label="New" color="primary" />}
                  <Typography variant="caption" color="text.secondary">{new Date(m.createdAt + 'Z').toLocaleString('en-GB')}</Typography>
                </Stack>
              </Stack>
              <Typography sx={{ mt: 1.5, whiteSpace: 'pre-line' }}>{m.message}</Typography>
            </CardContent>
            <CardActions>
              <Tooltip title="Call"><IconButton href={`tel:${m.phone}`}><PhoneIcon /></IconButton></Tooltip>
              <Tooltip title="WhatsApp"><IconButton color="success" href={whatsAppUrl(m.phone, `Hello ${m.name || ''}, thank you for contacting Volcano Tandoori! How can we help you?`.trim())} target="_blank" rel="noreferrer"><WhatsAppIcon /></IconButton></Tooltip>
              {!m.isRead && <Tooltip title="Mark as read"><IconButton onClick={() => markRead(m.id)}><DoneIcon /></IconButton></Tooltip>}
              <Tooltip title="Delete"><IconButton color="error" onClick={() => remove(m.id)}><DeleteIcon /></IconButton></Tooltip>
            </CardActions>
          </Card>
        ))}
      </Stack>
    </>
  )
}
