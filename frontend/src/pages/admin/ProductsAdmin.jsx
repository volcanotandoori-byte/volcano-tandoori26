import { useEffect, useState } from 'react'
import {
  Alert, Avatar, Box, Button, Chip, Dialog, DialogActions, DialogContent, DialogTitle, FormControlLabel,
  Grid, IconButton, Paper, Snackbar, Stack, Switch, Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, TextField, Typography,
} from '@mui/material'
import AddIcon from '@mui/icons-material/Add'
import EditIcon from '@mui/icons-material/Edit'
import DeleteIcon from '@mui/icons-material/Delete'
import UploadIcon from '@mui/icons-material/Upload'
import LocalFireDepartmentIcon from '@mui/icons-material/LocalFireDepartment'
import api, { errorMessage, imageUrl } from '../../api/client'

const empty = { name: '', description: '', capacity: '', fuelType: '', dimensions: '', imageUrl: '', imageUrl2: '', imageUrl3: '', isFeatured: false, isVisible: true, showOnHome: true, sortOrder: 0 }

export default function ProductsAdmin() {
  const [products, setProducts] = useState([])
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(empty)
  const [error, setError] = useState('')
  const [toast, setToast] = useState('')
  const [uploading, setUploading] = useState(false)

  const load = () => api.get('/api/products/all').then((r) => setProducts(r.data))
  useEffect(() => { load() }, [])

  const open = (p) => {
    setEditing(p ?? 'new')
    setForm(p ? { ...empty, ...Object.fromEntries(Object.entries(p).map(([k, v]) => [k, v ?? ''])) } : empty)
    setError('')
  }

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value })

  const upload = (field) => async (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    setUploading(true)
    try {
      const fd = new FormData()
      fd.append('file', file)
      const { data } = await api.post('/api/uploads', fd)
      setForm((f) => ({ ...f, [field]: data.url }))
    } catch (err) {
      setError(errorMessage(err, 'Image upload failed'))
    } finally {
      setUploading(false)
      e.target.value = ''
    }
  }

  const save = async () => {
    const body = { ...form, sortOrder: Number(form.sortOrder) || 0 }
    ;['capacity', 'fuelType', 'dimensions', 'imageUrl', 'imageUrl2', 'imageUrl3'].forEach((k) => { if (!body[k]) body[k] = null })
    try {
      if (editing === 'new') await api.post('/api/products', body)
      else await api.put(`/api/products/${editing.id}`, body)
      setEditing(null)
      setToast('Saved')
      load()
    } catch (err) {
      setError(errorMessage(err, 'Could not save product in this browser. Check the image size and try again.'))
    }
  }

  const remove = async (p) => {
    if (!window.confirm(`Delete "${p.name}"?`)) return
    await api.delete(`/api/products/${p.id}`)
    setToast('Deleted')
    load()
  }

  return (
    <>
      <Stack direction="row" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h5">Products</Typography>
        <Button variant="contained" startIcon={<AddIcon />} onClick={() => open(null)}>Add Product</Button>
      </Stack>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Image</TableCell>
              <TableCell>Name</TableCell>
              <TableCell>Capacity</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Order</TableCell>
              <TableCell align="right">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {products.map((p) => (
              <TableRow key={p.id} hover>
                <TableCell>
                  <Avatar variant="rounded" src={imageUrl(p.imageUrl) || undefined} sx={{ bgcolor: 'primary.light' }}>
                    <LocalFireDepartmentIcon />
                  </Avatar>
                </TableCell>
                <TableCell sx={{ fontWeight: 600 }}>{p.name}</TableCell>
                <TableCell>{p.capacity}</TableCell>
                <TableCell>
                  <Stack direction="row" spacing={0.5}>
                    <Chip size="small" label={p.isVisible ? 'Visible' : 'Hidden'} color={p.isVisible ? 'success' : 'default'} />
                    {p.showOnHome === false && <Chip size="small" label="Hidden from home" />}
                    {p.isFeatured && <Chip size="small" label="Featured" color="primary" />}
                  </Stack>
                </TableCell>
                <TableCell>{p.sortOrder}</TableCell>
                <TableCell align="right">
                  <IconButton onClick={() => open(p)}><EditIcon /></IconButton>
                  <IconButton color="error" onClick={() => remove(p)}><DeleteIcon /></IconButton>
                </TableCell>
              </TableRow>
            ))}
            {products.length === 0 && (
              <TableRow><TableCell colSpan={6} align="center">No products</TableCell></TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <Dialog open={!!editing} onClose={() => setEditing(null)} fullWidth maxWidth="md">
        <DialogTitle>{editing === 'new' ? 'Add Product' : 'Edit Product'}</DialogTitle>
        <DialogContent>
          {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
          <Grid container spacing={2} sx={{ mt: 0 }}>
            <Grid item xs={12} md={8}>
              <Stack spacing={2}>
                <TextField label="Product Name" value={form.name} onChange={set('name')} required />
                <TextField label="Description" value={form.description} onChange={set('description')} required multiline minRows={4} />
                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                  <TextField label="Production Capacity" value={form.capacity} onChange={set('capacity')} fullWidth />
                  <TextField label="Fuel Type" value={form.fuelType} onChange={set('fuelType')} fullWidth />
                </Stack>
                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                  <TextField label="Dimensions" value={form.dimensions} onChange={set('dimensions')} fullWidth />
                  <TextField label="Sort Order" type="number" value={form.sortOrder} onChange={set('sortOrder')} fullWidth />
                </Stack>
                <Stack direction="row" spacing={2}>
                  <FormControlLabel control={<Switch checked={form.isVisible} onChange={set('isVisible')} />} label="Visible on site" />
                  <FormControlLabel control={<Switch checked={form.showOnHome} onChange={set('showOnHome')} />} label="Show on homepage" />
                  <FormControlLabel control={<Switch checked={form.isFeatured} onChange={set('isFeatured')} />} label="Featured product" />
                </Stack>
              </Stack>
            </Grid>
            <Grid item xs={12} md={4}>
              <Stack spacing={2}>
                <Box sx={{ border: '2px dashed', borderColor: 'divider', borderRadius: 2, p: 2, textAlign: 'center' }}>
                  <Typography variant="subtitle2" gutterBottom>Image 1</Typography>
                  {form.imageUrl ? (
                    <Box component="img" src={imageUrl(form.imageUrl)} sx={{ width: '100%', borderRadius: 1, mb: 1 }} />
                  ) : (
                    <LocalFireDepartmentIcon sx={{ fontSize: 64, color: 'primary.light' }} />
                  )}
                  <Button component="label" variant="outlined" startIcon={<UploadIcon />} disabled={uploading} fullWidth>
                    {uploading ? 'Uploading...' : 'Upload Image 1'}
                    <input hidden type="file" accept="image/*" onChange={upload('imageUrl')} />
                  </Button>
                  {form.imageUrl && <Button color="error" size="small" onClick={() => setForm({ ...form, imageUrl: '' })} sx={{ mt: 1 }}>Remove Image 1</Button>}
                </Box>
                <Box sx={{ border: '2px dashed', borderColor: 'divider', borderRadius: 2, p: 2, textAlign: 'center' }}>
                  <Typography variant="subtitle2" gutterBottom>Image 2</Typography>
                  {form.imageUrl2 ? (
                    <Box component="img" src={imageUrl(form.imageUrl2)} sx={{ width: '100%', borderRadius: 1, mb: 1 }} />
                  ) : (
                    <LocalFireDepartmentIcon sx={{ fontSize: 64, color: 'primary.light' }} />
                  )}
                  <Button component="label" variant="outlined" startIcon={<UploadIcon />} disabled={uploading} fullWidth>
                    {uploading ? 'Uploading...' : 'Upload Image 2'}
                    <input hidden type="file" accept="image/*" onChange={upload('imageUrl2')} />
                  </Button>
                  {form.imageUrl2 && <Button color="error" size="small" onClick={() => setForm({ ...form, imageUrl2: '' })} sx={{ mt: 1 }}>Remove Image 2</Button>}
                </Box>
                <Box sx={{ border: '2px dashed', borderColor: 'divider', borderRadius: 2, p: 2, textAlign: 'center' }}>
                  <Typography variant="subtitle2" gutterBottom>Image 3</Typography>
                  {form.imageUrl3 ? (
                    <Box component="img" src={imageUrl(form.imageUrl3)} sx={{ width: '100%', borderRadius: 1, mb: 1 }} />
                  ) : (
                    <LocalFireDepartmentIcon sx={{ fontSize: 64, color: 'primary.light' }} />
                  )}
                  <Button component="label" variant="outlined" startIcon={<UploadIcon />} disabled={uploading} fullWidth>
                    {uploading ? 'Uploading...' : 'Upload Image 3'}
                    <input hidden type="file" accept="image/*" onChange={upload('imageUrl3')} />
                  </Button>
                  {form.imageUrl3 && <Button color="error" size="small" onClick={() => setForm({ ...form, imageUrl3: '' })} sx={{ mt: 1 }}>Remove Image 3</Button>}
                </Box>
              </Stack>
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setEditing(null)}>Cancel</Button>
          <Button variant="contained" onClick={save}>Save</Button>
        </DialogActions>
      </Dialog>

      <Snackbar open={!!toast} autoHideDuration={2500} onClose={() => setToast('')} message={toast} />
    </>
  )
}
