import MealCard from './MealCard.jsx'

// Grade responsiva compartilhada pela listagem e pelos favoritos.
export default function MealGrid({ meals }) {
  return (
    <ul className="grid grid-cols-1 gap-5 min-[480px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {meals.map((meal) => (
        <li key={meal.idMeal}>
          <MealCard meal={meal} />
        </li>
      ))}
    </ul>
  )
}
