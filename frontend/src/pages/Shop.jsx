import { useEffect, useState } from 'react'
import AddItemForm from '../components/AddItemForm.jsx'
import ItemCard from '../components/ItemCard.jsx'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api'

export default function Shop({ accessToken, username }) {
  const [items, setItems] = useState([])
  const [status, setStatus] = useState('loading')
  const [searchText, setSearchText] = useState('')
  const [search, setSearch] = useState({ title: '' })
  const [cart, setCart] = useState([])
  const [cartStatus, setCartStatus] = useState('loading')
  const [cartError, setCartError] = useState('')
  const [addingItem, setAddingItem] = useState(null)
  const [removingItem, setRemovingItem] = useState(null)

  useEffect(() => {
    const controller = new AbortController()

    async function loadItems() {
      setStatus('loading')
      try {
        const params = new URLSearchParams({ search: search.title })
        const response = await fetch(`${API_URL}/items/?${params}`, {
          signal: controller.signal,
        })
        if (!response.ok) {
          throw new Error('Could not load items.')
        }

        const data = await response.json()
        setItems(data)
        setStatus('ready')
      } catch (error) {
        if (error.name !== 'AbortError') setStatus('error')
      }
    }

    loadItems()
    return () => controller.abort()
  }, [search])

  useEffect(() => {
    if (!accessToken) return
    const controller = new AbortController()

    async function loadCart() {
      try {
        const response = await fetch(`${API_URL}/cart/`, {
          headers: { Authorization: `Bearer ${accessToken}` },
          signal: controller.signal,
        })
        if (!response.ok) throw new Error('Could not load cart.')
        setCart(await response.json())
        setCartStatus('ready')
      } catch (error) {
        if (error.name !== 'AbortError') setCartStatus('error')
      }
    }

    loadCart()
    return () => controller.abort()
  }, [accessToken])

  async function addToCart(item) {
    setCartError('')
    setAddingItem(item.id)
    try {
      const response = await fetch(`${API_URL}/items/${item.id}/cart/`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${accessToken}` },
      })
      if (response.status === 401) {
        setCartError('Sign out and log in again to add to your cart.')
        return
      }
      if (!response.ok) {
        const data = await response.json()
        setCartError(data.detail || 'Could not add the item.')
        return
      }
      const addedItem = await response.json()
      setCart((currentCart) => currentCart.some((entry) => entry.id === addedItem.id)
        ? currentCart : [...currentCart, addedItem])
    } catch {
      setCartError('Could not add the item. Try again.')
    } finally {
      setAddingItem(null)
    }
  }

  async function removeFromCart(item) {
    setCartError('')
    setRemovingItem(item.id)
    try {
      const response = await fetch(`${API_URL}/items/${item.id}/cart/`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${accessToken}` },
      })
      if (response.status === 401) {
        setCartError('Sign out and log in again to remove an item.')
        return
      }
      if (!response.ok) throw new Error('Could not remove the item.')
      setCart((currentCart) => currentCart.filter((entry) => entry.id !== item.id))
    } catch {
      setCartError('Could not remove the item. Try again.')
    } finally {
      setRemovingItem(null)
    }
  }

  function searchItems(event) {
    event.preventDefault()
    setSearch({ title: searchText.trim() })
  }

  function showNewItem() {
    setSearch((currentSearch) => ({ ...currentSearch }))
  }

  return (
    <section>
      <h2>Shop</h2>
      <form className="search-form" onSubmit={searchItems}>
        <label>
          Search by title
          <input type="search" name="search" value={searchText}
            onChange={(event) => setSearchText(event.target.value)} />
        </label>
        <button type="submit">Search</button>
      </form>
      {accessToken && (
        <section>
          <h3>Your cart</h3>
          {cartStatus === 'loading' && <p role="status">Loading cart…</p>}
          {cartStatus === 'error' && <p role="alert">Could not load cart. Reload the page and log in again.</p>}
          {cartStatus === 'ready' && (
            <>
              <p role="status">{cart.length} item(s) in your cart.</p>
              <p>Items in your cart are still available to other buyers.</p>
              <ul>
                {cart.map((item) => (
                  <li key={item.id}>
                    {item.title} — €{item.price}{' '}
                    <button type="button" onClick={() => removeFromCart(item)}
                      aria-label={`Remove ${item.title} from cart`} disabled={removingItem !== null}>
                      {removingItem === item.id ? 'Removing…' : 'Remove'}
                    </button>
                  </li>
                ))}
              </ul>
            </>
          )}
          {cartError && <p role="alert">{cartError}</p>}
        </section>
      )}
      {accessToken && (
        <AddItemForm accessToken={accessToken} apiUrl={API_URL} onItemAdded={showNewItem} />
      )}
      {status === 'loading' && <p role="status">Loading items…</p>}
      {status === 'error' && <p role="alert">Could not load items.</p>}
      {status === 'ready' && items.length === 0 && <p>{search.title ? 'No items found.' : 'No items yet.'}</p>}
      {status === 'ready' && items.length > 0 && (
        <div className="card-grid">
          {items.map((item) => (
            <ItemCard key={item.id} item={item}>
              {accessToken && (item.seller === username ? <p>Your item</p> : (
                <button type="button" onClick={() => addToCart(item)}
                  disabled={cartStatus !== 'ready' || addingItem !== null || cart.some((entry) => entry.id === item.id)}>
                  {cart.some((entry) => entry.id === item.id) ? 'In your cart' : addingItem === item.id ? 'Adding…' : 'Add to cart'}
                </button>
              ))}
            </ItemCard>
          ))}
        </div>
      )}
    </section>
  )
}
