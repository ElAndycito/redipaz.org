import { stats } from '@/lib/site-data'

export function StatsBand() {
  return (
    <section className="border-y border-border bg-secondary/50">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-4 py-20 sm:px-6 lg:grid-cols-4 lg:px-8">
        {stats.map((stat) => (
          <div key={stat.label} className="text-center">
            <div className="font-serif text-4xl font-bold text-primary sm:text-5xl">
              {stat.value}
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
