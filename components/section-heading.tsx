import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

type SectionHeadingProps = {
  // id del título, para enlazarlo con aria-labelledby.
  id?: string
  eyebrow?: string
  title: string
  description?: string
  link?: { label: string; href: string }
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  link,
}: SectionHeadingProps) {
  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        {eyebrow ? (
          <span className="text-sm font-semibold uppercase tracking-widest text-accent-text">
            {eyebrow}
          </span>
        ) : null}
        <h2 id={id} className="mt-2 font-serif text-3xl font-bold tracking-tight text-foreground text-balance sm:text-4xl">
          {title}
        </h2>
        {description ? (
          <p className="mt-3 text-base leading-relaxed text-muted-foreground text-pretty">
            {description}
          </p>
        ) : null}
      </div>

      {link ? (
        <Link
          href={link.href}
          className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-primary hover:text-accent-text"
        >
          {link.label}
          <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
      ) : null}
    </div>
  )
}
