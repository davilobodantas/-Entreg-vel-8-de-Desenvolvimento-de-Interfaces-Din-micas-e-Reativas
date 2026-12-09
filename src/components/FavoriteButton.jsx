import { useFavorites } from '../hooks/useFavorites.js'

export default function FavoriteButton({ meal, className = '' }) {
  const { isFavorite, toggleFavorite } = useFavorites()
  const active = isFavorite(meal.idMeal)

  return (
    <button
      type="button"
      onClick={() => toggleFavorite(meal)}
      aria-pressed={active}
      aria-label={active ? `Remover ${meal.strMeal} dos favoritos` : `Salvar ${meal.strMeal} nos favoritos`}
      className={`grid h-10 w-10 place-items-center rounded-full bg-white shadow transition hover:scale-105 ${className}`}
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill={active ? '#d64545' : 'none'} stroke={active ? '#d64545' : '#1c2a22'} strokeWidth="2" strokeLinejoin="round">
        <path d="M12 21C5 16.5 2.5 12.5 2.5 9A5 5 0 0 1 12 6.5 5 5 0 0 1 21.5 9C21.5 12.5 19 16.5 12 21z" />
      </svg>
    </button>
  )
}
