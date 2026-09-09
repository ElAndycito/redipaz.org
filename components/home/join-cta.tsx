import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export function JoinCta() {
  return (
    <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6 lg:px-8">
      <div className="flex flex-col items-start gap-6 rounded-2xl bg-primary px-8 py-14 text-primary-foreground md:flex-row md:items-center md:justify-between md:px-14">
        <div className="max-w-2xl">
          <h2 className="font-serif text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Súmate a la red
          </h2>
          <p className="mt-3 text-base leading-relaxed text-primary-foreground/80 text-pretty">
            ¿Eres docente, investigador o estudiante interesado en la paz y la memoria? Escríbenos y forma parte de la comunidad.
          </p>
        </div>
        <Link
          href="/contacto"
          className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-lg bg-accent px-6 text-base font-semibold text-accent-foreground transition-colors hover:bg-accent/90"
        >
          Contáctanos
          <ArrowRight className="size-5" />
        </Link>
      </div>
    </section>
  )
}
