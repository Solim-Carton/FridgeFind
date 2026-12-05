import { Link, NavLink, useNavigate } from 'react-router-dom'
import { usePantry } from '../Context/Pantrycontext'
import { useAuth } from '../Context/AuthContext'

export default function Navbar() {
  const { favorites } = usePantry() // shared data: the count updates when you save
  const { user, isAuthenticated, logout } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/')
  }

  return (
    <header>
      <Link className="logo" to="/">fridgefind</Link>
      <nav>
        <NavLink to="/" end>fridge</NavLink>
        <NavLink to="/pantry">saved{favorites.length > 0 ? ` ${favorites.length}` : ''}</NavLink>
        {isAuthenticated ? (
          <button className="txt" onClick={handleLogout}>log out ({user.username})</button>
        ) : (
          <NavLink to="/login">login</NavLink>
        )}
      </nav>
    </header>
  )
}
