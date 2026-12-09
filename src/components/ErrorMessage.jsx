export default function ErrorMessage({ message }) {
  return (
    <div className="rounded-xl border border-tomato/30 bg-tomato/10 p-6 text-center" role="alert">
      <p className="font-medium text-tomato">Não foi possível carregar os dados.</p>
      <p className="mt-1 text-sm text-ink/70">{message}</p>
      <button
        type="button"
        onClick={() => window.location.reload()}
        className="mt-4 rounded-lg bg-leaf px-4 py-2 text-sm font-medium text-white hover:bg-leaf-dark"
      >
        Tentar novamente
      </button>
    </div>
  )
}
