import events from './data/events'
import EventList from './components/EventList'

function App() {
  return (
    <div className="page">
      <header className="page__header">
        <h1 className="page__title">Afisha — ближайшие мероприятия</h1>
        <p className="page__count">Всего мероприятий: {events.length}</p>
      </header>
      <main>
        <EventList events={events} />
      </main>
    </div>
  )
}

export default App
