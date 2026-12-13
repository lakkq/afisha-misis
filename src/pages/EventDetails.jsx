import { Link, useParams } from 'react-router-dom'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Chip from '@mui/material/Chip'
import Paper from '@mui/material/Paper'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { useFavorites } from '../context/FavoritesContext'
import { useFavoriteToggle } from '../hooks/useFavoriteToggle'
import FavoriteConfirmDialog from '../components/FavoriteConfirmDialog'

function EventDetails() {
  const { id } = useParams()
  const { events } = useFavorites()
  const { requestToggle, pendingEvent, confirmRemove, cancelRemove } = useFavoriteToggle()

  const event = events.find((item) => item.id === Number(id))

  if (!event) {
    return (
      <Paper sx={{ p: 4, textAlign: 'center' }}>
        <Typography variant="h1" component="h1" sx={{ fontSize: '1.5rem', mb: 1 }}>
          Мероприятие не найдено
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 3 }}>
          Возможно, ссылка устарела или мероприятие было удалено.
        </Typography>
        <Button component={Link} to="/" variant="contained">
          Вернуться к афише
        </Button>
      </Paper>
    )
  }

  return (
    <Paper sx={{ maxWidth: 720, mx: 'auto', p: 4 }}>
      <Button component={Link} to="/" size="small" sx={{ mb: 2 }}>
        ← Ко всем мероприятиям
      </Button>

      <Stack
        direction="row"
        spacing={1}
        sx={{ alignItems: 'center', justifyContent: 'space-between', mb: 1.5 }}
      >
        <Chip
          label={event.category}
          size="small"
          sx={{ backgroundColor: '#fbeee0', color: '#7a4a1e', fontWeight: 600 }}
        />
        <Typography variant="body2" color="text.secondary">
          {new Date(event.date).toLocaleDateString('ru-RU', {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
          })}
        </Typography>
      </Stack>

      <Typography variant="h1" component="h1" sx={{ fontSize: '1.6rem', mb: 1 }}>
        {event.title}
      </Typography>

      {event.isFavorite && (
        <Typography sx={{ color: 'secondary.dark', mb: 1.5 }}>★ В избранном</Typography>
      )}

      <Typography color="text.secondary" sx={{ mb: 3, lineHeight: 1.65 }}>
        {event.description}
      </Typography>

      <Box
        component="dl"
        sx={{
          display: 'grid',
          gridTemplateColumns: '160px 1fr',
          gap: 1,
          m: 0,
          mb: 3,
          py: 2,
          borderTop: '1px solid #f0ece4',
          borderBottom: '1px solid #f0ece4',
        }}
      >
        <Typography component="dt" variant="body2" color="text.secondary">
          Место проведения
        </Typography>
        <Typography component="dd" variant="body2" sx={{ m: 0 }}>
          {event.location}
        </Typography>
        <Typography component="dt" variant="body2" color="text.secondary">
          Категория
        </Typography>
        <Typography component="dd" variant="body2" sx={{ m: 0 }}>
          {event.category}
        </Typography>
        <Typography component="dt" variant="body2" color="text.secondary">
          ID мероприятия
        </Typography>
        <Typography component="dd" variant="body2" sx={{ m: 0 }}>
          {event.id}
        </Typography>
      </Box>

      <Button
        variant={event.isFavorite ? 'contained' : 'outlined'}
        onClick={() => requestToggle(event.id)}
        aria-pressed={event.isFavorite}
      >
        {event.isFavorite ? 'Убрать из избранного' : 'В избранное'}
      </Button>

      <FavoriteConfirmDialog
        event={pendingEvent}
        onConfirm={confirmRemove}
        onCancel={cancelRemove}
      />
    </Paper>
  )
}

export default EventDetails
