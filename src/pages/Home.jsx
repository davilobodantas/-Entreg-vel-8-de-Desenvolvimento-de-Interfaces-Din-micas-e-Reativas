import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { getRandomMeal, urls } from '../services/api.js'
import { useFetch } from '../hooks/useFetch.js'
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'
import Loading from '../components/Loading.jsx'
import ErrorMessage from '../components/ErrorMessage.jsx'

const FEATURED_CATEGORIES = 8
const HERO_IMAGE = 'https://www.themealdb.com/images/media/meals/58oia61564916529.jpg/medium'

export default function Home() {
  useDocumentTitle()
  const navigate = useNavigate()
  const [drawing, setDrawing] = useState(false)
  const [drawError, setDrawError] = useState('')
  const { data, loading, error } = useFetch(urls.categories())
  const categories = data?.categories?.slice(0, FEATURED_CATEGORIES) ?? []

  // Sorteia uma receita e navega direto para o detalhe dela.
  async function surprise() {
    setDrawing(true)
    setDrawError('')
    try {
      const meal = await getRandomMeal()
      if (meal) navigate(`/receita/${meal.idMeal}`)
    } catch (err) {
      setDrawError(err.message)
    } finally {
      setDrawing(false)
    }
  }

  return (
    <div className="space-y-14">
      <section className="grid items-center gap-8 md:grid-cols-2">
        <div>
          <h1 className="text-4xl font-extrabold leading-tight sm:text-5xl">
            O que vai para a mesa hoje?
          </h1>
          <p className="mt-4 max-w-md text-lg text-ink/75">
            Pesquise receitas de todo o mundo, filtre por categoria e guarde as suas favoritas.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/receitas" className="rounded-xl bg-leaf px-5 py-3 font-medium text-white hover:bg-leaf-dark">
              Ver receitas
            </Link>
            <button
              type="button"
              onClick={surprise}
              disabled={drawing}
              className="rounded-xl bg-saffron px-5 py-3 font-medium text-ink hover:brightness-95 disabled:opacity-60"
            >
              {drawing ? 'Sorteando...' : 'Sortear uma receita'}
            </button>
          </div>
          {drawError && <p className="mt-3 text-sm text-tomato" role="alert">{drawError}</p>}
        </div>
        <img
          src={HERO_IMAGE}
          alt="Prato de receita em destaque"
          className="aspect-[4/3] w-full rounded-3xl object-cover shadow-lg"
        />
      </section>

      <section aria-labelledby="cats">
        <h2 id="cats" className="mb-5 text-2xl font-bold">Explore por categoria</h2>
        {loading && <Loading />}
        {error && <ErrorMessage message={error} />}
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {categories.map((cat) => (
            <li key={cat.idCategory}>
              <Link
                to={`/receitas?c=${encodeURIComponent(cat.strCategory)}`}
                className="flex h-full flex-col items-center gap-2 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-ink/5 transition hover:ring-leaf"
              >
                <img src={cat.strCategoryThumb} alt="" loading="lazy" className="h-20 w-20 object-contain" />
                <span className="font-medium">{cat.strCategory}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
