import { useState } from 'react'
import Button from '@mui/material/Button'
import MenuItem from '@mui/material/MenuItem'
import Paper from '@mui/material/Paper'
import Stack from '@mui/material/Stack'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'

const emptyForm = { title: '', date: '', location: '', category: 'Концерт' }

function EventForm({ categories, onAddEvent }) {
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})

  const handleChange = (field) => (event) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }))
  }

  const validate = () => {
    const nextErrors = {}

    if (form.title.trim().length <= 3) {
      nextErrors.title = 'Название должно быть длиннее 3 символов'
    }
    if (!form.date) {
      nextErrors.date = 'Укажите дату мероприятия'
    }
    if (!form.location.trim()) {
      nextErrors.location = 'Укажите место проведения'
    }

    return nextErrors
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const nextErrors = validate()
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      return
    }

    onAddEvent({
      title: form.title.trim(),
      date: form.date,
      location: form.location.trim(),
      category: form.category,
      description: 'Описание пока не добавлено.',
    })
    setForm(emptyForm)
  }

  return (
    <Paper component="form" onSubmit={handleSubmit} noValidate sx={{ p: 2.5 }}>
      <Typography variant="h2" component="h2" sx={{ mb: 2 }}>
        Добавить мероприятие
      </Typography>

      <Stack spacing={2}>
        <TextField
          id="event-title"
          label="Название"
          value={form.title}
          onChange={handleChange('title')}
          placeholder="Например, вечер настольных игр"
          error={Boolean(errors.title)}
          helperText={errors.title}
          fullWidth
        />

        <TextField
          id="event-date"
          label="Дата"
          type="date"
          value={form.date}
          onChange={handleChange('date')}
          error={Boolean(errors.date)}
          helperText={errors.date}
          slotProps={{ inputLabel: { shrink: true } }}
          fullWidth
        />

        <TextField
          id="event-location"
          label="Место"
          value={form.location}
          onChange={handleChange('location')}
          placeholder="Город, площадка"
          error={Boolean(errors.location)}
          helperText={errors.location}
          fullWidth
        />

        <TextField
          id="event-category"
          label="Категория"
          value={form.category}
          onChange={handleChange('category')}
          select
          fullWidth
        >
          {categories.map((category) => (
            <MenuItem key={category} value={category}>
              {category}
            </MenuItem>
          ))}
        </TextField>

        <Button type="submit" variant="contained" size="large">
          Добавить мероприятие
        </Button>
      </Stack>
    </Paper>
  )
}

export default EventForm
