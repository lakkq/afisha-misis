import { useEffect, useState } from 'react'
import './Organizers.css'

const ORGANIZERS_URL = 'https://jsonplaceholder.typicode.com/users'

function Organizers() {
  const [organizers, setOrganizers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const loadOrganizers = async () => {
    setLoading(true)
    setError(null)

    try {
      const response = await fetch(ORGANIZERS_URL)
      if (!response.ok) {
        throw new Error(`Ошибка запроса: ${response.status}`)
      }
      const data = await response.json()
      setOrganizers(data)
    } catch {
      setError('Не удалось загрузить список организаторов.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadOrganizers()
  }, [])

  return (
    <section className="organizers">
      <h2 className="section-title">Организаторы</h2>

      {loading && <p className="organizers__status">Загрузка...</p>}

      {!loading && error && (
        <div className="organizers__error">
          <p>{error}</p>
          <button type="button" onClick={loadOrganizers}>
            Повторить
          </button>
        </div>
      )}

      {!loading && !error && (
        <ul className="organizers__list">
          {organizers.map((organizer) => (
            <li key={organizer.id} className="organizers__item">
              <span className="organizers__name">{organizer.name}</span>
              <a className="organizers__email" href={`mailto:${organizer.email}`}>
                {organizer.email}
              </a>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default Organizers
