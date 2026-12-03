import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowUpRight, CalendarDays } from 'lucide-react'
import { getNoticias } from '@/lib/notion'
import { baseOpenGraph, defaultShareImage, shareDescription } from '@/lib/seo'
import { NewsTypeBadge } from '@/components/news-type-badge'
import { actionVariants } from '@/components/ui/action-styles'
import { formatDate } from '@/lib/site-data'

const urlPattern = /(https?:\/\/[^\s)>\]]+)/g

// Un enlace escrito dentro del Resumen también se puede abrir con un clic.
function linkify(paragraph: string) {
  return paragraph.split(urlPattern).map((part, i) =>
    i % 2 === 1 ? (
      <a
        key={i}
        href={part}
        target="_blank"
        rel="noopener noreferrer"
        className="break-all font-medium text-primary underline underline-offset-2 hover:text-accent-text"
      >
        {part}
      </a>
    ) : (
      part
    ),
  )
}

export async function generateStaticParams() {
  const items = await getNoticias()
  return items.map((item) => ({ slug: item.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const items = await getNoticias()
  const item = items.find((i) => i.slug === slug)
  if (!item) return { title: 'Noticia no encontrada — REDIPAZ' }

  const description = shareDescription(item.excerpt)
  return {
    title: `${item.title} — REDIPAZ`,
    description,
    // Lo que se ve al compartir la noticia por WhatsApp, Facebook o X: la
    // invitación de la noticia o, si no tiene, la imagen general del sitio.
    openGraph: {
      ...baseOpenGraph,
      type: 'article',
      title: item.title,
      description,
      url: `/noticias/${item.slug}`,
      publishedTime: item.date || undefined,
      images: item.image ? [{ url: item.image, alt: item.title }] : [defaultShareImage],
    },
  } satisfies Metadata
}

export default async function NewsDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const items = await getNoticias()
  const item = items.find((i) => i.slug === slug)
  if (!item) notFound()

  return (
    <article className="mx-auto max-w-3xl px-4 py-20 sm:px-6 lg:px-8">
      <Link
        href="/noticias"
        className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-accent-text"
      >
        <ArrowLeft className="size-4" />
        Volver a noticias y eventos
      </Link>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <NewsTypeBadge type={item.type} />
        {item.category && (
          <span className="rounded-full border border-border px-3 py-1 text-xs font-semibold tracking-wide text-muted-foreground">
            {item.category}
          </span>
        )}
        {item.date && (
          <span className="inline-flex items-center gap-1.5 text-sm text-muted-foreground">
            <CalendarDays aria-hidden="true" className="size-4 text-accent" />
            <time dateTime={item.date}>{formatDate(item.date)}</time>
          </span>
        )}
      </div>

      <h1 className="mt-6 font-serif text-4xl font-bold leading-tight tracking-tight text-foreground text-balance sm:text-5xl">
        {item.title}
      </h1>

      {/* La invitación se muestra completa (sin recorte): cartel vertical u
          horizontal, siempre entera y limitada a 85vh de alto. */}
      {/* Sin imagen en Notion no se muestra nada: un recuadro vacío de hasta
          85vh solo empuja el texto hacia abajo. */}
      {item.image && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={item.image}
          alt={item.title}
          className="mx-auto mt-10 block h-auto max-h-[85vh] w-auto max-w-full rounded-xl border border-border bg-card object-contain"
        />
      )}

      <div lang="es" className="mt-10 space-y-5">
        {item.excerpt
          .split(/\n+/)
          .map((paragraph) => paragraph.trim())
          .filter(Boolean)
          .map((paragraph, i) => (
            <p
              key={i}
              className="text-lg leading-relaxed text-muted-foreground text-justify hyphens-auto"
            >
              {linkify(paragraph)}
            </p>
          ))}
      </div>

      {item.link && (
        <a
          href={item.link}
          target="_blank"
          rel="noopener noreferrer"
          className={actionVariants({ variant: 'outline', size: 'md', className: 'mt-8' })}
        >
          Ver más
          <ArrowUpRight aria-hidden="true" className="size-4" />
          <span className="sr-only">(se abre en una pestaña nueva)</span>
        </a>
      )}
    </article>
  )
}
