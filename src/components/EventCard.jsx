import { memo } from 'react'
import { Link } from 'react-router-dom'
import './EventCard.css'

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
    <article className="event-card">
      <div className="event-card__top">
        <span className="event-card__category">{category}</span>
        <time className="event-card__date" dateTime={date}>
          {new Date(date).toLocaleDateString('ru-RU', {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
          })}
        </time>
      </div>
      <h3 className="event-card__title">
        <Link className="event-card__title-link" to={`/events/${id}`}>
          {title}
        </Link>
        {isFavorite && <span className="event-card__star"> ★ В избранном</span>}
      </h3>
      <p className="event-card__location">{location}</p>
      <p className="event-card__description">{description}</p>
      <button
        className={`event-card__favorite ${isFavorite ? 'event-card__favorite_active' : ''}`}
        type="button"
        onClick={() => onToggleFavorite(id)}
        aria-pressed={isFavorite}
        aria-label={`${isFavorite ? 'Убрать из избранного' : 'В избранное'}: ${title}`}
      >
        {isFavorite ? 'Убрать из избранного' : 'В избранное'}
      </button>
    </article>
  )
}

export default memo(EventCard)
