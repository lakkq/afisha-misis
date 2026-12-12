import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import eventsData from '../data/events'

export const FavoritesContext = createContext(null)

export function FavoritesProvider({ children }) {
  const [events, setEvents] = useState(eventsData)

  const toggleFavorite = useCallback((id) => {
    setEvents((prevEvents) =>
      prevEvents.map((event) =>
        event.id === id ? { ...event, isFavorite: !event.isFavorite } : event,
      ),
    )
  }, [])

  const addEvent = useCallback((eventData) => {
    setEvents((prevEvents) => {
      const nextId = Math.max(...prevEvents.map((event) => event.id), 0) + 1
      return [...prevEvents, { ...eventData, id: nextId, isFavorite: false }]
    })
  }, [])

  const favorites = useMemo(
    () => events.filter((event) => event.isFavorite),
    [events],
  )

  const value = useMemo(
    () => ({ events, favorites, toggleFavorite, addEvent }),
    [events, favorites, toggleFavorite, addEvent],
  )

  return (
    <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>
  )
}

export function useFavorites() {
  const context = useContext(FavoritesContext)

  if (!context) {
    throw new Error('useFavorites должен использоваться внутри FavoritesProvider')
  }

  return context
}
