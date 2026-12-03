import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, CalendarDays } from 'lucide-react'
import { NewsTypeBadge } from '@/components/news-type-badge'
import { formatDate, type NewsItem } from '@/lib/site-data'

// Toda la tarjeta lleva a la noticia, pero con UN solo enlace (el del
// título, estirado sobre la tarjeta con after:inset-0): antes había tres
// enlaces iguales por tarjeta y un lector de pantalla leía el título dos veces.
export function EventCard({ item }: { item: NewsItem }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card transition-shadow hover:shadow-lg has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-primary">
      <div className="relative aspect-[16/10] overflow-hidden">
        {item.image ? (
          <Image
            src={item.image}
            alt=""
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"
          />
        ) : (
          // Sin imagen en Notion: un fondo de la marca en lugar de un recuadro gris.
          <span
            aria-hidden="true"
            className="flex size-full flex-col items-center justify-center gap-1 bg-primary px-6 text-center text-primary-foreground"
          >
            <span className="font-serif text-3xl font-bold tracking-wide">REDIPAZ</span>
            <span className="text-xs font-medium uppercase tracking-widest text-primary-foreground/70">
              {item.category || 'Red Interuniversitaria por la Paz'}
            </span>
          </span>
        )}
        <NewsTypeBadge type={item.type} className="absolute left-3 top-3" />
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
          {item.date && (
            <>
              <CalendarDays aria-hidden="true" className="size-4 text-accent" />
              <time dateTime={item.date}>{formatDate(item.date)}</time>
              <span aria-hidden="true">·</span>
            </>
          )}
          <span>{item.category}</span>
        </div>

        <h3 className="font-serif text-lg leading-snug text-foreground text-balance">
          <Link
            href={`/noticias/${item.slug}`}
            className="after:absolute after:inset-0 focus-visible:outline-none group-hover:text-primary"
          >
            {item.title}
          </Link>
        </h3>

        <p className="text-sm leading-relaxed text-muted-foreground line-clamp-3">
          {item.excerpt}
        </p>

        <span
          aria-hidden="true"
          className="mt-auto inline-flex items-center gap-1 pt-2 text-sm font-semibold text-primary group-hover:text-accent-text"
        >
          Leer más
          <ArrowRight className="size-4" />
        </span>
      </div>
    </article>
  )
}
