import { useEffect, useState } from 'react'
import {
  Alert, Button, CircularProgress, IconButton, Paper, Snackbar, Stack, Table, TableBody,
  TableCell, TableContainer, TableHead, TableRow, TextField, Typography,
} from '@mui/material'
import AddIcon from '@mui/icons-material/Add'
import DeleteIcon from '@mui/icons-material/Delete'
import api, { errorMessage } from '../../api/client'

const emptyRow = { size: '', width: '', depth: '', height: '', weight: '' }
const columns = [
  ['size', 'Tandoori'],
  ['width', 'Width'],
  ['depth', 'Depth'],
  ['height', 'Height'],
  ['weight', 'Weight'],
]

export default function TandooriSizesAdmin() {
  const [rows, setRows] = useState(null)
  const [error, setError] = useState('')
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    api.get('/api/tandoori-sizes')
      .then(({ data }) => setRows(data))
      .catch((err) => setError(errorMessage(err, 'Could not load tandoori sizes')))
  }, [])

  const updateCell = (rowIndex, key, value) => {
    setRows((current) => current.map((row, index) => index === rowIndex ? { ...row, [key]: value } : row))
  }

  const save = async (event) => {
    event.preventDefault()
    setError('')
    try {
      const { data } = await api.put('/api/tandoori-sizes', rows)
      setRows(data)
      setSaved(true)
    } catch (err) {
      setError(errorMessage(err, 'Could not save tandoori sizes'))
    }
  }

  if (!rows) {
    return error ? <Alert severity="error">{error}</Alert> : <CircularProgress />
  }

  return (
    <form onSubmit={save}>
      <Stack direction="row" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h5">Tandoori Sizes</Typography>
        <Stack direction="row" spacing={1}>
          <Button type="button" variant="outlined" startIcon={<AddIcon />} onClick={() => setRows([...rows, { ...emptyRow }])}>
            Add Row
          </Button>
          <Button type="submit" variant="contained">Save Changes</Button>
        </Stack>
      </Stack>
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      <TableContainer component={Paper}>
        <Table sx={{ minWidth: 900 }}>
          <TableHead>
            <TableRow>
              {columns.map(([, label]) => <TableCell key={label}>{label}</TableCell>)}
              <TableCell align="right">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {rows.map((row, rowIndex) => (
              <TableRow key={rowIndex}>
                {columns.map(([key, label]) => (
                  <TableCell key={key}>
                    <TextField
                      size="small"
                      fullWidth
                      required
                      label={label}
                      value={row[key] ?? ''}
                      onChange={(event) => updateCell(rowIndex, key, event.target.value)}
                    />
                  </TableCell>
                ))}
                <TableCell align="right">
                  <IconButton
                    type="button"
                    color="error"
                    aria-label={`Delete ${row.size || 'size'} row`}
                    onClick={() => setRows(rows.filter((_, index) => index !== rowIndex))}
                  >
                    <DeleteIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
            {rows.length === 0 && (
              <TableRow><TableCell colSpan={6} align="center">No sizes. Add a row to get started.</TableCell></TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
      <Snackbar open={saved} autoHideDuration={2500} onClose={() => setSaved(false)} message="Sizes saved in this browser" />
    </form>
  )
}
