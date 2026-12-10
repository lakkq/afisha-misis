import { useState } from 'react'
import './EventForm.css'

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
    <form className="event-form" onSubmit={handleSubmit} noValidate>
      <h2 className="section-title">Добавить мероприятие</h2>

      <div className="event-form__field">
        <label htmlFor="event-title">Название</label>
        <input
          id="event-title"
          type="text"
          value={form.title}
          onChange={handleChange('title')}
          placeholder="Например, вечер настольных игр"
        />
        {errors.title && <span className="event-form__error">{errors.title}</span>}
      </div>

      <div className="event-form__field">
        <label htmlFor="event-date">Дата</label>
        <input
          id="event-date"
          type="date"
          value={form.date}
          onChange={handleChange('date')}
        />
        {errors.date && <span className="event-form__error">{errors.date}</span>}
      </div>

      <div className="event-form__field">
        <label htmlFor="event-location">Место</label>
        <input
          id="event-location"
          type="text"
          value={form.location}
          onChange={handleChange('location')}
          placeholder="Город, площадка"
        />
        {errors.location && <span className="event-form__error">{errors.location}</span>}
      </div>

      <div className="event-form__field">
        <label htmlFor="event-category">Категория</label>
        <select
          id="event-category"
          value={form.category}
          onChange={handleChange('category')}
        >
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>

      <button className="event-form__submit" type="submit">
        Добавить мероприятие
      </button>
    </form>
  )
}

export default EventForm
