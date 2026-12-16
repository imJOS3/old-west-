'use client'

import { useEffect } from 'react'
import { buttonClasses } from '@/components/ui'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <main className="flex min-h-[70vh] flex-col items-center justify-center px-4 py-20 text-center">
      <h1 className="font-display text-4xl sm:text-5xl">Algo salió mal</h1>
      <p className="mt-4 max-w-md text-muted">
        Ocurrió un error inesperado. Intenta de nuevo; si el problema persiste, escríbenos por
        WhatsApp y con gusto te ayudamos a reservar.
      </p>
      <button type="button" onClick={reset} className={buttonClasses('primary', 'mt-8 px-6 py-3')}>
        Reintentar
      </button>
    </main>
  )
}
