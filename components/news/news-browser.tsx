'use client'

import { useMemo, useState } from 'react'
import { SearchX } from 'lucide-react'
import { EventCard } from '@/components/cards/event-card'
import { Pagination } from '@/components/pagination'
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
      [
        ...new Set(
          items.map((item) => item.date.slice(0, 4)).filter((y) => y !== ''),
        ),
      ].sort((a, b) => b.localeCompare(a)),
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

      <Pagination
        page={currentPage}
        pageCount={pageCount}
        onPageChange={setPage}
        ariaLabel="Paginación de noticias"
        className="mt-8"
      />

      {visible.length > 0 ? (
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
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
    </div>
  )
}
