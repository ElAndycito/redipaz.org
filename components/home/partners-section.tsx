import { ArrowUpRight } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import { getAliados } from '@/lib/notion'
import type { Partner } from '@/lib/site-data'
import { cn } from '@/lib/utils'

// Las tarjetas que llevan al sitio de cada institución se abren en otra
// pestaña y lo avisan a los lectores de pantalla.
function ExternalPartnerLink({
  partner,
  className,
  children,
}: {
  partner: Partner
  className: string
  children: React.ReactNode
}) {
  return (
    <a
      href={partner.href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn('group relative transition-colors hover:border-accent', className)}
    >
      {children}
      <span className="sr-only">(sitio de la institución, se abre en una pestaña nueva)</span>
    </a>
  )
}

function PartnerLogo({ partner, alt, className }: { partner: Partner; alt: string; className: string }) {
  if (!partner.logo) {
    return (
      <span className="flex size-14 items-center justify-center rounded-full bg-secondary font-serif text-base font-bold text-primary transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
        {partner.shortName.slice(0, 3)}
      </span>
    )
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={partner.logo}
      alt={alt}
      // La sección queda lejos del inicio de la página: los logos se
      // descargan cuando el visitante se acerca a ella.
      loading="lazy"
      decoding="async"
      className={cn('w-auto max-w-full object-contain', className)}
    />
  )
}

const fullCard =
  'flex flex-col items-center justify-center gap-3 rounded-xl border border-border bg-card p-6 text-center'

// Tarjetas completas (Quiénes Somos): logo, nombre y país.
function FullGrid({ aliados }: { aliados: Partner[] }) {
  return (
    <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
      {aliados.map((partner) => {
        // El nombre ya está escrito debajo: el logo no necesita alt propio.
        const content = (
          <>
            <PartnerLogo partner={partner} alt="" className="h-14" />
            <span className="text-sm font-semibold leading-tight text-foreground text-balance">
              {partner.name}
            </span>
            {partner.country && (
              <span className="text-xs text-muted-foreground">{partner.country}</span>
            )}
          </>
        )
        return partner.href ? (
          <ExternalPartnerLink key={partner.id} partner={partner} className={fullCard}>
            {content}
            <ArrowUpRight
              aria-hidden="true"
              className="absolute right-3 top-3 size-4 text-muted-foreground transition-colors group-hover:text-accent-text"
            />
          </ExternalPartnerLink>
        ) : (
          <div key={partner.id} className={fullCard}>
            {content}
          </div>
        )
      })}
    </div>
  )
}

const logoTile =
  'flex h-20 items-center justify-center rounded-lg border border-border bg-card px-3 py-3'

// Franja compacta (Inicio): solo los logos, para no alargar la página. El
// nombre de cada institución va en el alt del logo.
function CompactGrid({ aliados }: { aliados: Partner[] }) {
  return (
    <ul className="mt-10 grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-6">
      {aliados.map((partner) => {
        const logo = (
          <PartnerLogo partner={partner} alt={partner.name} className="max-h-11" />
        )
        return (
          <li key={partner.id}>
            {partner.href ? (
              <ExternalPartnerLink partner={partner} className={logoTile}>
                {logo}
              </ExternalPartnerLink>
            ) : (
              <div className={logoTile}>{logo}</div>
            )}
          </li>
        )
      })}
    </ul>
  )
}

export async function PartnersSection({ variant = 'full' }: { variant?: 'full' | 'compact' }) {
  const aliados = await getAliados()

  if (aliados.length === 0) return null

  return (
    <section id="aliados" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Comunidad"
        title="Instituciones aliadas"
        description="Universidades y organizaciones que integran la red y sostienen su trabajo colaborativo."
        link={
          variant === 'compact'
            ? { label: `Ver las ${aliados.length} instituciones`, href: '/quienes-somos#aliados' }
            : undefined
        }
      />

      {variant === 'compact' ? <CompactGrid aliados={aliados} /> : <FullGrid aliados={aliados} />}
    </section>
  )
}
