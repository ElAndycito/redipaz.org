import { SiteNavbar } from '@/components/site-navbar'
import { SiteFooter } from '@/components/site-footer'
import { AcademicTabs } from '@/components/academic/academic-tabs'

export const metadata = { title: 'Producción Académica — REDIPAZ' }

export default function Page() {
  return (
    <>
      <SiteNavbar />
      <main>
        <header className="bg-primary text-primary-foreground">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-20 lg:px-8">
            <p className="text-sm font-semibold uppercase tracking-wider text-accent">
              Producción académica
            </p>
            <h1 className="mt-2 max-w-3xl font-serif text-4xl leading-tight text-balance md:text-5xl">
              Libros, cátedras y artículos de la red
            </h1>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-primary-foreground/80 text-pretty">
              Reunimos la producción intelectual de las universidades aliadas: publicaciones en
              acceso abierto, materiales de cátedras y ponencias, y artículos y memorias de
              nuestros encuentros.
            </p>
          </div>
        </header>

        <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
          <AcademicTabs />
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
