import { Link, Route, Routes } from 'react-router-dom'
import { FavoritesProvider } from './context/FavoritesContext'
import Home from './pages/Home'
import EventDetails from './pages/EventDetails'
import Favorites from './pages/Favorites'

function App() {
  return (
    <FavoritesProvider>
      <div className="page">
        <a className="skip-link" href="#main">
          Перейти к содержимому
        </a>
        <header className="site-header">
          <Link className="site-header__logo" to="/">
            Afisha
          </Link>
          <nav className="site-nav">
            <Link className="site-nav__link" to="/">
              Главная
            </Link>
            <Link className="site-nav__link" to="/favorites">
              Избранное
            </Link>
          </nav>
        </header>

        <main id="main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/events/:id" element={<EventDetails />} />
            <Route path="/favorites" element={<Favorites />} />
          </Routes>
        </main>
      </div>
    </FavoritesProvider>
  )
}

export default App
