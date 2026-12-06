import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../Context/AuthContext'
import { validateUsername, validatePassword } from '../utils/validate'
import { getCsrfToken, isValidCsrf } from '../utils/csrf'

export default function Register() {
  const { register } = useAuth()
  const navigate = useNavigate()

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [error, setError] = useState('')
  const [csrf] = useState(getCsrfToken)

  function handleSubmit(event) {
    event.preventDefault()

    if (!isValidCsrf(new FormData(event.currentTarget).get('csrf'))) {
        setError('This form could not be verified. Refresh the page and try again.')
        return
    }

    // Validate each field and show the first problem found
    const usernameError = validateUsername(username)
    if (usernameError) {
        setError(usernameError)
        return
    }
    const passwordError = validatePassword(password)
    if (passwordError) {
        setError(passwordError)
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
        <input type="hidden" name="csrf" value={csrf} readOnly />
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