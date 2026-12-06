import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../Context/AuthContext'
import { validateUsername, validatePassword } from '../utils/validate'
import { getCsrfToken, isValidCsrf } from '../utils/csrf'

export default function Login() {
  const { login, sessionExpired } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

 
  const from = location.state?.from || '/'

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [csrf] = useState(getCsrfToken)

  function handleSubmit(event) {
    event.preventDefault()
    
    if (!isValidCsrf(new FormData(event.currentTarget).get('csrf'))) {
        setError('This form could not be verified. Refresh the page and try again.')
        return
    }

    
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
    login(username.trim(), password)
    navigate(from, { replace: true })
  }

  return (
    <>
      <h1>Login</h1>
      <form className="form" onSubmit={handleSubmit}>
        <input type="hidden" name="csrf" value={csrf} readOnly />
        <label>
          Username
          <input value={username} onChange={(e) => setUsername(e.target.value)} autoComplete="username" />
        </label>
        <label>
          Password
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" />
        </label>
        {sessionExpired && <p className="soft">Your session expired. Please log in again.</p>}
        {error && <p className="error" role="alert">{error}</p>}
        <button className="txt" type="submit">Login</button>
      </form>
      <p className="soft">No account yet? <Link to="/register">Create one</Link></p>
    </>
  )
}