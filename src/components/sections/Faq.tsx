import { siteConfig } from '@/config/site'
import SectionHeading from '@/components/SectionHeading'
import Reveal from '@/components/Reveal'
import { SECTION_IDS } from './sections'

export default function Faq() {
  const { faq } = siteConfig
  if (faq.length === 0) return null

  return (
    <section id={SECTION_IDS.faq} className="scroll-mt-24 px-4 py-16">
      <div className="mx-auto max-w-3xl">
        <Reveal>
          <SectionHeading eyebrow="Preguntas frecuentes" title="Resolvemos tus dudas" />
        </Reveal>

        <div className="mt-10 space-y-3">
          {faq.map((item) => (
            <details
              key={item.question}
              className="group rounded-lg border border-border bg-surface px-5 open:border-primary/60"
            >
              <summary className="flex cursor-pointer items-center justify-between gap-4 py-4 font-display text-lg marker:content-none [&::-webkit-details-marker]:hidden">
                {item.question}
                <svg
                  className="shrink-0 text-primary transition-transform duration-200 group-open:rotate-45"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <line x1="12" y1="5" x2="12" y2="19" />
                  <line x1="5" y1="12" x2="19" y2="12" />
                </svg>
              </summary>
              <p className="pb-5 text-muted">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
