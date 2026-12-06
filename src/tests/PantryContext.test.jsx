import { renderHook, act } from '@testing-library/react'
import { it, expect, beforeEach } from 'vitest'
import { AuthProvider } from '../Context/AuthContext'
import { PantryProvider, usePantry } from '../Context/Pantrycontext'

// The pantry now reads the logged-in user, so it must sit inside AuthProvider
const wrapper = ({ children }) => (
  <AuthProvider>
    <PantryProvider>{children}</PantryProvider>
  </AuthProvider>
)

// Start every test with empty storage
beforeEach(() => {
  localStorage.clear()
})


it('starts with no favorites', () => {
  const { result } = renderHook(() => usePantry(), { wrapper })
  expect(result.current.favorites).toEqual([])
})

it('adds a favorite', () => {
  const { result } = renderHook(() => usePantry(), { wrapper })
  act(() => result.current.toggleFavorite({ id: '1', name: 'Stew' }))
  expect(result.current.favorites).toEqual([{ id: '1', name: 'Stew' }])
})

it('removes a favorite when toggled again', () => {
  const { result } = renderHook(() => usePantry(), { wrapper })
  act(() => result.current.toggleFavorite({ id: '1', name: 'Stew' }))
  act(() => result.current.toggleFavorite({ id: '1', name: 'Stew' }))
  expect(result.current.favorites).toEqual([])
})