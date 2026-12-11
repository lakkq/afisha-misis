import { useState } from 'react'
import { useFavorites } from '../context/FavoritesContext'
import EventList from '../components/EventList'
import EventForm from '../components/EventForm'
import Organizers from '../components/Organizers'

function Home() {
  const { events, toggleFavorite, addEvent } = useFavorites()
  const [filter, setFilter] = useState('all')

  const categories = [...new Set(events.map((event) => event.category))]

  const filteredEvents = events.filter((event) => {
    if (filter === 'all') return true
    if (filter === 'favorites') return event.isFavorite
    return event.category === filter
  })

  const handleAddEvent = (eventData) => {
    addEvent(eventData)
    setFilter('all')
  }

  return (
    <>
      <header className="page__header">
        <h1 className="page__title">Afisha — ближайшие мероприятия</h1>
        <p className="page__count">
          Показано: {filteredEvents.length} из {events.length}
        </p>
      </header>

      <div className="page__tools">
        <EventForm categories={categories} onAddEvent={handleAddEvent} />
        <Organizers />
      </div>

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

      <EventList
        events={filteredEvents}
        onToggleFavorite={toggleFavorite}
        emptyMessage="Нет мероприятий по этому фильтру"
      />
    </>
  )
}

export default Home
