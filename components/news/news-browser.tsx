'use client'

import { useMemo, useState } from 'react'
import { ChevronLeft, ChevronRight, SearchX } from 'lucide-react'
import { EventCard } from '@/components/cards/event-card'
import { newsTypeLabels, type NewsItem, type NewsType } from '@/lib/site-data'
import { cn } from '@/lib/utils'

const PAGE_SIZE = 6

const typeFilters: { value: NewsType | 'todos'; label: string }[] = [
  { value: 'todos', label: 'Todos' },
  { value: 'proximo-evento', label: newsTypeLabels['proximo-evento'] },
  { value: 'evento-pasado', label: newsTypeLabels['evento-pasado'] },
  { value: 'noticia', label: newsTypeLabels.noticia },
]

export function NewsBrowser({ items }: { items: NewsItem[] }) {
  const [type, setType] = useState<NewsType | 'todos'>('todos')
  const [year, setYear] = useState<string>('todos')
  const [page, setPage] = useState(1)

  const years = useMemo(
    () =>
      [...new Set(items.map((item) => item.date.slice(0, 4)))].sort((a, b) =>
        b.localeCompare(a),
      ),
    [items],
  )

  const filtered = useMemo(() => {
    return items
      .filter((item) => (type === 'todos' ? true : item.type === type))
      .filter((item) => (year === 'todos' ? true : item.date.startsWith(year)))
      .sort((a, b) => b.date.localeCompare(a.date))
  }, [items, type, year])

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const currentPage = Math.min(page, pageCount)
  const visible = filtered.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  )

  function updateFilters(next: () => void) {
    next()
    setPage(1)
  }

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por tipo">
          {typeFilters.map((filter) => (
            <button
              key={filter.value}
              type="button"
              onClick={() => updateFilters(() => setType(filter.value))}
              aria-pressed={type === filter.value}
              className={cn(
                'rounded-full border px-4 py-1.5 text-sm font-medium transition-colors',
                type === filter.value
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-border bg-card text-muted-foreground hover:border-accent hover:text-foreground',
              )}
            >
              {filter.label}
            </button>
          ))}
        </div>

        <label className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
          Año
          <select
            value={year}
            onChange={(e) => updateFilters(() => setYear(e.target.value))}
            className="rounded-lg border border-border bg-card px-3 py-2 text-sm font-medium text-foreground"
          >
            <option value="todos">Todos</option>
            {years.map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
        </label>
      </div>

      {visible.length > 0 ? (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((item) => (
            <EventCard key={item.id} item={item} />
          ))}
        </div>
      ) : (
        <div className="mt-10 flex flex-col items-center gap-3 rounded-xl border border-dashed border-border py-16 text-center">
          <SearchX className="size-8 text-muted-foreground" />
          <p className="text-sm text-muted-foreground">
            No hay resultados para los filtros seleccionados.
          </p>
        </div>
      )}

      {pageCount > 1 && (
        <nav
          className="mt-12 flex items-center justify-center gap-2"
          aria-label="Paginación de noticias"
        >
          <button
            type="button"
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            aria-label="Página anterior"
            className="inline-flex size-9 items-center justify-center rounded-lg border border-border bg-card text-foreground transition-colors hover:border-accent disabled:pointer-events-none disabled:opacity-40"
          >
            <ChevronLeft className="size-4" />
          </button>
          {Array.from({ length: pageCount }, (_, i) => i + 1).map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => setPage(n)}
              aria-current={n === currentPage ? 'page' : undefined}
              className={cn(
                'inline-flex size-9 items-center justify-center rounded-lg border text-sm font-medium transition-colors',
                n === currentPage
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-border bg-card text-foreground hover:border-accent',
              )}
            >
              {n}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setPage((p) => Math.min(pageCount, p + 1))}
            disabled={currentPage === pageCount}
            aria-label="Página siguiente"
            className="inline-flex size-9 items-center justify-center rounded-lg border border-border bg-card text-foreground transition-colors hover:border-accent disabled:pointer-events-none disabled:opacity-40"
          >
            <ChevronRight className="size-4" />
          </button>
        </nav>
      )}
    </div>
  )
}
