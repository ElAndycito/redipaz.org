import Link from 'next/link'
import { SectionHeading } from '@/components/section-heading'
import { partners } from '@/lib/site-data'

export function PartnersSection() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Comunidad"
        title="Universidades aliadas"
        description="Instituciones de toda América Latina que integran la red y sostienen su trabajo colaborativo."
      />

      <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {partners.map((partner) => (
          <Link
            key={partner.id}
            href={partner.href}
            className="group flex flex-col items-center justify-center gap-2 rounded-xl border border-border bg-card p-6 text-center transition-colors hover:border-accent"
          >
            <span className="flex size-14 items-center justify-center rounded-full bg-secondary font-serif text-base font-bold text-primary transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
              {partner.shortName.slice(0, 3)}
            </span>
            <span className="text-sm font-semibold leading-tight text-foreground text-balance">
              {partner.name}
            </span>
            <span className="text-xs text-muted-foreground">{partner.country}</span>
          </Link>
        ))}
      </div>
    </section>
  )
}
