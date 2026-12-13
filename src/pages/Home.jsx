import { useMemo, useState } from 'react'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { useFavorites } from '../context/FavoritesContext'
import { useToast } from '../context/ToastContext'
import { useFavoriteToggle } from '../hooks/useFavoriteToggle'
import EventList from '../components/EventList'
import EventForm from '../components/EventForm'
import Organizers from '../components/Organizers'
import FavoriteConfirmDialog from '../components/FavoriteConfirmDialog'

function Home() {
  const { events, addEvent } = useFavorites()
  const { showToast } = useToast()
  const { requestToggle, pendingEvent, confirmRemove, cancelRemove } = useFavoriteToggle()
  const [filter, setFilter] = useState('all')

  const categories = useMemo(
    () => [...new Set(events.map((event) => event.category))],
    [events],
  )

  const filteredEvents = useMemo(() => {
    return events.filter((event) => {
      if (filter === 'all') return true
      if (filter === 'favorites') return event.isFavorite
      return event.category === filter
    })
  }, [events, filter])

  const handleAddEvent = (eventData) => {
    addEvent(eventData)
    setFilter('all')
    showToast('Мероприятие добавлено')
  }

  const filters = [
    { value: 'all', label: 'Все' },
    { value: 'favorites', label: 'Избранное' },
    ...categories.map((category) => ({ value: category, label: category })),
  ]

  return (
    <>
      <header>
        <Typography variant="h1" component="h1" sx={{ mb: 0.5 }}>
          Afisha — ближайшие мероприятия
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 3 }}>
          Показано: {filteredEvents.length} из {events.length}
        </Typography>
      </header>

      <Box
        component="section"
        aria-label="Добавление мероприятия и организаторы"
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: 'minmax(0, 1.2fr) minmax(0, 1fr)' },
          gap: 2.5,
          alignItems: 'start',
          mb: 3,
        }}
      >
        <EventForm categories={categories} onAddEvent={handleAddEvent} />
        <Organizers />
      </Box>

      <Stack
        component="section"
        aria-label="Фильтры мероприятий"
        direction="row"
        useFlexGap
        sx={{ flexWrap: 'wrap', gap: 1, mb: 3 }}
      >
        {filters.map((item) => (
          <Button
            key={item.value}
            size="small"
            variant={filter === item.value ? 'contained' : 'outlined'}
            color={filter === item.value ? 'primary' : 'inherit'}
            onClick={() => setFilter(item.value)}
            aria-pressed={filter === item.value}
            sx={{ borderRadius: 999 }}
          >
            {item.label}
          </Button>
        ))}
      </Stack>

      <EventList
        events={filteredEvents}
        onToggleFavorite={requestToggle}
        emptyMessage="Нет мероприятий по этому фильтру"
      />

      <FavoriteConfirmDialog
        event={pendingEvent}
        onConfirm={confirmRemove}
        onCancel={cancelRemove}
      />
    </>
  )
}

export default Home
