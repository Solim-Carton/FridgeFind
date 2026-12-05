import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { it, expect, vi } from 'vitest'
import RecipeCard from '../components/Recipecard'


function showCard(props) {
  render(
    <MemoryRouter>
      <ul>
        <RecipeCard id="1" name="Chicken Stew" {...props} />
      </ul>
    </MemoryRouter>
  )
}

it('shows the recipe name as a link', () => {
  showCard()
  expect(screen.getByRole('link', { name: 'Chicken Stew' })).toHaveAttribute('href', '/recipes/1')
})

it('shows the note', () => {
  showCard({ note: 'uses 2' })
  expect(screen.getByText('uses 2')).toBeInTheDocument()
})

it('runs the action when the button is clicked', async () => {
  const onAction = vi.fn()
  showCard({ actionLabel: 'remove', onAction })
  await userEvent.click(screen.getByRole('button', { name: 'remove' }))
  expect(onAction).toHaveBeenCalledTimes(1)
})