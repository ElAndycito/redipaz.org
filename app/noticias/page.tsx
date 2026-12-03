import { PageHeading } from '@/components/page-heading'
import { NewsBrowser } from '@/components/news/news-browser'
import { getNoticias } from '@/lib/notion'
import { shareDescription } from '@/lib/seo'

export const metadata = {
  title: 'Noticias y Eventos — REDIPAZ',
  description:
    'Cátedras, talleres, congresos y noticias de la Red Interuniversitaria por la Paz. Filtra por año y por tipo de actividad.',
}

export default async function NoticiasPage() {
  // Las tarjetas muestran 3 líneas del resumen: al navegador se le manda solo
  // el comienzo de cada uno, no el texto completo de todas las noticias.
  const items = (await getNoticias()).map((item) => ({
    ...item,
    excerpt: shareDescription(item.excerpt, 240),
  }))
  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
      <PageHeading
        eyebrow="Actualidad"
        title="Noticias y eventos"
        description="Cátedras, talleres, congresos y convocatorias que reúnen a la comunidad universitaria en torno a la paz y la memoria."
      />

      <div className="mt-12">
        <NewsBrowser items={items} />
      </div>
    </section>
  )
}
