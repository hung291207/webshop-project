import { useState } from 'react'
import { Link } from 'react-router-dom'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api'

export default function Account({ accessToken, onPasswordChanged }) {
  const [error, setError] = useState('')
  const [changed, setChanged] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function changePassword(event) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    setError('')
    setIsSubmitting(true)

    try {
      const response = await fetch(`${API_URL}/users/me/password/`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${accessToken}` },
        body: form,
      })
      if (response.status === 401) {
        setError('Sign out and log in again to change your password.')
        return
      }
      if (!response.ok) {
        const data = await response.json()
        setError(data.detail || 'Could not change your password. Check both fields.')
        return
      }
      setChanged(true)
      onPasswordChanged()
    } catch {
      setError('Could not change your password. Try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section>
      <h2>Account</h2>
      {!accessToken ? (
        <>
          {changed && <p role="status">Password changed. Use your new password to log in.</p>}
          <Link to="/login">Log in</Link>
        </>
      ) : (
        <form className="login-form" onSubmit={changePassword}>
          <label>
            Old password
            <input name="old_password" type="password" autoComplete="current-password" required />
          </label>
          <label>
            New password
            <input name="new_password" type="password" autoComplete="new-password" required />
          </label>
          <button type="submit" disabled={isSubmitting}>Change password</button>
          {error && <p role="alert">{error}</p>}
        </form>
      )}
    </section>
  )
}
