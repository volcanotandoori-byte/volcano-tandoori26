import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { Alert, Box, Button, Paper, Stack, TextField, Typography } from '@mui/material'
import { useAuth } from '../../context/AuthContext'
import { errorMessage } from '../../api/client'

export default function Login() {
  const { admin, login } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ username: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  if (admin) return <Navigate to="/admin" replace />

  const submit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      await login(form.username, form.password)
      navigate('/admin')
    } catch (err) {
      setError(errorMessage(err, 'Login failed'))
    } finally {
      setLoading(false)
    }
  }

  return (
    <Box sx={{ minHeight: '100vh', display: 'grid', placeItems: 'center', background: 'linear-gradient(135deg,#3e2723,#b5541c)', p: 2 }}>
      <Paper component="form" onSubmit={submit} sx={{ p: 4, width: '100%', maxWidth: 400 }}>
        <Stack spacing={2} alignItems="center">
          <Box component="img" src="/logo.jpg" alt="logo" sx={{ height: 110, width: 110 }} />
          <Typography variant="h5">Admin Login</Typography>
          {error && <Alert severity="error" sx={{ width: '100%' }}>{error}</Alert>}
          <TextField label="Username" fullWidth required value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} />
          <TextField label="Password" type="password" fullWidth required value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
          <Button type="submit" variant="contained" size="large" fullWidth disabled={loading}>Sign In</Button>
        </Stack>
      </Paper>
    </Box>
  )
}
