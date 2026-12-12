import EventCard from './EventCard'

function EventList({ events, onToggleFavorite, emptyMessage = 'Нет мероприятий' }) {
  if (events.length === 0) {
    return <p className="event-list__empty">{emptyMessage}</p>
  }

  return (
    <ul className="event-list">
      {events.map((event) => (
        <li key={event.id} className="event-list__item">
          <EventCard {...event} onToggleFavorite={onToggleFavorite} />
        </li>
      ))}
    </ul>
  )
}

export default EventList
