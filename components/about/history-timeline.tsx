import { SectionHeading } from '@/components/section-heading'
import { timeline } from '@/lib/site-data'

export function HistoryTimeline() {
  return (
    <section className="bg-secondary/40">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Trayectoria"
          title="Nuestra historia"
          description="REDIPAZ tiene sus antecedentes en la Red Universitaria por la Paz (REDUNIPAZ), creada en 1997 por iniciativa de académicos y directivos de distintas universidades colombianas, con el propósito de visibilizar y proyectar los aportes de la academia a la construcción de paz."
        />

        <ol className="mt-10 space-y-0 border-l border-border pl-6 sm:pl-8">
          {timeline.map((event) => (
            <li key={event.year} className="relative pb-10 last:pb-0">
              <span
                aria-hidden="true"
                className="absolute -left-[calc(1.5rem+7px)] top-1 size-3.5 rounded-full border-2 border-accent bg-background sm:-left-[calc(2rem+7px)]"
              />
              <span className="font-serif text-2xl font-bold text-accent-text">
                {event.year}
              </span>
              <h3 className="mt-1 font-serif text-xl font-semibold text-foreground">
                {event.title}
              </h3>
              <p className="mt-2 max-w-2xl text-base leading-relaxed text-muted-foreground text-pretty whitespace-pre-line text-justify hyphens-auto">
                {event.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
