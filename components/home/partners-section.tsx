import Link from 'next/link'
import { SectionHeading } from '@/components/section-heading'
import { getAliados } from '@/lib/notion'
import type { Partner } from '@/lib/site-data'

const cardClass =
  'group flex flex-col items-center justify-center gap-3 rounded-xl border border-border bg-card p-6 text-center'

function PartnerCardContent({ partner }: { partner: Partner }) {
  return (
    <>
      {partner.logo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={partner.logo}
          alt={`Logo de ${partner.name}`}
          // La sección queda lejos del inicio de la página: los logos se
          // descargan cuando el visitante se acerca a ella.
          loading="lazy"
          decoding="async"
          className="h-14 w-auto max-w-full object-contain"
        />
      ) : (
        <span className="flex size-14 items-center justify-center rounded-full bg-secondary font-serif text-base font-bold text-primary transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
          {partner.shortName.slice(0, 3)}
        </span>
      )}
      <span className="text-sm font-semibold leading-tight text-foreground text-balance">
        {partner.name}
      </span>
      {partner.country && (
        <span className="text-xs text-muted-foreground">{partner.country}</span>
      )}
    </>
  )
}

export async function PartnersSection() {
  const aliados = await getAliados()

  if (aliados.length === 0) return null

  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Comunidad"
        title="Instituciones aliadas"
        description="Universidades y organizaciones que integran la red y sostienen su trabajo colaborativo."
      />

      <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {aliados.map((partner) =>
          partner.href ? (
            <Link
              key={partner.id}
              href={partner.href}
              className={`${cardClass} transition-colors hover:border-accent`}
            >
              <PartnerCardContent partner={partner} />
            </Link>
          ) : (
            <div key={partner.id} className={cardClass}>
              <PartnerCardContent partner={partner} />
            </div>
          ),
        )}
      </div>
    </section>
  )
}
