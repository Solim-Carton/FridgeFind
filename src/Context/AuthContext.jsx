import { createContext, useContext, useEffect, useState } from 'react'

const AuthContext = createContext(null)

const TOKEN_KEY = 'authToken'
const SESSION_MS = 60 * 60 * 1000 // a login lasts 1 hour

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}



const encode = (obj) => btoa(encodeURIComponent(JSON.stringify(obj)))
const decode = (part) => JSON.parse(decodeURIComponent(atob(part)))

function makeMockToken(username, role) {
  const header = encode({ alg: 'none', typ: 'JWT' })
  const payload = encode({ sub: username, role, exp: Date.now() + SESSION_MS })
  return `${header}.${payload}.mock-signature`
}

// Turns a token back into a user, or returns null if it is broken or expired
function readToken(token) {
  try {
    const payload = decode(token.split('.')[1])
    if (!payload.exp || payload.exp <= Date.now()) return null
    return { username: payload.sub, role: payload.role, token, exp: payload.exp }
  } catch {
    return null
  }
}

// Runs once when the app starts: restores the login if a valid token is saved
function loadUser() {
  try {
    const token = localStorage.getItem(TOKEN_KEY)
    if (!token) return null
    const user = readToken(token)
    if (!user) localStorage.removeItem(TOKEN_KEY) // clean up a bad or expired token
    return user
  } catch {
    return null
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(loadUser)
  const [sessionExpired, setSessionExpired] = useState(false)

  const isAuthenticated = user !== null

  // Log the user out automatically when the token runs out
  useEffect(() => {
    if (!user) return
    const timer = setTimeout(() => logout(true), user.exp - Date.now())
    return () => clearTimeout(timer)
  }, [user])

  // Simulated login: accepts any username and password
  function login(username, password, role = 'user') {
    const token = makeMockToken(username, role)
    const userData = readToken(token)
    localStorage.setItem(TOKEN_KEY, token)
    setUser(userData)
    setSessionExpired(false)
    return userData
  }

  // New accounts always get the "user" role
  function register(username, password) {
    return login(username, password, 'user')
  }

  // "expired" is true only when the timer calls this
  function logout(expired = false) {
    setUser(null)
    localStorage.removeItem(TOKEN_KEY)
    setSessionExpired(expired === true)
  }

  function hasRole(role) {
    return user?.role === role
  }

  const value = {
    user,
    isAuthenticated,
    sessionExpired,
    login,
    register,
    logout,
    hasRole,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}