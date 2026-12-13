import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import EventCard from './EventCard'

function EventList({ events, onToggleFavorite, emptyMessage = 'Нет мероприятий' }) {
  if (events.length === 0) {
    return (
      <Box
        sx={{
          py: 6,
          px: 2,
          textAlign: 'center',
          bgcolor: 'background.paper',
          border: '1px dashed #d8d2c6',
          borderRadius: 3,
        }}
      >
        <Typography color="text.secondary">{emptyMessage}</Typography>
      </Box>
    )
  }

  return (
    <Box
      component="ul"
      sx={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
        gap: 2.5,
        m: 0,
        p: 0,
        listStyle: 'none',
      }}
    >
      {events.map((event) => (
        <Box component="li" key={event.id} sx={{ display: 'flex' }}>
          <EventCard {...event} onToggleFavorite={onToggleFavorite} />
        </Box>
      ))}
    </Box>
  )
}

export default EventList
