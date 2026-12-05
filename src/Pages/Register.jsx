import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../Context/AuthContext'

export default function Register() {
  const { register } = useAuth()
  const navigate = useNavigate()

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(event) {
    event.preventDefault()

    // Validate each field and show the first problem found
    if (username.trim().length < 3) {
      setError('Username must be at least 3 characters.')
      return
    }
    if (!/^[A-Za-z0-9_]+$/.test(username.trim())) {
      setError('Username can only use letters, numbers, and underscores.')
      return
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.')
      return
    }
    if (password !== confirm) {
      setError('Passwords do not match.')
      return
    }

    setError('')
    register(username.trim(), password)
    navigate('/', { replace: true })
  }

  return (
    <>
      <h1>Create account</h1>
      <form className="form" onSubmit={handleSubmit}>
        <label>
          Username
          <input value={username} onChange={(e) => setUsername(e.target.value)} autoComplete="username" />
        </label>
        <label>
          Password
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="new-password" />
        </label>
        <label>
          Confirm password
          <input type="password" value={confirm} onChange={(e) => setConfirm(e.target.value)} autoComplete="new-password" />
        </label>
        {error && <p className="error" role="alert">{error}</p>}
        <button className="txt" type="submit">Create account</button>
      </form>
      <p className="soft">Already have an account? <Link to="/login">Log in</Link></p>
    </>
  )
}