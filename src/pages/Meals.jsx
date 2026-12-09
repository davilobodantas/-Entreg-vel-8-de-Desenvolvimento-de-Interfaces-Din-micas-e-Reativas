import { useSearchParams } from 'react-router-dom'
import { urls } from '../services/api.js'
import { useFetch } from '../hooks/useFetch.js'
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'
import CategoryFilter from '../components/CategoryFilter.jsx'
import MealGrid from '../components/MealGrid.jsx'
import Loading from '../components/Loading.jsx'
import ErrorMessage from '../components/ErrorMessage.jsx'

// Os filtros ficam na URL (?q=chicken ou ?c=Seafood). Assim o link é compartilhável
// e o botão "voltar" do navegador restaura a busca anterior.
function getMealsUrl(query, category) {
  if (query) return urls.search(query)
  if (category) return urls.byCategory(category)
  return urls.search('')
}

export default function Meals() {
  useDocumentTitle('Receitas')

  const [params, setParams] = useSearchParams()
  const query = params.get('q') ?? ''
  const category = params.get('c') ?? ''

  const meals = useFetch(getMealsUrl(query, category))
  const categories = useFetch(urls.categories())

  const mealList = meals.data?.meals ?? []
  const isEmpty = !meals.loading && !meals.error && mealList.length === 0

  function handleSearch(event) {
    event.preventDefault()
    const term = new FormData(event.currentTarget).get('q').trim()
    setParams(term ? { q: term } : {})
  }

  function handleCategory(name) {
    setParams(name ? { c: name } : {})
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-extrabold">Receitas</h1>

      {/* key={query} recria o campo quando a busca muda por fora (voltar, categoria),
          mantendo o texto digitado sincronizado com a URL sem precisar de useState. */}
      <form key={query} onSubmit={handleSearch} className="flex flex-col gap-3 sm:flex-row" role="search">
        <label htmlFor="busca" className="sr-only">
          Buscar receita pelo nome
        </label>
        <input
          id="busca"
          name="q"
          type="search"
          defaultValue={query}
          placeholder="Ex.: chicken, pasta, cake"
          className="flex-1 rounded-xl border border-ink/15 bg-white px-4 py-3"
        />
        <button type="submit" className="rounded-xl bg-leaf px-6 py-3 font-medium text-white hover:bg-leaf-dark">
          Buscar
        </button>
      </form>

      <CategoryFilter
        categories={categories.data?.categories ?? []}
        selected={query ? '' : category}
        onSelect={handleCategory}
      />

      {meals.loading && <Loading text="Buscando receitas..." />}
      {meals.error && <ErrorMessage message={meals.error} />}

      {isEmpty && (
        <p className="rounded-xl bg-white p-8 text-center text-ink/70">
          Nenhuma receita encontrada. A API trabalha com termos em inglês, como &quot;beef&quot; ou &quot;soup&quot;.
        </p>
      )}

      <MealGrid meals={mealList} />
    </div>
  )
}
