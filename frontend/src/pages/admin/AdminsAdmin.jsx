import { useEffect, useState } from 'react'
import {
  Alert, Button, Grid, IconButton, Paper, Snackbar, Stack, Table, TableBody, TableCell, TableHead,
  TableRow, TextField, Typography,
} from '@mui/material'
import DeleteIcon from '@mui/icons-material/Delete'
import api, { errorMessage } from '../../api/client'
import { useAuth } from '../../context/AuthContext'

export default function AdminsAdmin() {
  const { admin } = useAuth()
  const [admins, setAdmins] = useState([])
  const [form, setForm] = useState({ username: '', fullName: '', password: '' })
  const [pwd, setPwd] = useState({ currentPassword: '', newPassword: '' })
  const [error, setError] = useState('')
  const [pwdError, setPwdError] = useState('')
  const [toast, setToast] = useState('')

  const load = () => api.get('/api/admins').then((r) => setAdmins(r.data))
  useEffect(() => { load() }, [])

  const add = async (e) => {
    e.preventDefault()
    setError('')
    try {
      await api.post('/api/admins', form)
      setForm({ username: '', fullName: '', password: '' })
      setToast('Admin added')
      load()
    } catch (err) {
      setError(errorMessage(err, 'Password must be at least 6 characters'))
    }
  }

  const remove = async (a) => {
    if (!window.confirm(`Delete ${a.username}?`)) return
    try {
      await api.delete(`/api/admins/${a.id}`)
      load()
    } catch (err) {
      setToast(errorMessage(err))
    }
  }

  const changePwd = async (e) => {
    e.preventDefault()
    setPwdError('')
    try {
      await api.put('/api/admins/me/password', pwd)
      setPwd({ currentPassword: '', newPassword: '' })
      setToast('Password changed')
    } catch (err) {
      setPwdError(errorMessage(err, 'New password must be at least 6 characters'))
    }
  }

  return (
    <>
      <Typography variant="h5" mb={3}>Admins</Typography>
      <Alert severity="warning" sx={{ mb: 3 }}>
        Admin accounts and passwords are stored in this browser only. This local-only setup is not secure and does not sync across devices.
      </Alert>
      <Grid container spacing={3}>
        <Grid item xs={12} md={7}>
          <Paper>
            <Table>
              <TableHead>
                <TableRow><TableCell>Username</TableCell><TableCell>Name</TableCell><TableCell /></TableRow>
              </TableHead>
              <TableBody>
                {admins.map((a) => (
                  <TableRow key={a.id}>
                    <TableCell>{a.username}</TableCell>
                    <TableCell>{a.fullName}</TableCell>
                    <TableCell align="right">
                      {a.username !== admin?.username && <IconButton color="error" onClick={() => remove(a)}><DeleteIcon /></IconButton>}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Paper>
        </Grid>
        <Grid item xs={12} md={5}>
          <Stack spacing={3}>
            <Paper component="form" onSubmit={add} sx={{ p: 3 }}>
              <Typography variant="h6" mb={2}>Add Admin</Typography>
              <Stack spacing={2}>
                {error && <Alert severity="error">{error}</Alert>}
                <TextField label="Username" required value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} />
                <TextField label="Full Name" value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} />
                <TextField label="Password" type="password" required value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
                <Button type="submit" variant="contained">Add</Button>
              </Stack>
            </Paper>
            <Paper component="form" onSubmit={changePwd} sx={{ p: 3 }}>
              <Typography variant="h6" mb={2}>Change Password</Typography>
              <Stack spacing={2}>
                {pwdError && <Alert severity="error">{pwdError}</Alert>}
                <TextField label="Current Password" type="password" required value={pwd.currentPassword} onChange={(e) => setPwd({ ...pwd, currentPassword: e.target.value })} />
                <TextField label="New Password" type="password" required value={pwd.newPassword} onChange={(e) => setPwd({ ...pwd, newPassword: e.target.value })} />
                <Button type="submit" variant="outlined">Change</Button>
              </Stack>
            </Paper>
          </Stack>
        </Grid>
      </Grid>
      <Snackbar open={!!toast} autoHideDuration={2500} onClose={() => setToast('')} message={toast} />
    </>
  )
}
