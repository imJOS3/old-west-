import Link from 'next/link'
import { buttonClasses } from '@/components/ui'

export default function NotFound() {
  return (
    <main className="flex min-h-[70vh] flex-col items-center justify-center px-4 py-20 text-center">
      <p className="font-script text-3xl text-primary">Ups…</p>
      <h1 className="mt-1 font-display text-6xl sm:text-7xl">404</h1>
      <p className="mt-4 max-w-md text-muted">
        No encontramos la página que buscas. Puede que la hayamos movido o que el enlace esté roto.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link href="/" className={buttonClasses('primary', 'px-6 py-3')}>
          Volver al inicio
        </Link>
        <Link href="/reservar" className={buttonClasses('secondary', 'px-6 py-3')}>
          Reservar cita
        </Link>
      </div>
    </main>
  )
}
