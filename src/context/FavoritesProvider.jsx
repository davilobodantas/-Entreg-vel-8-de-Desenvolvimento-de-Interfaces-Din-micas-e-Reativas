import { useCallback, useMemo, useState } from 'react'
import { FavoritesContext } from './FavoritesContext.js'

const STORAGE_KEY = 'sabor-de-mesa:favoritos'

// Lê os favoritos salvos. O try/catch protege contra JSON corrompido
// e contra navegadores com localStorage bloqueado (modo privado, por exemplo).
function load() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? []
  } catch {
    return []
  }
}

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState(load)

  const toggleFavorite = useCallback((meal) => {
    setFavorites((current) => {
      const exists = current.some((m) => m.idMeal === meal.idMeal)
      const next = exists
        ? current.filter((m) => m.idMeal !== meal.idMeal)
        : [...current, { idMeal: meal.idMeal, strMeal: meal.strMeal, strMealThumb: meal.strMealThumb }]
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      } catch {
        // armazenamento indisponível: mantém apenas em memória
      }
      return next
    })
  }, [])

  const isFavorite = useCallback(
    (id) => favorites.some((m) => m.idMeal === id),
    [favorites],
  )

  const value = useMemo(
    () => ({ favorites, toggleFavorite, isFavorite }),
    [favorites, toggleFavorite, isFavorite],
  )

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>
}
