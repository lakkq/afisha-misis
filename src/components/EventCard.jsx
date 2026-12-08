import './EventCard.css'

function EventCard({ title, date, location, category, description }) {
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
      <h3 className="event-card__title">{title}</h3>
      <p className="event-card__location">{location}</p>
      <p className="event-card__description">{description}</p>
    </article>
  )
}

export default EventCard
