import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, CalendarDays } from 'lucide-react'
import { formatDate, newsTypeLabels, type NewsItem } from '@/lib/site-data'
import { cn } from '@/lib/utils'

const typeStyles: Record<NewsItem['type'], string> = {
  'proximo-evento': 'bg-accent text-accent-foreground',
  'evento-pasado': 'bg-secondary text-secondary-foreground',
  noticia: 'bg-primary text-primary-foreground',
}

export function EventCard({ item }: { item: NewsItem }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card transition-shadow hover:shadow-lg">
      <Link
        href={`/noticias/${item.slug}`}
        className="relative block aspect-[16/10] overflow-hidden"
      >
        {item.image ? (
          <Image
            src={item.image}
            alt={item.title}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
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
        <span
          className={cn(
            'absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-semibold tracking-wide',
            typeStyles[item.type],
          )}
        >
          {newsTypeLabels[item.type]}
        </span>
      </Link>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
          {item.date && (
            <>
              <CalendarDays className="size-4 text-accent" />
              <time dateTime={item.date}>{formatDate(item.date)}</time>
              <span aria-hidden="true">·</span>
            </>
          )}
          <span>{item.category}</span>
        </div>

        <h3 className="font-serif text-lg leading-snug text-foreground text-balance">
          <Link href={`/noticias/${item.slug}`} className="hover:text-primary">
            {item.title}
          </Link>
        </h3>

        <p className="text-sm leading-relaxed text-muted-foreground line-clamp-3">
          {item.excerpt}
        </p>

        <Link
          href={`/noticias/${item.slug}`}
          className="mt-auto inline-flex items-center gap-1 pt-2 text-sm font-semibold text-primary hover:text-accent-text"
        >
          Leer más
          <ArrowUpRight className="size-4" />
        </Link>
      </div>
    </article>
  )
}
