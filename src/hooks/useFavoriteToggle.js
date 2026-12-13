import { useCallback, useRef, useState } from 'react'
import { useFavorites } from '../context/FavoritesContext'
import { useToast } from '../context/ToastContext'

// Действия с избранным: добавление сразу + toast, удаление — через подтверждение.
export function useFavoriteToggle() {
  const { events, toggleFavorite } = useFavorites()
  const { showToast } = useToast()
  const [pendingEvent, setPendingEvent] = useState(null)

  const eventsRef = useRef(events)
  eventsRef.current = events

  const requestToggle = useCallback(
    (id) => {
      const event = eventsRef.current.find((item) => item.id === id)
      if (!event) return

      if (event.isFavorite) {
        setPendingEvent(event)
        return
      }

      toggleFavorite(id)
      showToast(`«${event.title}» добавлено в избранное`)
    },
    [toggleFavorite, showToast],
  )

  const confirmRemove = () => {
    if (!pendingEvent) return
    toggleFavorite(pendingEvent.id)
    showToast(`«${pendingEvent.title}» убрано из избранного`)
    setPendingEvent(null)
  }

  const cancelRemove = () => setPendingEvent(null)

  return { requestToggle, pendingEvent, confirmRemove, cancelRemove }
}
