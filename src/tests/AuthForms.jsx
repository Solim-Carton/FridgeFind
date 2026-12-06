// Tests: the login and register forms (validation, errors, success)
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Routes, Route } from 'react-router-dom'
import { describe, it, expect, beforeEach } from 'vitest'
import { AuthProvider } from '../Context/AuthContext'
import Login from '../Pages/Login'
import Register from '../Pages/Register'

function renderForms(path) {
  render(
    <MemoryRouter initialEntries={[path]}>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<p>home page</p>} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </AuthProvider>
    </MemoryRouter>
  )
}

beforeEach(() => {
  localStorage.clear()
  sessionStorage.clear()
})

describe('Login form', () => {
  it('shows an error for a short username', async () => {
    renderForms('/login')
    await userEvent.type(screen.getByLabelText('Username'), 'ab')
    await userEvent.type(screen.getByLabelText('Password'), 'secret1')
    await userEvent.click(screen.getByRole('button', { name: 'Login' }))
    expect(screen.getByRole('alert')).toHaveTextContent('at least 3 characters')
  })

  it('shows an error for a short password', async () => {
    renderForms('/login')
    await userEvent.type(screen.getByLabelText('Username'), 'maria')
    await userEvent.type(screen.getByLabelText('Password'), '123')
    await userEvent.click(screen.getByRole('button', { name: 'Login' }))
    expect(screen.getByRole('alert')).toHaveTextContent('at least 6 characters')
  })

  it('logs in and goes to the home page with valid details', async () => {
    renderForms('/login')
    await userEvent.type(screen.getByLabelText('Username'), 'maria')
    await userEvent.type(screen.getByLabelText('Password'), 'secret1')
    await userEvent.click(screen.getByRole('button', { name: 'Login' }))
    expect(await screen.findByText('home page')).toBeInTheDocument()
    expect(localStorage.getItem('authToken')).toBeTruthy()
  })

  it('rejects a form whose CSRF token was changed', async () => {
    renderForms('/login')
    await userEvent.type(screen.getByLabelText('Username'), 'maria')
    await userEvent.type(screen.getByLabelText('Password'), 'secret1')
    sessionStorage.setItem('csrfToken', 'a-different-token') // simulate a forged submission
    await userEvent.click(screen.getByRole('button', { name: 'Login' }))
    expect(screen.getByRole('alert')).toHaveTextContent('could not be verified')
    expect(localStorage.getItem('authToken')).toBeNull()
  })
})

describe('Register form', () => {
  it('shows an error when the passwords do not match', async () => {
    renderForms('/register')
    await userEvent.type(screen.getByLabelText('Username'), 'newcook')
    await userEvent.type(screen.getByLabelText('Password'), 'secret1')
    await userEvent.type(screen.getByLabelText('Confirm password'), 'secret2')
    await userEvent.click(screen.getByRole('button', { name: 'Create account' }))
    expect(screen.getByRole('alert')).toHaveTextContent('do not match')
  })

  it('rejects a username with symbols', async () => {
    renderForms('/register')
    await userEvent.type(screen.getByLabelText('Username'), 'bad name!')
    await userEvent.type(screen.getByLabelText('Password'), 'secret1')
    await userEvent.type(screen.getByLabelText('Confirm password'), 'secret1')
    await userEvent.click(screen.getByRole('button', { name: 'Create account' }))
    expect(screen.getByRole('alert')).toHaveTextContent('letters, numbers')
  })

  it('creates an account and goes to the home page with valid details', async () => {
    renderForms('/register')
    await userEvent.type(screen.getByLabelText('Username'), 'newcook')
    await userEvent.type(screen.getByLabelText('Password'), 'secret1')
    await userEvent.type(screen.getByLabelText('Confirm password'), 'secret1')
    await userEvent.click(screen.getByRole('button', { name: 'Create account' }))
    expect(await screen.findByText('home page')).toBeInTheDocument()
    expect(localStorage.getItem('authToken')).toBeTruthy()
  })
})
