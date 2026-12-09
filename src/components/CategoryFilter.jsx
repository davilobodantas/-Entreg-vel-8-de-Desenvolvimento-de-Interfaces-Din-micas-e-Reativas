const baseClass = 'rounded-full px-4 py-1.5 text-sm transition-colors'
const activeClass = 'bg-leaf text-white'
const idleClass = 'bg-white ring-1 ring-ink/10 hover:ring-leaf'

function FilterButton({ active, onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`${baseClass} ${active ? activeClass : idleClass}`}
    >
      {children}
    </button>
  )
}

export default function CategoryFilter({ categories, selected, onSelect }) {
  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por categoria">
      <FilterButton active={!selected} onClick={() => onSelect('')}>
        Todas
      </FilterButton>
      {categories.map(({ idCategory, strCategory }) => (
        <FilterButton
          key={idCategory}
          active={selected === strCategory}
          onClick={() => onSelect(strCategory)}
        >
          {strCategory}
        </FilterButton>
      ))}
    </div>
  )
}
