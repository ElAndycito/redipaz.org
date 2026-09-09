import { aboutIntro } from '@/lib/site-data'

export function AboutIntro() {
  return (
    <section className="bg-primary text-primary-foreground">
      <div className="mx-auto flex max-w-4xl flex-col items-start gap-6 px-4 py-20 sm:px-6 md:py-28 lg:px-8">
        <span className="rounded-full border border-primary-foreground/25 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary-foreground/85">
          {aboutIntro.eyebrow}
        </span>
        <h1 className="font-serif text-4xl font-bold leading-tight tracking-tight text-balance sm:text-5xl">
          {aboutIntro.title}
        </h1>
        <p className="max-w-2xl text-lg leading-relaxed text-primary-foreground/80 text-pretty">
          {aboutIntro.lead}
        </p>
      </div>
    </section>
  )
}
