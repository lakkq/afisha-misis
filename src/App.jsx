import { Link, Route, Routes } from 'react-router-dom'
import AppBar from '@mui/material/AppBar'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Container from '@mui/material/Container'
import Toolbar from '@mui/material/Toolbar'
import Typography from '@mui/material/Typography'
import { FavoritesProvider } from './context/FavoritesContext'
import { ToastProvider } from './context/ToastContext'
import Home from './pages/Home'
import EventDetails from './pages/EventDetails'
import Favorites from './pages/Favorites'

function App() {
  return (
    <ToastProvider>
      <FavoritesProvider>
        <a className="skip-link" href="#main">
          Перейти к содержимому
        </a>

        <AppBar position="static" color="inherit" elevation={0} sx={{ borderBottom: '1px solid #e4e0d8' }}>
          <Container maxWidth="lg">
            <Toolbar disableGutters sx={{ gap: 1 }}>
              <Typography
                component={Link}
                to="/"
                variant="h6"
                sx={{ flexGrow: 1, fontWeight: 700, color: 'primary.main', textDecoration: 'none' }}
              >
                Afisha
              </Typography>

              <Box component="nav" aria-label="Основная навигация" sx={{ display: 'flex', gap: 0.5 }}>
                <Button component={Link} to="/" color="inherit">
                  Главная
                </Button>
                <Button component={Link} to="/favorites" color="inherit">
                  Избранное
                </Button>
              </Box>
            </Toolbar>
          </Container>
        </AppBar>

        <Container maxWidth="lg" component="main" id="main" sx={{ py: { xs: 3, md: 4 } }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/events/:id" element={<EventDetails />} />
            <Route path="/favorites" element={<Favorites />} />
          </Routes>
        </Container>
      </FavoritesProvider>
    </ToastProvider>
  )
}

export default App
