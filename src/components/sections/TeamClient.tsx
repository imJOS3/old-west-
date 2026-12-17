'use client'

import { useCallback, useRef, useState } from 'react'
import PhotoFrame from '@/components/PhotoFrame'
import Reveal from '@/components/Reveal'
import { InstagramIcon } from '@/components/BrandIcons'
import { buttonClasses } from '@/components/ui'
import BarberModal, { type BarberProfile } from './BarberModal'

function initials(name: string) {
  return name
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
}

export default function TeamClient({ barbers }: { barbers: BarberProfile[] }) {
  const [openId, setOpenId] = useState<string | null>(null)
  const lastTrigger = useRef<HTMLButtonElement | null>(null)

  const open = useCallback((id: string, el: HTMLButtonElement) => {
    lastTrigger.current = el
    setOpenId(id)
  }, [])

  const close = useCallback(() => {
    setOpenId(null)
    // preventScroll: "Ver sus cortes" closes the modal and scrolls to #galeria;
    // refocusing the trigger would otherwise scroll back up and cut that jump.
    lastTrigger.current?.focus({ preventScroll: true })
  }, [])

  const active = barbers.find((b) => b.id === openId) ?? null

  return (
    <>
      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
        {barbers.map((barber, i) => (
          <Reveal key={barber.id} delay={i * 120}>
            <div className="flex h-full flex-col">
              <button
                type="button"
                onClick={(e) => open(barber.id, e.currentTarget)}
                aria-haspopup="dialog"
                aria-label={`Conocer más sobre ${barber.name}`}
                className="group block w-full rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                {barber.photo ? (
                  <PhotoFrame
                    src={barber.photo}
                    alt={barber.name}
                    sizes="(min-width: 768px) 30vw, 90vw"
                    aspectClass="aspect-[4/5]"
                  />
                ) : (
                  <div className="flex aspect-[4/5] items-center justify-center rounded-lg border border-border bg-surface-alt">
                    <span className="flex h-20 w-20 items-center justify-center rounded-full bg-accent font-display text-2xl text-foreground">
                      {initials(barber.name)}
                    </span>
                  </div>
                )}
              </button>

              <div className="flex flex-1 flex-col border border-t-0 border-border bg-surface p-5">
                <div className="mb-1 flex items-center justify-between gap-2">
                  <h3 className="font-display text-2xl">{barber.name}</h3>
                  {barber.instagram ? (
                    <a
                      href={barber.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Instagram de ${barber.name}`}
                      className="text-muted transition-colors hover:text-primary"
                    >
                      <InstagramIcon size={20} />
                    </a>
                  ) : null}
                </div>
                <p className="mb-4 text-sm text-muted">{barber.specialty}</p>
                <button
                  type="button"
                  onClick={(e) => open(barber.id, e.currentTarget)}
                  aria-haspopup="dialog"
                  className={buttonClasses('secondary', 'mt-auto w-full py-2.5 text-xs')}
                >
                  Conocer más
                </button>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      {active ? <BarberModal barber={active} onClose={close} /> : null}
    </>
  )
}
