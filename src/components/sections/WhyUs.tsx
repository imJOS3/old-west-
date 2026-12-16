import { siteConfig } from '@/config/site'
import SectionHeading from '@/components/SectionHeading'
import Reveal from '@/components/Reveal'
import Icon from '@/components/Icon'

export default function WhyUs() {
  const { features } = siteConfig
  if (features.length === 0) return null

  return (
    <section className="border-y border-border bg-surface/40 px-4 py-16">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading eyebrow="Por qué elegirnos" title="La experiencia marca la diferencia" />
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, i) => (
            <Reveal key={feature.title} delay={i * 100}>
              <div className="hover-lift h-full rounded-lg border border-border bg-surface p-6 text-center">
                <span className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-primary text-primary">
                  <Icon name={feature.icon} size={24} strokeWidth={1.5} />
                </span>
                <h3 className="mb-2 font-display text-xl">{feature.title}</h3>
                <p className="text-sm text-muted">{feature.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
