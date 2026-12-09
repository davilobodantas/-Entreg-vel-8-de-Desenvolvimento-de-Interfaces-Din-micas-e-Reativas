import { Link } from 'react-router-dom'
import { useFavorites } from '../hooks/useFavorites.js'
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'
import MealGrid from '../components/MealGrid.jsx'

export default function Favorites() {
  useDocumentTitle('Favoritos')
  const { favorites } = useFavorites()

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-extrabold">Favoritos</h1>

      {favorites.length === 0 ? (
        <div className="rounded-xl bg-white p-8 text-center">
          <p className="text-ink/70">Você ainda não salvou nenhuma receita.</p>
          <Link
            to="/receitas"
            className="mt-4 inline-block rounded-xl bg-leaf px-5 py-3 font-medium text-white hover:bg-leaf-dark"
          >
            Explorar receitas
          </Link>
        </div>
      ) : (
        <MealGrid meals={favorites} />
      )}
    </div>
  )
}
