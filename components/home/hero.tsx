import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { siteInfo } from '@/lib/site-data'

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-primary text-primary-foreground">
      <div className="absolute inset-0">
        <Image
          src="/images/hero-redipaz.jpg"
          alt="Auditorio lleno durante el XIV Congreso Latinoamericano de Investigación para la Paz (CLAIP)"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/90 to-primary/50" />
      </div>

      <div className="relative mx-auto flex max-w-6xl flex-col items-start gap-6 px-4 py-24 sm:px-6 md:py-32 lg:px-8">
        <span className="rounded-full border border-primary-foreground/25 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary-foreground/85">
          {siteInfo.fullName}
        </span>

        <h1 className="max-w-3xl font-serif text-4xl font-bold leading-tight tracking-tight text-balance sm:text-5xl md:text-6xl">
          Universidades unidas por la paz y la memoria
        </h1>

        <p className="max-w-2xl text-lg leading-relaxed text-primary-foreground/80 text-pretty">
          {siteInfo.mission}
        </p>

        <div className="mt-2 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/quienes-somos"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-accent px-6 text-base font-semibold text-accent-foreground transition-colors hover:bg-accent/90"
          >
            Conócenos
            <ArrowRight className="size-5" />
          </Link>
          <Link
            href="/noticias"
            className="inline-flex h-12 items-center justify-center rounded-lg border border-primary-foreground/30 px-6 text-base font-semibold text-primary-foreground transition-colors hover:bg-primary-foreground/10"
          >
            Ver eventos
          </Link>
        </div>
      </div>
    </section>
  )
}
