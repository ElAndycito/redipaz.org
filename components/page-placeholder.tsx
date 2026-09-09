import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { SiteNavbar } from '@/components/site-navbar'
import { SiteFooter } from '@/components/site-footer'

export function PagePlaceholder({
  title,
  description,
}: {
  title: string
  description: string
}) {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteNavbar />
      <main className="flex-1">
        <section className="mx-auto flex max-w-3xl flex-col items-start gap-5 px-4 py-24 sm:px-6 md:py-32 lg:px-8">
          <span className="rounded-full bg-secondary px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary">
            En construcción
          </span>
          <h1 className="font-serif text-4xl font-bold tracking-tight text-foreground text-balance sm:text-5xl">
            {title}
          </h1>
          <p className="text-lg leading-relaxed text-muted-foreground text-pretty">
            {description}
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-accent"
          >
            <ArrowLeft className="size-4" />
            Volver al inicio
          </Link>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
