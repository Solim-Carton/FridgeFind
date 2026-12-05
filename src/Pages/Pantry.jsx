import { Link } from 'react-router-dom'
import { usePantry } from '../Context/Pantrycontext'
import RecipeCard from '../components/Recipecard'

export default function Pantry() {
  // No fetch here: this data comes from Context
  const { favorites, toggleFavorite } = usePantry()

  if (favorites.length === 0) return <p className="empty">Nothing saved yet. <Link to="/">Find a recipe</Link></p>

  return (
    <ul className="list">
      {favorites.map((f) => (
    <RecipeCard
      key={f.id}
      id={f.id}
      name={f.name}
      actionLabel="remove"
      onAction={() => toggleFavorite(f)}
    />
      ))}
    </ul>
  )
}