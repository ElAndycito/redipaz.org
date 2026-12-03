import { newsTypeLabels, type NewsType } from '@/lib/site-data'
import { cn } from '@/lib/utils'

// Etiqueta del tipo de noticia, igual en la tarjeta y en el detalle.
const typeStyles: Record<NewsType, string> = {
  'proximo-evento': 'bg-accent text-accent-foreground',
  'evento-pasado': 'bg-secondary text-secondary-foreground',
  noticia: 'bg-primary text-primary-foreground',
}

export function NewsTypeBadge({ type, className }: { type: NewsType; className?: string }) {
  return (
    <span
      className={cn(
        'rounded-full px-3 py-1 text-xs font-semibold tracking-wide',
        typeStyles[type],
        className,
      )}
    >
      {newsTypeLabels[type]}
    </span>
  )
}
