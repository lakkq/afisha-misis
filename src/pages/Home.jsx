import { useMemo, useState } from 'react'
import { useFavorites } from '../context/FavoritesContext'
import EventList from '../components/EventList'
import EventForm from '../components/EventForm'
import Organizers from '../components/Organizers'

function Home() {
  const { events, toggleFavorite, addEvent } = useFavorites()
  const [filter, setFilter] = useState('all')

  const categories = useMemo(
    () => [...new Set(events.map((event) => event.category))],
    [events],
  )

  const filteredEvents = useMemo(() => {
    return events.filter((event) => {
      if (filter === 'all') return true
      if (filter === 'favorites') return event.isFavorite
      return event.category === filter
    })
  }, [events, filter])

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

      <section className="page__tools" aria-label="Добавление мероприятия и организаторы">
        <EventForm categories={categories} onAddEvent={handleAddEvent} />
        <Organizers />
      </section>

      <section className="filters" aria-label="Фильтры мероприятий">
        <button
          className={`filters__button ${filter === 'all' ? 'filters__button_active' : ''}`}
          onClick={() => setFilter('all')}
          aria-pressed={filter === 'all'}
        >
          Все
        </button>
        <button
          className={`filters__button ${filter === 'favorites' ? 'filters__button_active' : ''}`}
          onClick={() => setFilter('favorites')}
          aria-pressed={filter === 'favorites'}
        >
          Избранное
        </button>
        {categories.map((category) => (
          <button
            key={category}
            className={`filters__button ${filter === category ? 'filters__button_active' : ''}`}
            onClick={() => setFilter(category)}
            aria-pressed={filter === category}
          >
            {category}
          </button>
        ))}
      </section>

      <EventList
        events={filteredEvents}
        onToggleFavorite={toggleFavorite}
        emptyMessage="Нет мероприятий по этому фильтру"
      />
    </>
  )
}

export default Home
