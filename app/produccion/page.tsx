import { PageHeading } from '@/components/page-heading'
import { ProductionTabs } from '@/components/production/production-tabs'
import { getProduccion } from '@/lib/notion'

export const metadata = {
  title: 'Producción Académica — REDIPAZ',
  description:
    'Libros, artículos y memorias producidos por la Red Interuniversitaria por la Paz y sus universidades aliadas.',
}

export default async function ProduccionPage() {
  const { books, articles } = await getProduccion()
  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
      <PageHeading
        eyebrow="Producción académica"
        title="Conocimiento abierto para la paz"
        description="Libros, artículos y memorias resultado de la investigación colaborativa de las universidades que integran la red."
      />

      <div className="mt-12">
        <ProductionTabs books={books} articles={articles} />
      </div>
    </section>
  )
}
