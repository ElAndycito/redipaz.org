'use client'

import { Search } from 'lucide-react'
import { cn } from '@/lib/utils'

// Campo de búsqueda con lupa, usado en Producción, Repositorio y Multimedia.
// text-base en móvil: con menos de 16 px, Safari de iPhone hace zoom al enfocar.
export function SearchInput({
  value,
  onChange,
  placeholder,
  label,
  className,
}: {
  value: string
  onChange: (value: string) => void
  placeholder: string
  label: string
  className?: string
}) {
  return (
    <div className={cn('relative', className)}>
      <Search
        aria-hidden="true"
        className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
      />
      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        aria-label={label}
        className="w-full rounded-lg border border-border bg-card py-2.5 pl-10 pr-4 text-base text-foreground placeholder:text-muted-foreground focus:border-primary sm:text-sm"
      />
    </div>
  )
}
