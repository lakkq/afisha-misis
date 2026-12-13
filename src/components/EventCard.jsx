import { memo } from 'react'
import { Link } from 'react-router-dom'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import CardActions from '@mui/material/CardActions'
import CardContent from '@mui/material/CardContent'
import Chip from '@mui/material/Chip'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'

function EventCard({
  id,
  title,
  date,
  location,
  category,
  description,
  isFavorite,
  onToggleFavorite,
}) {
  return (
    <Card sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <CardContent sx={{ flexGrow: 1 }}>
        <Stack
          direction="row"
          spacing={1}
          sx={{ alignItems: 'center', justifyContent: 'space-between', mb: 1 }}
        >
          <Chip
            label={category}
            size="small"
            sx={{ backgroundColor: '#fbeee0', color: '#7a4a1e', fontWeight: 600 }}
          />
          <Typography variant="caption" color="text.secondary">
            {new Date(date).toLocaleDateString('ru-RU', {
              day: 'numeric',
              month: 'long',
              year: 'numeric',
            })}
          </Typography>
        </Stack>

        <Typography variant="h3" component="h3" sx={{ mb: 0.5 }}>
          <Box
            component={Link}
            to={`/events/${id}`}
            sx={{ color: 'inherit', textDecoration: 'none', '&:hover': { color: 'primary.main' } }}
          >
            {title}
          </Box>
        </Typography>

        {isFavorite && (
          <Typography variant="body2" sx={{ color: 'secondary.dark', mb: 0.5 }}>
            ★ В избранном
          </Typography>
        )}

        <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
          {location}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {description}
        </Typography>
      </CardContent>

      <CardActions sx={{ px: 2, pb: 2 }}>
        <Button
          size="small"
          variant={isFavorite ? 'contained' : 'outlined'}
          color="primary"
          onClick={() => onToggleFavorite(id)}
          aria-pressed={isFavorite}
          aria-label={`${isFavorite ? 'Убрать из избранного' : 'В избранное'}: ${title}`}
        >
          {isFavorite ? 'Убрать из избранного' : 'В избранное'}
        </Button>
      </CardActions>
    </Card>
  )
}

export default memo(EventCard)
