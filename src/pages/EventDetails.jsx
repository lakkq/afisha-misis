import { Link, useParams } from 'react-router-dom'
import { useFavorites } from '../context/FavoritesContext'

function EventDetails() {
  const { id } = useParams()
  const { events, toggleFavorite } = useFavorites()

  const event = events.find((item) => item.id === Number(id))

  if (!event) {
    return (
      <section className="details details_empty">
        <h1 className="details__title">Мероприятие не найдено</h1>
        <p className="details__text">
          Возможно, ссылка устарела или мероприятие было удалено.
        </p>
        <Link className="details__back" to="/">
          Вернуться к афише
        </Link>
      </section>
    )
  }

  return (
    <article className="details">
      <Link className="details__back" to="/">
        ← Ко всем мероприятиям
      </Link>

      <div className="details__top">
        <span className="event-card__category">{event.category}</span>
        <time className="details__date" dateTime={event.date}>
          {new Date(event.date).toLocaleDateString('ru-RU', {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
          })}
        </time>
      </div>

      <h1 className="details__title">{event.title}</h1>
      {event.isFavorite && <p className="details__favorite">★ В избранном</p>}
      <p className="details__text">{event.description}</p>

      <dl className="details__meta">
        <dt>Место проведения</dt>
        <dd>{event.location}</dd>
        <dt>Категория</dt>
        <dd>{event.category}</dd>
        <dt>ID мероприятия</dt>
        <dd>{event.id}</dd>
      </dl>

      <button
        className={`event-card__favorite ${event.isFavorite ? 'event-card__favorite_active' : ''}`}
        type="button"
        onClick={() => toggleFavorite(event.id)}
        aria-pressed={event.isFavorite}
      >
        {event.isFavorite ? 'Убрать из избранного' : 'В избранное'}
      </button>
    </article>
  )
}

export default EventDetails
