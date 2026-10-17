import { ProductionTabs } from '@/components/production/production-tabs'
import { getProduccion } from '@/lib/notion'

export const metadata = {
  title: 'Producción Académica — REDIPAZ',
  description:
    'Libros, cátedras, ponencias, artículos y memorias producidos por la Red Interuniversitaria por la Paz y sus universidades aliadas.',
}

export default async function ProduccionPage() {
  const { books, talks, articles } = await getProduccion()
  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <span className="text-sm font-semibold uppercase tracking-widest text-accent">
          Producción académica
        </span>
        <h1 className="mt-2 font-serif text-4xl font-bold tracking-tight text-foreground text-balance sm:text-5xl">
          Conocimiento abierto para la paz
        </h1>
        <p className="mt-3 text-base leading-relaxed text-muted-foreground text-pretty">
          Libros, cátedras, ponencias y artículos resultado de la investigación
          colaborativa de las universidades que integran la red.
        </p>
      </div>

      <div className="mt-12">
        <ProductionTabs books={books} talks={talks} articles={articles} />
      </div>
    </section>
  )
}
