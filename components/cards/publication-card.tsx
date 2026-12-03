import Image from 'next/image'
import Link from 'next/link'
import { Download } from 'lucide-react'
import type { Book } from '@/lib/site-data'

export function PublicationCard({ book }: { book: Book }) {
  return (
    <article className="group flex h-full flex-col">
      <div className="relative aspect-[3/4] overflow-hidden rounded-lg border border-border bg-muted shadow-sm">
        <Image
          src={book.cover || '/placeholder.svg'}
          alt={`Portada de ${book.title}`}
          fill
          sizes="(max-width: 768px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      <div className="flex flex-1 flex-col gap-1 pt-4">
        <span className="text-xs font-semibold uppercase tracking-wider text-accent-text">
          {book.year}
        </span>
        <h3 className="font-serif text-base leading-snug text-foreground text-balance">
          {book.title}
        </h3>
        <p className="text-sm text-muted-foreground">{book.author}</p>

        {book.downloadUrl ? (
          <Link
            href={book.downloadUrl}
            className="mt-auto inline-flex w-fit items-center gap-1.5 pt-3 text-sm font-semibold text-primary hover:text-accent-text"
          >
            <Download className="size-4" />
            Descargar
          </Link>
        ) : (
          <span className="mt-auto inline-flex w-fit items-center gap-1.5 pt-3 text-sm font-medium text-muted-foreground">
            <Download className="size-4" />
            Descarga disponible pronto
          </span>
        )}
      </div>
    </article>
  )
}
