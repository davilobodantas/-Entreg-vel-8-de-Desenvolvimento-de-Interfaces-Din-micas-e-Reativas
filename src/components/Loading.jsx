export default function Loading({ text = 'Carregando...' }) {
  return (
    <div className="flex flex-col items-center gap-3 py-16" role="status" aria-live="polite">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-leaf/20 border-t-leaf motion-reduce:animate-none" />
      <p className="text-sm text-ink/70">{text}</p>
    </div>
  )
}
