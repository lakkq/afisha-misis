import { useFavorites } from '../context/FavoritesContext'
import EventList from '../components/EventList'

function Favorites() {
  const { favorites, toggleFavorite } = useFavorites()

  return (
    <>
      <header className="page__header">
        <h1 className="page__title">Избранные мероприятия</h1>
        <p className="page__count">Сохранено: {favorites.length}</p>
      </header>

      <EventList
        events={favorites}
        onToggleFavorite={toggleFavorite}
        emptyMessage="Избранных пока нет"
      />
    </>
  )
}

export default Favorites
