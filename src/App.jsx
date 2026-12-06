import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './Pages/home'
import Results from './Pages/Results'
import RecipeDetail from './Pages/RecipeDetail'
import Pantry from './Pages/Pantry'
import NotFound from './Pages/notfound'
import Login from './Pages/Login'
import Register from './Pages/Register'
import ProtectedRoute from './components/ProtectedRoute'

export default function App() {
  return (
    <main>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/results" element={<Results />} />
        {/* Dynamic route: ":id" is a placeholder, e.g. /recipes/52772 */}
        <Route path="/recipes/:id" element={<RecipeDetail />} />
        {/* Protected: logged-out visitors are sent to /login */}
        <Route
          path="/pantry"
          element={
            <ProtectedRoute>
              <Pantry />
            </ProtectedRoute>
          }
        />
        {/* Must be last: catches every URL that matched nothing above */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </main>
  )
}