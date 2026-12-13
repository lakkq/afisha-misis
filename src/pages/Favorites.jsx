import Typography from '@mui/material/Typography'
import { useFavorites } from '../context/FavoritesContext'
import { useFavoriteToggle } from '../hooks/useFavoriteToggle'
import EventList from '../components/EventList'
import FavoriteConfirmDialog from '../components/FavoriteConfirmDialog'

function Favorites() {
  const { favorites } = useFavorites()
  const { requestToggle, pendingEvent, confirmRemove, cancelRemove } = useFavoriteToggle()

  return (
    <>
      <header>
        <Typography variant="h1" component="h1" sx={{ mb: 0.5 }}>
          Избранные мероприятия
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 3 }}>
          Сохранено: {favorites.length}
        </Typography>
      </header>

      <EventList
        events={favorites}
        onToggleFavorite={requestToggle}
        emptyMessage="Избранных пока нет"
      />

      <FavoriteConfirmDialog
        event={pendingEvent}
        onConfirm={confirmRemove}
        onCancel={cancelRemove}
      />
    </>
  )
}

export default Favorites
