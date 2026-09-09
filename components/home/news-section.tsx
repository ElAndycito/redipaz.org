import { EventCard } from '@/components/cards/event-card'
import { SectionHeading } from '@/components/section-heading'
import { newsItems } from '@/lib/site-data'

export function NewsSection() {
  const items = newsItems.slice(0, 3)

  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Actualidad"
        title="Noticias y eventos"
        description="Cátedras, talleres y encuentros que reúnen a la comunidad universitaria en torno a la paz y la memoria."
        link={{ label: 'Ver todo', href: '/noticias' }}
      />

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <EventCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  )
}
