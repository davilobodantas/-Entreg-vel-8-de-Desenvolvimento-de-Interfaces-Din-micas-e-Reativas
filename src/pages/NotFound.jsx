import { Link } from 'react-router-dom'
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'

export default function NotFound() {
  useDocumentTitle('Página não encontrada')

  return (
    <div className="py-20 text-center">
      <h1 className="text-5xl font-extrabold">404</h1>
      <p className="mt-3 text-ink/70">Esta página não existe ou foi movida.</p>
      <Link to="/" className="mt-6 inline-block rounded-xl bg-leaf px-5 py-3 font-medium text-white hover:bg-leaf-dark">
        Voltar ao início
      </Link>
    </div>
  )
}
