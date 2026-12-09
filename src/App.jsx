import { useState } from 'react'
import eventsData from './data/events'
import EventList from './components/EventList'

function App() {
  const [events, setEvents] = useState(eventsData)
  const [filter, setFilter] = useState('all')

  const categories = [...new Set(events.map((event) => event.category))]

  const toggleFavorite = (id) => {
    setEvents((prevEvents) =>
      prevEvents.map((event) =>
        event.id === id ? { ...event, isFavorite: !event.isFavorite } : event,
      ),
    )
  }

  const filteredEvents = events.filter((event) => {
    if (filter === 'all') return true
    if (filter === 'favorites') return event.isFavorite
    return event.category === filter
  })

  return (
    <div className="page">
      <header className="page__header">
        <h1 className="page__title">Afisha — ближайшие мероприятия</h1>
        <p className="page__count">
          Показано: {filteredEvents.length} из {events.length}
        </p>
      </header>

      <div className="filters">
        <button
          className={`filters__button ${filter === 'all' ? 'filters__button_active' : ''}`}
          onClick={() => setFilter('all')}
        >
          Все
        </button>
        <button
          className={`filters__button ${filter === 'favorites' ? 'filters__button_active' : ''}`}
          onClick={() => setFilter('favorites')}
        >
          Избранное
        </button>
        {categories.map((category) => (
          <button
            key={category}
            className={`filters__button ${filter === category ? 'filters__button_active' : ''}`}
            onClick={() => setFilter(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <main>
        <EventList
          events={filteredEvents}
          onToggleFavorite={toggleFavorite}
          emptyMessage="Нет мероприятий по этому фильтру"
        />
      </main>
    </div>
  )
}

export default App
