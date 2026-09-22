'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowUpRight, BookOpen, FileText, Mic } from 'lucide-react'
import { PublicationCard } from '@/components/cards/publication-card'
import type { Article, Book, Talk } from '@/lib/site-data'
import { cn } from '@/lib/utils'

const tabs = [
  { id: 'libros', label: 'Libros', icon: BookOpen },
  { id: 'catedras', label: 'Cátedras y ponencias', icon: Mic },
  { id: 'articulos', label: 'Artículos y memorias', icon: FileText },
] as const

type TabId = (typeof tabs)[number]['id']

export function ProductionTabs({
  books,
  talks,
  articles,
}: {
  books: Book[]
  talks: Talk[]
  articles: Article[]
}) {
  const [active, setActive] = useState<TabId>('libros')

  return (
    <div>
      <div
        className="inline-flex flex-wrap gap-1 rounded-xl bg-muted p-1"
        role="tablist"
        aria-label="Tipos de producción académica"
      >
        {tabs.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={active === id}
            onClick={() => setActive(id)}
            className={cn(
              'inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors',
              active === id
                ? 'bg-background text-primary shadow-sm'
                : 'text-muted-foreground hover:text-foreground',
            )}
          >
            <Icon className="size-4" />
            {label}
          </button>
        ))}
      </div>

      {active === 'libros' && (
        <div role="tabpanel" className="mt-10 grid grid-cols-2 gap-6 md:grid-cols-3">
          {books.map((book) => (
            <PublicationCard key={book.id} book={book} />
          ))}
        </div>
      )}

      {active === 'catedras' && (
        <div role="tabpanel" className="mt-10 grid gap-4 md:grid-cols-2">
          {talks.map((talk) => (
            <article
              key={talk.id}
              className="flex flex-col gap-3 rounded-xl border border-border bg-card p-6 transition-colors hover:border-accent"
            >
              <div className="flex items-center justify-between gap-3">
                <span
                  className={cn(
                    'rounded-full px-3 py-1 text-xs font-semibold tracking-wide',
                    talk.kind === 'Cátedra'
                      ? 'bg-accent text-accent-foreground'
                      : 'bg-secondary text-secondary-foreground',
                  )}
                >
                  {talk.kind}
                </span>
                <span className="text-xs font-medium text-muted-foreground">
                  {talk.year}
                </span>
              </div>
              <h3 className="font-serif text-lg leading-snug text-foreground text-balance">
                {talk.title}
              </h3>
              <p className="text-sm text-muted-foreground">{talk.speakers}</p>
              <p className="mt-auto pt-1 text-xs font-medium uppercase tracking-wider text-accent">
                {talk.event}
              </p>
            </article>
          ))}
        </div>
      )}

      {active === 'articulos' && (
        <div role="tabpanel" className="mt-10 flex flex-col gap-4">
          {articles.map((article) => (
            <article
              key={article.id}
              className="flex items-start gap-4 rounded-xl border border-border bg-card p-5 transition-colors hover:border-accent"
            >
              <span className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary">
                <FileText className="size-6" />
              </span>
              <div className="min-w-0 flex-1">
                <h3 className="font-serif text-base leading-snug text-foreground text-balance">
                  {article.title}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {article.authors} · {article.venue} · {article.year}
                </p>
              </div>
              <Link
                href={article.url}
                className="inline-flex shrink-0 items-center gap-1 pt-1 text-sm font-semibold text-primary hover:text-accent"
              >
                Leer
                <ArrowUpRight className="size-4" />
              </Link>
            </article>
          ))}
        </div>
      )}
    </div>
  )
}
