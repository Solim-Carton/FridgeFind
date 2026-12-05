import { renderHook, act } from '@testing-library/react'
import { it, expect } from 'vitest'
import { PantryProvider, usePantry } from '../Context/Pantrycontext'

// The hook only works inside the provider, so we wrap it
const wrapper = ({ children }) => <PantryProvider>{children}</PantryProvider>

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