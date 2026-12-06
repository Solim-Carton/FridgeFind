// Tests: login, logout, register, restoring a login, and token expiry
import { renderHook, act } from '@testing-library/react'
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { AuthProvider, useAuth } from '../Context/AuthContext'

const wrapper = ({ children }) => <AuthProvider>{children}</AuthProvider>

// Builds a token like the app does, so a test can save one directly
const makeToken = (exp) =>
  `${btoa('{}')}.${btoa(encodeURIComponent(JSON.stringify({ sub: 'maria', role: 'user', exp })))}.sig`

beforeEach(() => {
  localStorage.clear()
})
afterEach(() => {
  vi.useRealTimers()
})

describe('AuthContext', () => {
  it('starts logged out', () => {
    const { result } = renderHook(() => useAuth(), { wrapper })
    expect(result.current.isAuthenticated).toBe(false)
    expect(result.current.user).toBeNull()
  })

  it('login sets the user and saves a token', () => {
    const { result } = renderHook(() => useAuth(), { wrapper })
    act(() => result.current.login('maria', 'secret1'))
    expect(result.current.isAuthenticated).toBe(true)
    expect(result.current.user.username).toBe('maria')
    expect(localStorage.getItem('authToken')).toBeTruthy()
  })

  it('logout clears the user and removes the token', () => {
    const { result } = renderHook(() => useAuth(), { wrapper })
    act(() => result.current.login('maria', 'secret1'))
    act(() => result.current.logout())
    expect(result.current.isAuthenticated).toBe(false)
    expect(localStorage.getItem('authToken')).toBeNull()
  })

  it('register creates a user with the "user" role', () => {
    const { result } = renderHook(() => useAuth(), { wrapper })
    act(() => result.current.register('newcook', 'secret1'))
    expect(result.current.hasRole('user')).toBe(true)
    expect(result.current.hasRole('admin')).toBe(false)
  })

  it('restores the login after a refresh when the token is valid', () => {
    localStorage.setItem('authToken', makeToken(Date.now() + 60000))
    const { result } = renderHook(() => useAuth(), { wrapper })
    expect(result.current.isAuthenticated).toBe(true)
    expect(result.current.user.username).toBe('maria')
  })

  it('ignores and removes an expired token', () => {
    localStorage.setItem('authToken', makeToken(Date.now() - 1000))
    const { result } = renderHook(() => useAuth(), { wrapper })
    expect(result.current.isAuthenticated).toBe(false)
    expect(localStorage.getItem('authToken')).toBeNull()
  })

  it('ignores a token that is not valid', () => {
    localStorage.setItem('authToken', 'not-a-real-token')
    const { result } = renderHook(() => useAuth(), { wrapper })
    expect(result.current.isAuthenticated).toBe(false)
  })

  it('logs the user out automatically when the token expires', () => {
    vi.useFakeTimers()
    const { result } = renderHook(() => useAuth(), { wrapper })
    act(() => result.current.login('maria', 'secret1'))
    act(() => vi.advanceTimersByTime(60 * 60 * 1000 + 1000))
    expect(result.current.isAuthenticated).toBe(false)
    expect(result.current.sessionExpired).toBe(true)
  })
})
