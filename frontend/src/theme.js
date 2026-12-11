import { createTheme } from '@mui/material/styles'

const theme = createTheme({
  palette: {
    primary: { main: '#b5541c', dark: '#8a3d12', light: '#e08a4f' },
    secondary: { main: '#3e2723' },
    background: { default: '#fbf7f2' },
  },
  typography: {
    fontFamily: 'Poppins, sans-serif',
    h1: { fontWeight: 800 },
    h2: { fontWeight: 800 },
    h3: { fontWeight: 700 },
    h4: { fontWeight: 700 },
    button: { fontWeight: 700 },
  },
  shape: { borderRadius: 12 },
  components: {
    MuiButton: { defaultProps: { disableElevation: true } },
  },
})

export default theme
