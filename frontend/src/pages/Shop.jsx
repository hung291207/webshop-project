import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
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
  const [paying, setPaying] = useState(false)
  const [paid, setPaid] = useState(false)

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
    setPaid(false)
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

  async function pay() {
    setCartError('')
    setPaying(true)
    const prices = {}
    for (const item of cart) {
      prices[item.id] = item.price
    }
    try {
      const response = await fetch(`${API_URL}/cart/pay/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${accessToken}`,
        },
        body: JSON.stringify(prices),
      })
      if (response.status === 401) {
        setCartError('Sign out and log in again to pay.')
        return
      }
      if (response.status === 409) {
        const data = await response.json()
        setCart(data.cart)
        setCartError('Your cart changed. Review it before paying again.')
      } else if (response.ok) {
        setCart([])
        setPaid(true)
      } else {
        setCartError('Could not complete the purchase.')
        return
      }
      refreshItems()
    } catch {
      setCartError('Could not confirm the purchase. Check My items before trying again.')
    } finally {
      setPaying(false)
    }
  }

  function searchItems(event) {
    event.preventDefault()
    setSearch({ title: searchText.trim() })
  }

  function refreshItems() {
    setSearch((currentSearch) => ({ ...currentSearch }))
  }

  const cartIds = new Set()
  let totalCents = 0
  for (const item of cart) {
    cartIds.add(item.id)
    if (!item.unavailable) totalCents += Math.round(Number(item.price) * 100)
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
        {search.title && (
          <button type="button" className="secondary" onClick={() => {
            setSearchText('')
            setSearch({ title: '' })
          }}>Show all</button>
        )}
      </form>
      {accessToken && (
        <section className="cart">
          <h3>Your cart</h3>
          {cartStatus === 'loading' && <p role="status">Loading cart…</p>}
          {cartStatus === 'error' && <p role="alert">Could not load cart. Reload the page and log in again.</p>}
          {cartStatus === 'ready' && (
            <>
              <p role="status">{cart.length === 0 ? 'Your cart is empty.' :
                `${cart.length} ${cart.length === 1 ? 'item' : 'items'} · Items are not reserved.`}</p>
              <ul>
                {cart.map((item) => (
                  <li key={item.id}>
                    <div>
                      {item.title} — €{item.price}
                      {item.price_changed && <span role="alert">Price changed. Review the new price.</span>}
                      {item.unavailable && <span role="alert">No longer available. Remove this item.</span>}
                    </div>
                    <button type="button" className="secondary" onClick={() => removeFromCart(item)}
                      aria-label={`Remove ${item.title} from cart`} disabled={paying || removingItem !== null}>
                      {removingItem === item.id ? 'Removing…' : 'Remove'}
                    </button>
                  </li>
                ))}
              </ul>
              {cart.length > 0 && (
                <div className="checkout">
                  <strong>Total for available items: €{(totalCents / 100).toFixed(2)}</strong>
                  <button type="button" onClick={pay}
                    disabled={paying || addingItem !== null || removingItem !== null || cart.some((item) => item.unavailable)}>
                    {paying ? 'Processing…' : 'Pay'}
                  </button>
                </div>
              )}
              {paid && <p role="status">Purchase complete. <Link to="/myitems">View my items</Link></p>}
            </>
          )}
          {cartError && <p role="alert">{cartError}</p>}
        </section>
      )}
      {accessToken && (
        <details>
          <summary>Add item</summary>
          <AddItemForm accessToken={accessToken} apiUrl={API_URL} onItemAdded={refreshItems} />
        </details>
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
                  disabled={cartStatus !== 'ready' || paying || addingItem !== null || cartIds.has(item.id)}>
                  {cartIds.has(item.id) ? 'In your cart' : addingItem === item.id ? 'Adding…' : 'Add to cart'}
                </button>
              ))}
            </ItemCard>
          ))}
        </div>
      )}
    </section>
  )
}
