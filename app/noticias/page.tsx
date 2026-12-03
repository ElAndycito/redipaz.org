import { NewsBrowser } from '@/components/news/news-browser'
import { getNoticias } from '@/lib/notion'

export const metadata = {
  title: 'Noticias y Eventos — REDIPAZ',
  description:
    'Cátedras, talleres, congresos y noticias de la Red Interuniversitaria por la Paz. Filtra por año y por tipo de actividad.',
}

export default async function NoticiasPage() {
  const items = await getNoticias()
  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <span className="text-sm font-semibold uppercase tracking-widest text-accent-text">
          Actualidad
        </span>
        <h1 className="mt-2 font-serif text-4xl font-bold tracking-tight text-foreground text-balance sm:text-5xl">
          Noticias y eventos
        </h1>
        <p className="mt-3 text-base leading-relaxed text-muted-foreground text-pretty">
          Cátedras, talleres, congresos y convocatorias que reúnen a la comunidad
          universitaria en torno a la paz y la memoria.
        </p>
      </div>

      <div className="mt-12">
        <NewsBrowser items={items} />
      </div>
    </section>
  )
}
