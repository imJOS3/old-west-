export default function Loading() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-12 sm:py-16">
      <div className="mb-10 text-center">
        <div className="mx-auto h-8 w-40 animate-pulse rounded bg-surface" />
        <div className="mx-auto mt-4 h-10 w-72 animate-pulse rounded bg-surface" />
      </div>
      <div className="mx-auto max-w-2xl">
        <div className="h-8 w-full animate-pulse rounded bg-surface" />
        <div className="mt-8 h-72 w-full animate-pulse rounded-xl bg-surface" />
      </div>
      <span className="sr-only">Cargando…</span>
    </main>
  )
}
