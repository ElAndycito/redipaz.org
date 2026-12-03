'use client'

import { useRef, useState, type KeyboardEvent } from 'react'
import Link from 'next/link'
import { ArrowUpRight, BookOpen, FileText } from 'lucide-react'
import { PublicationCard } from '@/components/cards/publication-card'
import { EmptyState } from '@/components/empty-state'
import { Pagination } from '@/components/pagination'
import { SearchInput } from '@/components/search-input'
import type { Article, Book } from '@/lib/site-data'
import { cn } from '@/lib/utils'

const tabs = [
  { id: 'libros', label: 'Libros', icon: BookOpen },
  { id: 'articulos', label: 'Artículos y memorias', icon: FileText },
] as const

type TabId = (typeof tabs)[number]['id']

const PAGE_SIZE = 4

const normalize = (value: string) =>
  value
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()

// Enlace a otro sitio (revista, repositorio de una universidad): se abre en
// una pestaña nueva y se avisa a los lectores de pantalla.
const isExternal = (url: string) => /^https?:\/\//.test(url) && !url.includes('redipaz.org')

export function ProductionTabs({
  books,
  articles,
}: {
  books: Book[]
  articles: Article[]
}) {
  const [active, setActive] = useState<TabId>('libros')
  const [articlesPage, setArticlesPage] = useState(1)
  const [articleQuery, setArticleQuery] = useState('')
  const tabRefs = useRef<Record<TabId, HTMLButtonElement | null>>({ libros: null, articulos: null })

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

  // Pestañas según el patrón de WAI-ARIA: solo la activa entra en el orden del
  // Tab; las flechas, Inicio y Fin cambian de pestaña.
  function onTabKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    const index = tabs.findIndex((tab) => tab.id === active)
    const next =
      event.key === 'ArrowRight'
        ? (index + 1) % tabs.length
        : event.key === 'ArrowLeft'
          ? (index - 1 + tabs.length) % tabs.length
          : event.key === 'Home'
            ? 0
            : event.key === 'End'
              ? tabs.length - 1
              : null
    if (next === null) return
    event.preventDefault()
    const id = tabs[next].id
    setActive(id)
    tabRefs.current[id]?.focus()
  }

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
            ref={(element) => {
              tabRefs.current[id] = element
            }}
            id={`pestana-${id}`}
            type="button"
            role="tab"
            aria-selected={active === id}
            aria-controls={`panel-${id}`}
            tabIndex={active === id ? 0 : -1}
            onClick={() => setActive(id)}
            onKeyDown={onTabKeyDown}
            className={cn(
              'inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors',
              active === id
                ? 'bg-background text-primary shadow-sm'
                : 'text-muted-foreground hover:text-foreground',
            )}
          >
            <Icon aria-hidden="true" className="size-4" />
            {label}
          </button>
        ))}
      </div>

      {active === 'libros' && (
        <div id="panel-libros" role="tabpanel" aria-labelledby="pestana-libros" tabIndex={0}>
          {books.length > 0 ? (
            <div className="mt-10 grid grid-cols-2 gap-6 md:grid-cols-3">
              {books.map((book) => (
                <PublicationCard key={book.id} book={book} />
              ))}
            </div>
          ) : (
            <EmptyState>Aún no hay libros publicados.</EmptyState>
          )}
        </div>
      )}

      {active === 'articulos' && (
        <div
          id="panel-articulos"
          role="tabpanel"
          aria-labelledby="pestana-articulos"
          tabIndex={0}
        >
          {articles.length === 0 ? (
            <EmptyState>Aún no hay artículos ni memorias publicados.</EmptyState>
          ) : (
            <>
              <SearchInput
                value={articleQuery}
                onChange={(value) => {
                  setArticleQuery(value)
                  setArticlesPage(1)
                }}
                placeholder="Buscar por título, autor o publicación…"
                label="Buscar artículos y memorias"
                className="mt-8 max-w-md"
              />
              {filteredArticles.length === 0 ? (
                <EmptyState>
                  No se encontraron artículos ni memorias para «{articleQuery.trim()}».
                </EmptyState>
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
                          <FileText aria-hidden="true" className="size-6" />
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
                            {...(isExternal(article.url)
                              ? { target: '_blank', rel: 'noopener noreferrer' }
                              : {})}
                            className="inline-flex shrink-0 items-center gap-1 pt-1 text-sm font-semibold text-primary hover:text-accent-text"
                          >
                            Leer
                            <span className="sr-only">: {article.title}</span>
                            <ArrowUpRight aria-hidden="true" className="size-4" />
                            {isExternal(article.url) && (
                              <span className="sr-only">(se abre en una pestaña nueva)</span>
                            )}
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
            </>
          )}
        </div>
      )}
    </div>
  )
}
