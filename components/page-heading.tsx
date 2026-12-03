import { cn } from '@/lib/utils'

type PageHeadingProps = {
  eyebrow: string
  title: string
  description?: React.ReactNode
  className?: string
}

// Encabezado de cada página: etiqueta, H1 y descripción. Es la versión H1 de
// SectionHeading (que usa H2 dentro de una página).
export function PageHeading({ eyebrow, title, description, className }: PageHeadingProps) {
  return (
    <div className={cn('max-w-2xl', className)}>
      <span className="text-sm font-semibold uppercase tracking-widest text-accent-text">
        {eyebrow}
      </span>
      <h1 className="mt-2 font-serif text-4xl font-bold tracking-tight text-foreground text-balance sm:text-5xl">
        {title}
      </h1>
      {description ? (
        <p className="mt-3 text-base leading-relaxed text-muted-foreground text-pretty">
          {description}
        </p>
      ) : null}
    </div>
  )
}
