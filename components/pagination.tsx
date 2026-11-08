import { ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'

// Con muchas páginas mostramos solo la primera, la última y las vecinas de la
// actual (1 … 4 5 6 … 47) para que la barra quepa en pantallas de móvil.
function pageItems(page: number, pageCount: number): (number | 'gap')[] {
  if (pageCount <= 7) return Array.from({ length: pageCount }, (_, i) => i + 1)

  const shown = [...new Set([1, page - 1, page, page + 1, pageCount])]
    .filter((n) => n >= 1 && n <= pageCount)
    .sort((a, b) => a - b)

  const items: (number | 'gap')[] = []
  shown.forEach((n, i) => {
    const prev = shown[i - 1]
    if (prev !== undefined && n - prev === 2) items.push(prev + 1)
    else if (prev !== undefined && n - prev > 2) items.push('gap')
    items.push(n)
  })
  return items
}

const buttonBase =
  'inline-flex size-8 items-center justify-center rounded-lg border text-sm font-medium transition-colors sm:size-9'

export function Pagination({
  page,
  pageCount,
  onPageChange,
  ariaLabel,
  className,
}: {
  page: number
  pageCount: number
  onPageChange: (page: number) => void
  ariaLabel: string
  className?: string
}) {
  if (pageCount <= 1) return null

  return (
    <nav
      className={cn('flex flex-wrap items-center justify-center gap-1 sm:gap-2', className)}
      aria-label={ariaLabel}
    >
      <button
        type="button"
        onClick={() => onPageChange(page - 1)}
        disabled={page === 1}
        aria-label="Página anterior"
        className={cn(
          buttonBase,
          'border-border bg-card text-foreground hover:border-accent disabled:pointer-events-none disabled:opacity-40',
        )}
      >
        <ChevronLeft className="size-4" />
      </button>
      {pageItems(page, pageCount).map((item, i) =>
        item === 'gap' ? (
          <span
            key={`gap-${i}`}
            aria-hidden="true"
            className="inline-flex size-8 items-center justify-center text-sm text-muted-foreground sm:size-9"
          >
            …
          </span>
        ) : (
          <button
            key={item}
            type="button"
            onClick={() => onPageChange(item)}
            aria-current={item === page ? 'page' : undefined}
            aria-label={`Página ${item}`}
            className={cn(
              buttonBase,
              item === page
                ? 'border-primary bg-primary text-primary-foreground'
                : 'border-border bg-card text-foreground hover:border-accent',
            )}
          >
            {item}
          </button>
        ),
      )}
      <button
        type="button"
        onClick={() => onPageChange(page + 1)}
        disabled={page === pageCount}
        aria-label="Página siguiente"
        className={cn(
          buttonBase,
          'border-border bg-card text-foreground hover:border-accent disabled:pointer-events-none disabled:opacity-40',
        )}
      >
        <ChevronRight className="size-4" />
      </button>
    </nav>
  )
}
