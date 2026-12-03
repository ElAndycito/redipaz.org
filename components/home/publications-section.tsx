import { PublicationCard } from '@/components/cards/publication-card'
import { SectionHeading } from '@/components/section-heading'
import { getProduccion } from '@/lib/notion'

export async function PublicationsSection() {
  const { books } = await getProduccion()
  const recent = books.slice(0, 3)

  if (recent.length === 0) return null

  return (
    <section className="bg-muted/40">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Producción académica"
          title="Publicaciones recientes"
          description="Libros y obras colectivas de libre acceso, resultado de la investigación de nuestras universidades aliadas."
          link={{ label: 'Ver todos los libros', href: '/produccion' }}
        />

        <div className="mt-10 grid grid-cols-2 gap-6 md:grid-cols-3">
          {recent.map((book) => (
            <PublicationCard key={book.id} book={book} />
          ))}
        </div>
      </div>
    </section>
  )
}
