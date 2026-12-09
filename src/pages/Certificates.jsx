import { useDocumentTitle } from '../hooks/useDocumentTitle.js'
import { certificados } from '../data/certificados.js'

export default function Certificates() {
  useDocumentTitle('Certificados')

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-extrabold">Certificados</h1>
        <p className="mt-2 max-w-2xl text-ink/75">
          Cursos concluídos que fundamentam as tecnologias usadas neste projeto. Cada certificado
          pode ser verificado no Coursera.
        </p>
      </header>

      <ul className="grid grid-cols-1 gap-5 min-[560px]:grid-cols-2 lg:grid-cols-3">
        {certificados.map((c) => (
          <li key={c.id} className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-ink/5">
            <a href={`/certificados/${c.imagem}`} target="_blank" rel="noreferrer">
              <img
                src={`/certificados/${c.imagem}`}
                alt={`Certificado de ${c.titulo}, ${c.instituicao}`}
                loading="lazy"
                className="aspect-[1649/1275] w-full border-b border-ink/5 object-cover"
              />
            </a>
            <div className="space-y-1 p-4">
              <h2 className="text-lg font-semibold leading-snug">{c.titulo}</h2>
              <p className="text-sm text-ink/65">{c.instituicao}</p>
              <a
                href={`https://coursera.org/verify/${c.codigo}`}
                target="_blank"
                rel="noreferrer"
                className="inline-block pt-1 text-sm font-medium text-leaf underline"
              >
                Verificar no Coursera
              </a>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
