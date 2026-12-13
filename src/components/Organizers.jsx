import { useEffect, useState } from 'react'
import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Divider from '@mui/material/Divider'
import Paper from '@mui/material/Paper'
import Skeleton from '@mui/material/Skeleton'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'

const ORGANIZERS_URL = 'https://jsonplaceholder.typicode.com/users'

function Organizers() {
  const [organizers, setOrganizers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const loadOrganizers = async () => {
    setLoading(true)
    setError(null)

    try {
      const response = await fetch(ORGANIZERS_URL)
      if (!response.ok) {
        throw new Error(`Ошибка запроса: ${response.status}`)
      }
      const data = await response.json()
      setOrganizers(data)
    } catch {
      setError('Не удалось загрузить список организаторов.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadOrganizers()
  }, [])

  return (
    <Paper component="section" sx={{ p: 2.5 }}>
      <Typography variant="h2" component="h2" sx={{ mb: 2 }}>
        Организаторы
      </Typography>

      {loading && (
        <Stack spacing={1.5} aria-label="Загрузка списка организаторов">
          {[0, 1, 2, 3].map((item) => (
            <Box key={item} sx={{ p: 1.5, border: '1px solid #f0ece4', borderRadius: 2 }}>
              <Skeleton variant="text" width="55%" height={24} />
              <Skeleton variant="text" width="75%" height={18} />
            </Box>
          ))}
        </Stack>
      )}

      {!loading && error && (
        <Alert
          severity="error"
          action={
            <Button color="inherit" size="small" onClick={loadOrganizers}>
              Повторить
            </Button>
          }
        >
          {error}
        </Alert>
      )}

      {!loading && !error && (
        <Stack divider={<Divider flexItem />} spacing={1.25}>
          {organizers.map((organizer) => (
            <Box key={organizer.id}>
              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                {organizer.name}
              </Typography>
              <Typography
                variant="caption"
                component="a"
                href={`mailto:${organizer.email}`}
                sx={{ color: 'secondary.dark', textDecoration: 'none' }}
              >
                {organizer.email}
              </Typography>
            </Box>
          ))}
        </Stack>
      )}
    </Paper>
  )
}

export default Organizers
