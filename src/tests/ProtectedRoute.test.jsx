// Tests: protected route behavior for logged-out and logged-in visitors
import { render, screen } from '@testing-library/react'
import { MemoryRouter, Routes, Route } from 'react-router-dom'
import { describe, it, expect, beforeEach } from 'vitest'
import { AuthProvider } from '../Context/AuthContext'
import ProtectedRoute from '../components/ProtectedRoute'

const makeToken = (exp) =>
  `${btoa('{}')}.${btoa(encodeURIComponent(JSON.stringify({ sub: 'maria', role: 'user', exp })))}.sig`

function renderAt(path) {
  render(
    <MemoryRouter initialEntries={[path]}>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<p>login page</p>} />
          <Route path="/pantry" element={<ProtectedRoute><p>saved recipes page</p></ProtectedRoute>} />
        </Routes>
      </AuthProvider>
    </MemoryRouter>
  )
}

beforeEach(() => {
  localStorage.clear()
})

describe('ProtectedRoute', () => {
  it('sends a logged-out visitor to the login page', () => {
    renderAt('/pantry')
    expect(screen.getByText('login page')).toBeInTheDocument()
    expect(screen.queryByText('saved recipes page')).not.toBeInTheDocument()
  })

  it('shows the page to a logged-in user', () => {
    localStorage.setItem('authToken', makeToken(Date.now() + 60000))
    renderAt('/pantry')
    expect(screen.getByText('saved recipes page')).toBeInTheDocument()
  })

  it('sends a user with an expired token to the login page', () => {
    localStorage.setItem('authToken', makeToken(Date.now() - 1000))
    renderAt('/pantry')
    expect(screen.getByText('login page')).toBeInTheDocument()
  })
})
