import { SiteNavbar } from '@/components/site-navbar'
import { SiteFooter } from '@/components/site-footer'
import { NewsBrowser } from '@/components/news/news-browser'
import { newsItems } from '@/lib/site-data'

export const metadata = { title: 'Noticias y Eventos — REDIPAZ' }

export default function Page() {
  return (
    <>
      <SiteNavbar />
      <main>
        <header className="bg-primary text-primary-foreground">
          <div className="mx-auto max-w-6xl px-4 py-16 md:py-20">
            <p className="text-sm font-semibold uppercase tracking-widest text-accent">
              Actualidad
            </p>
            <h1 className="mt-3 max-w-3xl font-serif text-4xl leading-tight text-balance md:text-5xl">
              Noticias y eventos
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-primary-foreground/80 md:text-lg">
              Cátedras, talleres, seminarios y novedades de las universidades que integran la red.
              Filtra por año o por tipo para encontrar lo que buscas.
            </p>
          </div>
        </header>

        <section className="mx-auto max-w-6xl px-4 py-14 md:py-20">
          <NewsBrowser items={newsItems} />
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
