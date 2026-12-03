import { Compass, Target } from 'lucide-react'
import { mission, vision } from '@/lib/site-data'

export function MissionVision() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="grid gap-6 md:grid-cols-2">
        <article className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-8">
          <span className="flex size-12 items-center justify-center rounded-full bg-secondary text-primary">
            <Target className="size-6" />
          </span>
          <h2 className="font-serif text-2xl font-bold tracking-tight text-foreground">
            {mission.title}
          </h2>
          <p className="text-base leading-relaxed text-muted-foreground text-pretty whitespace-pre-line text-justify hyphens-auto">
            {mission.body}
          </p>
        </article>

        <article className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-8">
          <span className="flex size-12 items-center justify-center rounded-full bg-secondary text-primary">
            <Compass className="size-6" />
          </span>
          <h2 className="font-serif text-2xl font-bold tracking-tight text-foreground">
            {vision.title}
          </h2>
          <p className="text-base leading-relaxed text-muted-foreground text-pretty whitespace-pre-line text-justify hyphens-auto">
            {vision.body}
          </p>
        </article>
      </div>
    </section>
  )
}
