import { siteConfig } from '@/config/site'
import SectionHeading from '@/components/SectionHeading'
import Reveal from '@/components/Reveal'
import { SECTION_IDS } from './sections'

export default function HowItWorks() {
  const { steps } = siteConfig
  if (steps.length === 0) return null

  return (
    <section id={SECTION_IDS.howItWorks} className="mx-auto max-w-6xl scroll-mt-24 px-4 py-16">
      <Reveal>
        <SectionHeading eyebrow="Cómo funciona" title="Reservar es así de simple" />
      </Reveal>

      <ol className="mt-12 grid gap-6 sm:grid-cols-3">
        {steps.map((step, i) => (
          <Reveal key={step.title} delay={i * 120}>
            <li className="hover-lift h-full rounded-lg border border-border bg-surface p-6">
              <span className="font-mono text-sm text-primary">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="mb-2 mt-2 font-display text-2xl">{step.title}</h3>
              <p className="text-sm text-muted">{step.description}</p>
            </li>
          </Reveal>
        ))}
      </ol>
    </section>
  )
}
