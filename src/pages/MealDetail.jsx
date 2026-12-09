import { Link, useParams } from 'react-router-dom'
import { getIngredients, getInstructionSteps, urls } from '../services/api.js'
import { useFetch } from '../hooks/useFetch.js'
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'
import FavoriteButton from '../components/FavoriteButton.jsx'
import Loading from '../components/Loading.jsx'
import ErrorMessage from '../components/ErrorMessage.jsx'

export default function MealDetail() {
  const { id } = useParams()
  const { data, loading, error } = useFetch(urls.lookup(id))
  const meal = data?.meals?.[0]

  // Hooks precisam rodar antes dos retornos antecipados abaixo.
  useDocumentTitle(meal?.strMeal)

  if (loading) return <Loading text="Carregando receita..." />
  if (error) return <ErrorMessage message={error} />

  // A API responde com `meals: null` quando o id não existe.
  if (!meal) {
    return (
      <div className="py-16 text-center">
        <h1 className="text-2xl font-bold">Receita não encontrada</h1>
        <Link to="/receitas" className="mt-4 inline-block text-leaf underline">
          Voltar para as receitas
        </Link>
      </div>
    )
  }

  return (
    <article className="space-y-8">
      <Link to="/receitas" className="text-sm text-leaf underline">
        Voltar para as receitas
      </Link>

      <div className="grid gap-8 md:grid-cols-2">
        <div className="relative">
          <img src={meal.strMealThumb} alt={meal.strMeal} className="w-full rounded-3xl object-cover shadow-lg" />
          <FavoriteButton meal={meal} className="absolute right-4 top-4" />
        </div>

        <div>
          <h1 className="text-3xl font-extrabold sm:text-4xl">{meal.strMeal}</h1>
          <p className="mt-2 text-ink/70">
            {meal.strCategory} - Cozinha {meal.strArea}
          </p>

          <h2 className="mb-3 mt-6 text-xl font-bold">Ingredientes</h2>
          <ul className="grid gap-2 sm:grid-cols-2">
            {getIngredients(meal).map(({ name, measure }) => (
              <li key={name} className="rounded-lg bg-white px-3 py-2 text-sm ring-1 ring-ink/5">
                <span className="font-medium">{name}</span>
                {measure && <span className="text-ink/60"> - {measure}</span>}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <section>
        <h2 className="mb-3 text-xl font-bold">Modo de preparo</h2>
        <div className="max-w-3xl space-y-3 leading-relaxed">
          {getInstructionSteps(meal).map((step, index) => (
            <p key={index}>{step}</p>
          ))}
        </div>

        {meal.strYoutube && (
          <a
            href={meal.strYoutube}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-block rounded-xl bg-tomato px-5 py-3 font-medium text-white hover:brightness-95"
          >
            Assistir no YouTube
          </a>
        )}
      </section>
    </article>
  )
}
