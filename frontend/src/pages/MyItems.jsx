import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import ItemCard from '../components/ItemCard.jsx'
import EditPrice from '../components/EditPrice.jsx'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api'
const categories = [
  ['on_sale', 'On sale'],
  ['sold', 'Sold'],
  ['purchased', 'Purchased'],
]

export default function MyItems({ accessToken }) {
  const [inventory, setInventory] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!accessToken) return
    const controller = new AbortController()

    async function loadInventory() {
      try {
        const response = await fetch(`${API_URL}/users/me/items/`, {
          headers: { Authorization: `Bearer ${accessToken}` },
          signal: controller.signal,
        })
        if (response.status === 401) {
          setError('Sign out and log in again to see your items.')
          return
        }
        if (!response.ok) throw new Error('Could not load items.')
        setInventory(await response.json())
      } catch (error) {
        if (error.name !== 'AbortError') setError('Could not load your items.')
      }
    }

    loadInventory()
    return () => controller.abort()
  }, [accessToken])

  function showNewPrice(id, price) {
    setInventory((current) => ({
      ...current,
      on_sale: current.on_sale.map((item) => item.id === id ? { ...item, price } : item),
    }))
  }

  return (
    <section>
      <h2>My items</h2>
      {!accessToken && <p><Link to="/login">Log in</Link> to see your items.</p>}
      {error && <p role="alert">{error}</p>}
      {accessToken && !inventory && !error && <p role="status">Loading your items…</p>}
      {inventory && categories.map(([key, title]) => (
        <section key={key}>
          <h3>{title}</h3>
          {inventory[key].length === 0 ? <p>No items yet.</p> : (
            <div className="card-grid">
              {inventory[key].map((item) => (
                <ItemCard key={item.id} item={item}>
                  {key === 'on_sale' && (
                    <EditPrice item={item} accessToken={accessToken} apiUrl={API_URL} onSave={showNewPrice} />
                  )}
                </ItemCard>
              ))}
            </div>
          )}
        </section>
      ))}
    </section>
  )
}
