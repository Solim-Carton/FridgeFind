import { createContext, useContext, useEffect, useState } from 'react'
import { useAuth } from './AuthContext'

const PantryContext = createContext(null)

// Each user gets their own saved list. Logged-out visitors share a "guest" list.
const keyFor = (user) => `fridgefind-favorites-${user ? user.username : 'guest'}`

function load(key) {
  try {
    return JSON.parse(localStorage.getItem(key)) || []
  } catch {
    return []
  }
}

export function PantryProvider({ children }) {
  const { user } = useAuth()
  const key = keyFor(user)
  const [favorites, setFavorites] = useState(() => load(key))

  // When someone logs in or out, show that person's saved list
  useEffect(() => {
    setFavorites(load(key))
  }, [key])

  // Save a recipe if it is not saved yet, remove it if it is, then store the new list
  function toggleFavorite(recipe) {
    const next = favorites.some((f) => f.id === recipe.id)
      ? favorites.filter((f) => f.id !== recipe.id)
      : [...favorites, { id: recipe.id, name: recipe.name }]

    setFavorites(next)
    try {
      localStorage.setItem(key, JSON.stringify(next))
    } catch {
      // Storage can be blocked or full. The list still works until the page refreshes.
    }
  }

  return (
    <PantryContext.Provider value={{ favorites, toggleFavorite }}>
      {children}
    </PantryContext.Provider>
  )
}

export function usePantry() {
  return useContext(PantryContext)
}