// Camada de acesso à API pública TheMealDB (https://www.themealdb.com/api.php).
// Não exige chave. Centralizar as URLs aqui evita strings soltas pelos componentes.
const BASE_URL = 'https://www.themealdb.com/api/json/v1/1'

export const urls = {
  search: (term = '') => `${BASE_URL}/search.php?s=${encodeURIComponent(term)}`,
  byCategory: (category) => `${BASE_URL}/filter.php?c=${encodeURIComponent(category)}`,
  categories: () => `${BASE_URL}/categories.php`,
  lookup: (id) => `${BASE_URL}/lookup.php?i=${encodeURIComponent(id)}`,
  random: () => `${BASE_URL}/random.php`,
}

export async function getRandomMeal() {
  const response = await fetch(urls.random())
  if (!response.ok) {
    throw new Error(`Erro ${response.status} ao sortear a receita.`)
  }
  const data = await response.json()
  return data.meals?.[0] ?? null
}

// A API devolve os ingredientes em campos numerados (strIngredient1..20 e
// strMeasure1..20). Aqui eles viram uma lista simples, sem os campos vazios.
const MAX_INGREDIENTS = 20

export function getIngredients(meal) {
  const ingredients = []
  for (let i = 1; i <= MAX_INGREDIENTS; i++) {
    const name = meal[`strIngredient${i}`]?.trim()
    if (!name) continue
    ingredients.push({ name, measure: meal[`strMeasure${i}`]?.trim() ?? '' })
  }
  return ingredients
}

// O modo de preparo vem em um texto único; separamos por linha para exibir em parágrafos.
export function getInstructionSteps(meal) {
  return (meal.strInstructions ?? '')
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
}
