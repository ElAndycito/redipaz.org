import { getAliados } from '@/lib/notion'
import { siteInfo, stats, type Stat } from '@/lib/site-data'

export async function StatsBand() {
  const aliados = await getAliados()

  // El sitio se reconstruye cada 6 horas, así que la cifra cambia sola el
  // 1 de enero.
  function valueOf(stat: Stat) {
    if (stat.source === 'aliados') return aliados.length
    if (stat.source === 'trayectoria') return new Date().getFullYear() - siteInfo.foundedYear
    return stat.value
  }

  return (
    <section className="border-y border-border bg-secondary/50">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-4 py-20 sm:px-6 lg:grid-cols-4 lg:px-8">
        {stats.map((stat) => (
          <div key={stat.label} className="text-center">
            <div className="font-serif text-4xl font-bold text-primary sm:text-5xl">
              {valueOf(stat)}
            </div>
            <div className="mt-1 text-sm font-medium text-muted-foreground">
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
