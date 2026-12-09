import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useFavorites } from '../hooks/useFavorites.js'

const linkClass = ({ isActive }) =>
  `block rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
    isActive ? 'bg-saffron text-ink' : 'text-white/90 hover:bg-white/10'
  }`

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { favorites } = useFavorites()
  const close = () => setOpen(false)

  return (
    <header className="relative bg-leaf text-white">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6" aria-label="Principal">
        <Link to="/" onClick={close} className="font-display text-xl font-extrabold">
          Sabor de Mesa
        </Link>

        <button
          type="button"
          className="rounded-lg p-2 hover:bg-white/10 md:hidden"
          aria-expanded={open}
          aria-controls="menu"
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>

        <ul id="menu" className={`${open ? 'flex' : 'hidden'} absolute left-0 right-0 top-full z-10 flex-col gap-1 bg-leaf-dark p-4 md:static md:flex md:flex-row md:bg-transparent md:p-0`}>
          <li><NavLink to="/" end className={linkClass} onClick={close}>Início</NavLink></li>
          <li><NavLink to="/receitas" className={linkClass} onClick={close}>Receitas</NavLink></li>
          <li>
            <NavLink to="/favoritos" className={linkClass} onClick={close}>
              Favoritos{favorites.length > 0 && <span className="ml-2 rounded-full bg-tomato px-2 py-0.5 text-xs text-white">{favorites.length}</span>}
            </NavLink>
          </li>
          <li><NavLink to="/certificados" className={linkClass} onClick={close}>Certificados</NavLink></li>
        </ul>
      </nav>
    </header>
  )
}
