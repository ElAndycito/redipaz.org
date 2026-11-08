'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowUpRight, BookOpen, FileText, Mic, Search } from 'lucide-react'
import { PublicationCard } from '@/components/cards/publication-card'
import { Pagination } from '@/components/pagination'
import type { Article, Book, Talk } from '@/lib/site-data'
import { cn } from '@/lib/utils'

const tabs = [
  { id: 'libros', label: 'Libros', icon: BookOpen },
  { id: 'catedras', label: 'Cátedras y ponencias', icon: Mic },
  { id: 'articulos', label: 'Artículos y memorias', icon: FileText },
] as const

type TabId = (typeof tabs)[number]['id']

const PAGE_SIZE = 4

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
  const [talksPage, setTalksPage] = useState(1)
  const [articlesPage, setArticlesPage] = useState(1)
  const [articleQuery, setArticleQuery] = useState('')

  const talksPageCount = Math.max(1, Math.ceil(talks.length / PAGE_SIZE))
  const visibleTalks = talks.slice((talksPage - 1) * PAGE_SIZE, talksPage * PAGE_SIZE)

  const normalize = (value: string) =>
    value
      .normalize('NFD')
      .replace(/\p{Diacritic}/gu, '')
      .toLowerCase()

  const query = normalize(articleQuery.trim())
  const filteredArticles = query
    ? articles.filter((article) =>
        normalize(
          `${article.title} ${article.authors} ${article.venue} ${article.year}`,
        ).includes(query),
      )
    : articles

  const articlesPageCount = Math.max(1, Math.ceil(filteredArticles.length / PAGE_SIZE))
  const visibleArticles = filteredArticles.slice(
    (articlesPage - 1) * PAGE_SIZE,
    articlesPage * PAGE_SIZE,
  )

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

      {active === 'libros' &&
        (books.length > 0 ? (
          <div role="tabpanel" className="mt-10 grid grid-cols-2 gap-6 md:grid-cols-3">
            {books.map((book) => (
              <PublicationCard key={book.id} book={book} />
            ))}
          </div>
        ) : (
          <p
            role="tabpanel"
            className="mt-10 rounded-xl border border-dashed border-border py-16 text-center text-sm text-muted-foreground"
          >
            Aún no hay libros publicados.
          </p>
        ))}

      {active === 'catedras' &&
        (talks.length > 0 ? (
        <div role="tabpanel">
          <Pagination
            page={talksPage}
            pageCount={talksPageCount}
            onPageChange={setTalksPage}
            ariaLabel="Paginación de cátedras y ponencias"
            className="mt-8"
          />
          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
            {visibleTalks.map((talk) => (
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
        </div>
        ) : (
          <p
            role="tabpanel"
            className="mt-10 rounded-xl border border-dashed border-border py-16 text-center text-sm text-muted-foreground"
          >
            Aún no hay cátedras ni ponencias publicadas.
          </p>
        ))}

      {active === 'articulos' &&
        (articles.length > 0 ? (
        <div role="tabpanel">
          <div className="relative mt-8 max-w-md">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="search"
              value={articleQuery}
              onChange={(event) => {
                setArticleQuery(event.target.value)
                setArticlesPage(1)
              }}
              placeholder="Buscar por título, autor o publicación…"
              aria-label="Buscar artículos y memorias"
              className="w-full rounded-lg border border-border bg-card py-2.5 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none"
            />
          </div>
          {filteredArticles.length === 0 ? (
            <p className="mt-10 rounded-xl border border-dashed border-border py-16 text-center text-sm text-muted-foreground">
              No se encontraron artículos ni memorias para «{articleQuery.trim()}».
            </p>
          ) : (
          <>
          <Pagination
            page={articlesPage}
            pageCount={articlesPageCount}
            onPageChange={setArticlesPage}
            ariaLabel="Paginación de artículos y memorias"
            className="mt-8"
          />
          <div className="mt-8 flex flex-col gap-4">
            {visibleArticles.map((article) => (
              <article
                key={article.id}
                className="flex items-start gap-4 rounded-xl border border-border bg-card p-5 transition-colors hover:border-accent"
              >
                <span className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary">
                  <FileText className="size-6" />
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="break-words font-serif text-base leading-snug text-foreground text-balance">
                    {article.title}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {article.authors} · {article.venue} · {article.year}
                  </p>
                </div>
                {article.url ? (
                  <Link
                    href={article.url}
                    className="inline-flex shrink-0 items-center gap-1 pt-1 text-sm font-semibold text-primary hover:text-accent"
                  >
                    Leer
                    <ArrowUpRight className="size-4" />
                  </Link>
                ) : (
                  <span className="inline-flex shrink-0 items-center gap-1 pt-1 text-sm font-medium text-muted-foreground">
                    Próximamente
                  </span>
                )}
              </article>
            ))}
          </div>
          </>
          )}
        </div>
        ) : (
          <p
            role="tabpanel"
            className="mt-10 rounded-xl border border-dashed border-border py-16 text-center text-sm text-muted-foreground"
          >
            Aún no hay artículos ni memorias publicados.
          </p>
        ))}
    </div>
  )
}
