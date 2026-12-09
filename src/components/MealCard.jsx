import { Link } from 'react-router-dom'
import FavoriteButton from './FavoriteButton.jsx'

export default function MealCard({ meal }) {
  return (
    <article className="relative overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-ink/5">
      <Link to={`/receita/${meal.idMeal}`} className="block">
        <img
          src={`${meal.strMealThumb}/preview`}
          alt={meal.strMeal}
          loading="lazy"
          className="aspect-square w-full object-cover"
        />
        <div className="p-4">
          <h3 className="line-clamp-2 text-lg font-semibold leading-snug">{meal.strMeal}</h3>
          {meal.strArea && <p className="mt-1 text-sm text-ink/60">{meal.strCategory} - {meal.strArea}</p>}
        </div>
      </Link>
      <FavoriteButton meal={meal} className="absolute right-3 top-3" />
    </article>
  )
}
