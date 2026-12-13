import { createTheme } from '@mui/material/styles'

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#7a4a1e',
      light: '#a97a45',
      dark: '#553213',
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#b07d2a',
      light: '#d9b26a',
      dark: '#7d5615',
      contrastText: '#ffffff',
    },
    background: {
      default: '#f7f4ee',
      paper: '#ffffff',
    },
    text: {
      primary: '#2a2721',
      secondary: '#6f6a5f',
    },
  },
  shape: {
    borderRadius: 12,
  },
  typography: {
    fontFamily: "'Inter', 'Segoe UI', system-ui, -apple-system, sans-serif",
    h1: { fontSize: '2rem', fontWeight: 700, lineHeight: 1.2 },
    h2: { fontSize: '1.15rem', fontWeight: 600 },
    h3: { fontSize: '1.05rem', fontWeight: 600 },
    button: { textTransform: 'none', fontWeight: 600 },
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          border: '1px solid #e4e0d8',
          boxShadow: '0 2px 6px rgba(35, 32, 26, 0.05)',
        },
      },
    },
    MuiButton: {
      defaultProps: {
        disableElevation: true,
      },
    },
    MuiTextField: {
      defaultProps: {
        size: 'small',
      },
    },
  },
})

export default theme
