import { SectionHeading } from '@/components/section-heading'
import { objectives } from '@/lib/site-data'

export function ObjectivesSection() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Propósito"
        title="Objetivos de la red"
        description="Las líneas de acción que orientan el trabajo conjunto de las universidades aliadas."
      />

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {objectives.map((objective, index) => (
          <article
            key={objective.id}
            className="flex flex-col gap-3 rounded-xl border border-border bg-card p-6 transition-colors hover:border-accent"
          >
            <span className="font-serif text-3xl font-bold text-accent-text">
              {String(index + 1).padStart(2, '0')}
            </span>
            <h3 className="font-serif text-xl font-semibold text-foreground">
              {objective.title}
            </h3>
            <p className="text-base leading-relaxed text-muted-foreground text-pretty">
              {objective.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  )
}
