import { useEffect, useState } from 'react'
import ItemCard from '../components/ItemCard.jsx'

const apiUrl = import.meta.env.VITE_API_URL || '/api'

export default function Shop() {
  const [items, setItems] = useState([])
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    const controller = new AbortController()

    async function loadItems() {
      try {
        const response = await fetch(`${apiUrl}/items/`, { signal: controller.signal })
        if (!response.ok) {
          throw new Error('Could not load items.')
        }

        setItems(await response.json())
        setStatus('ready')
      } catch {
        if (!controller.signal.aborted) {
          setStatus('error')
        }
      }
    }

    loadItems()
    return () => controller.abort()
  }, [])

  return (
    <section>
      <h2>Shop</h2>
      {status === 'loading' && <p role="status">Loading items…</p>}
      {status === 'error' && <p role="alert">Could not load items.</p>}
      {status === 'ready' && items.length === 0 && <p>No items yet.</p>}
      {items.length > 0 && (
        <div className="card-grid">
          {items.map((item) => (
            <ItemCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </section>
  )
}
