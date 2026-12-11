import { useEffect, useState } from 'react'
import { Alert, Button, CircularProgress, Grid, Paper, Snackbar, Stack, TextField, Typography } from '@mui/material'
import api, { errorMessage } from '../../api/client'
import { useSite } from '../../context/SiteContext'

const sections = [
  {
    title: 'General',
    fields: [['companyName', 'Company Name'], ['slogan', 'Slogan / Tagline']],
  },
  {
    title: 'About Us Page',
    fields: [['aboutTitle', 'Title'], ['aboutText', 'Text', 6], ['vision', 'Our Vision', 2], ['mission', 'Our Mission', 2]],
  },
  {
    title: 'Contact Us Page',
    fields: [
      ['phone', 'Phone'], ['whatsApp', 'WhatsApp number (international format, e.g. 2010...)'], ['email', 'Email'],
      ['address', 'Address'], ['workingHours', 'Working Hours'], ['facebookUrl', 'Facebook URL'], ['mapEmbedUrl', 'Google Maps embed URL'],
    ],
  },
]

export default function ContentAdmin() {
  const { reload } = useSite()
  const [form, setForm] = useState(null)
  const [error, setError] = useState('')
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    api.get('/api/site-content').then((r) => setForm(r.data)).catch(() => setForm({}))
  }, [])

  if (!form) return <CircularProgress />

  const save = async (e) => {
    e.preventDefault()
    setError('')
    try {
      const body = Object.fromEntries(Object.entries(form).map(([k, v]) => [k, v ?? '']))
      const { data } = await api.put('/api/site-content', body)
      setForm(data)
      setSaved(true)
      reload()
    } catch (err) {
      setError(errorMessage(err, 'Please fill in all fields'))
    }
  }

  return (
    <form onSubmit={save}>
      <Stack direction="row" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h5">Site Content</Typography>
        <Button type="submit" variant="contained">Save Changes</Button>
      </Stack>
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      <Alert severity="info" sx={{ mb: 2 }}>Changes are saved only in this browser and are not shared with other devices.</Alert>
      <Stack spacing={3}>
        {sections.map((s) => (
          <Paper key={s.title} sx={{ p: 3 }}>
            <Typography variant="h6" mb={2} color="primary">{s.title}</Typography>
            <Grid container spacing={2}>
              {s.fields.map(([k, label, rows]) => (
                <Grid item xs={12} md={rows ? 12 : 6} key={k}>
                  <TextField fullWidth label={label} value={form[k] ?? ''} multiline={!!rows} minRows={rows}
                    onChange={(e) => setForm({ ...form, [k]: e.target.value })} />
                </Grid>
              ))}
            </Grid>
          </Paper>
        ))}
      </Stack>
      <Snackbar open={saved} autoHideDuration={2500} onClose={() => setSaved(false)} message="Content saved" />
    </form>
  )
}
