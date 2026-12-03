import type { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

// Recuadro punteado para listas vacías o búsquedas sin resultados.
export function EmptyState({
  children,
  icon: Icon,
  className,
}: {
  children: React.ReactNode
  icon?: LucideIcon
  className?: string
}) {
  return (
    <div
      className={cn(
        'mt-10 flex flex-col items-center gap-3 rounded-xl border border-dashed border-border px-6 py-16 text-center',
        className,
      )}
    >
      {Icon ? <Icon aria-hidden="true" className="size-8 text-muted-foreground" /> : null}
      <p className="text-sm text-muted-foreground">{children}</p>
    </div>
  )
}
