'use client'

import { useMemo, useState } from 'react'
import { ChevronLeft, ChevronRight, SlidersHorizontal } from 'lucide-react'
import { EventCard } from '@/components/cards/event-card'
import { newsTypeLabels, type NewsItem, type NewsType } from '@/lib/site-data'
import { cn } from '@/lib/utils'

const PAGE_SIZE = 6

type TypeFilter = NewsType | 'todos'
type YearFilter = string // 'todos' or a year string

export function NewsBrowser({ items }: { items: NewsItem[] }) {
  const [year, setYear] = useState<YearFilter>('todos')
  const [type, setType] = useState<TypeFilter>('todos')
  const [page, setPage] = useState(1)

  const years = useMemo(() => {
    const set = new Set(items.map((item) => new Date(item.date).getFullYear().toString()))
    return Array.from(set).sort((a, b) => Number(b) - Number(a))
  }, [items])

  const filtered = useMemo(() => {
    return items
      .filter((item) => year === 'todos' || new Date(item.date).getFullYear().toString() === year)
      .filter((item) => type === 'todos' || item.type === type)
      .sort((a, b) => (a.date < b.date ? 1 : -1))
  }, [items, year, type])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const currentPage = Math.min(page, totalPages)
  const start = (currentPage - 1) * PAGE_SIZE
  const visible = filtered.slice(start, start + PAGE_SIZE)

  function updateYear(value: YearFilter) {
    setYear(value)
    setPage(1)
  }

  function updateType(value: TypeFilter) {
    setType(value)
    setPage(1)
  }

  const typeOptions: { value: TypeFilter; label: string }[] = [
    { value: 'todos', label: 'Todos' },
    { value: 'proximo-evento', label: newsTypeLabels['proximo-evento'] },
    { value: 'evento-pasado', label: newsTypeLabels['evento-pasado'] },
    { value: 'noticia', label: newsTypeLabels.noticia },
  ]

  return (
    <div className="flex flex-col gap-8">
      {/* Filters */}
      <div className="flex flex-col gap-5 rounded-xl border border-border bg-card p-5 md:flex-row md:items-end md:justify-between">
        <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
          <SlidersHorizontal className="size-4 text-accent" />
          Filtrar
        </div>

        <div className="flex flex-col gap-5 md:flex-row md:items-end md:gap-8">
          {/* Year dropdown */}
          <div className="flex flex-col gap-2">
            <label
              htmlFor="year-filter"
              className="text-xs font-medium uppercase tracking-wide text-muted-foreground"
            >
              Año
            </label>
            <select
              id="year-filter"
              value={year}
              onChange={(event) => updateYear(event.target.value)}
              className="h-10 min-w-32 rounded-md border border-border bg-background px-3 text-sm text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <option value="todos">Todos los años</option>
              {years.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
          </div>

          {/* Type toggle group */}
          <div className="flex flex-col gap-2">
            <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Tipo
            </span>
            <div className="flex flex-wrap gap-2">
              {typeOptions.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => updateType(option.value)}
                  aria-pressed={type === option.value}
                  className={cn(
                    'rounded-full border px-4 py-1.5 text-sm font-medium transition-colors',
                    type === option.value
                      ? 'border-primary bg-primary text-primary-foreground'
                      : 'border-border bg-background text-muted-foreground hover:border-primary hover:text-foreground',
                  )}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Results count */}
      <p className="text-sm text-muted-foreground">
        {filtered.length === 0
          ? 'No hay resultados para los filtros seleccionados.'
          : `${filtered.length} ${filtered.length === 1 ? 'resultado' : 'resultados'}`}
      </p>

      {/* Grid */}
      {visible.length > 0 && (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((item) => (
            <EventCard key={item.id} item={item} />
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <nav
          className="flex items-center justify-center gap-2 pt-2"
          aria-label="Paginación de noticias"
        >
          <button
            type="button"
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="inline-flex h-10 items-center gap-1 rounded-md border border-border bg-background px-3 text-sm font-medium text-foreground transition-colors hover:border-primary disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronLeft className="size-4" />
            Anterior
          </button>

          <div className="flex items-center gap-1">
            {Array.from({ length: totalPages }, (_, index) => index + 1).map((pageNumber) => (
              <button
                key={pageNumber}
                type="button"
                onClick={() => setPage(pageNumber)}
                aria-current={pageNumber === currentPage ? 'page' : undefined}
                className={cn(
                  'inline-flex size-10 items-center justify-center rounded-md border text-sm font-medium transition-colors',
                  pageNumber === currentPage
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'border-border bg-background text-muted-foreground hover:border-primary hover:text-foreground',
                )}
              >
                {pageNumber}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
            className="inline-flex h-10 items-center gap-1 rounded-md border border-border bg-background px-3 text-sm font-medium text-foreground transition-colors hover:border-primary disabled:cursor-not-allowed disabled:opacity-40"
          >
            Siguiente
            <ChevronRight className="size-4" />
          </button>
        </nav>
      )}
    </div>
  )
}
