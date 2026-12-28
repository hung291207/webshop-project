import { useState } from 'react'

export default function EditPrice({ item, accessToken, apiUrl, onSave }) {
  const [editing, setEditing] = useState(false)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  async function savePrice(event) {
    event.preventDefault()
    const price = event.currentTarget.elements.price.value
    setError('')
    setSaving(true)
    try {
      const response = await fetch(`${apiUrl}/items/${item.id}/price/`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${accessToken}`,
        },
        body: JSON.stringify({ price }),
      })
      const data = await response.json()
      if (!response.ok) {
        setError(data.price?.[0] || data.detail || 'Could not save the price.')
        return
      }
      onSave(item.id, data.price)
      setEditing(false)
    } catch {
      setError('Could not save the price. Try again.')
    } finally {
      setSaving(false)
    }
  }

  if (!editing) {
    return <button type="button" onClick={() => setEditing(true)}>Edit</button>
  }

  return (
    <form onSubmit={savePrice}>
      <label>
        New price (€)
        <input name="price" type="number" defaultValue={item.price} min="0" step="0.01" required />
      </label>
      <button type="submit" disabled={saving}>Save</button>{' '}
      <button type="button" disabled={saving} onClick={() => {
        setError('')
        setEditing(false)
      }}>Cancel</button>
      {error && <p role="alert">{error}</p>}
    </form>
  )
}
