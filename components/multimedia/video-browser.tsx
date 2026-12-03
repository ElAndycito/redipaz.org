'use client'

import { useState } from 'react'
import { ChevronDown, Plus, Search } from 'lucide-react'
import { VideoEmbed } from '@/components/multimedia/video-embed'
import type { Video } from '@/lib/site-data'

const normalize = (value: string) =>
  value
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()

const TODAS = 'todas'

// Videos visibles por sección: pocos al ver todas las secciones (la página
// tenía más de 260 videos de una vez), más al elegir una sola. Cada clic en
// «Ver más» suma STEP (múltiplo de 2, por las dos columnas).
const INITIAL_ALL = 4
const INITIAL_ONE = 12
const STEP = 6

// Id estable para enlazar cada sección con su título (aria-labelledby).
const slug = (value: string) =>
  normalize(value)
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

export function VideoBrowser({ videos }: { videos: Video[] }) {
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState<string>(TODAS)
  // Cuántos videos se ven en cada sección; se reinicia al buscar o filtrar.
  const [shown, setShown] = useState<Record<string, number>>({})
  const initial = selected === TODAS ? INITIAL_ALL : INITIAL_ONE

  // Orden estable para el desplegable: más videos primero, «Otros» al final.
  const allCategories = [...new Set(videos.map((v) => v.category))].sort((a, b) => {
    if (a === 'Otros') return 1
    if (b === 'Otros') return -1
    return (
      videos.filter((v) => v.category === b).length -
      videos.filter((v) => v.category === a).length
    )
  })

  const q = normalize(query.trim())
  const filtered = videos.filter((video) => {
    if (selected !== TODAS && video.category !== selected) return false
    if (!q) return true
    return normalize(`${video.title} ${video.description} ${video.category}`).includes(q)
  })

  const categories = allCategories.filter((c) =>
    filtered.some((v) => v.category === c),
  )

  return (
    <div>
      <div className="mt-10 flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1 sm:max-w-md">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value)
              setShown({})
            }}
            placeholder="Buscar videos por título, descripción o sección…"
            aria-label="Buscar videos"
            className="w-full rounded-lg border border-border bg-card py-2.5 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary"
          />
        </div>
        <div className="relative sm:w-64">
          <select
            value={selected}
            onChange={(event) => {
              setSelected(event.target.value)
              setShown({})
            }}
            aria-label="Filtrar por sección"
            className="w-full appearance-none rounded-lg border border-border bg-card py-2.5 pl-4 pr-10 text-sm text-foreground focus:border-primary"
          >
            <option value={TODAS}>Todas las secciones</option>
            {allCategories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        </div>
      </div>

      {videos.length === 0 && (
        <p className="mt-14 rounded-xl border border-dashed border-border py-16 text-center text-sm text-muted-foreground">
          Aún no hay videos publicados. Vuelve pronto.
        </p>
      )}

      {videos.length > 0 && filtered.length === 0 && (
        <p className="mt-10 rounded-xl border border-dashed border-border py-16 text-center text-sm text-muted-foreground">
          No se encontraron videos
          {selected !== TODAS && ` en «${selected}»`}
          {q && ` para «${query.trim()}»`}.
        </p>
      )}

      {categories.map((category) => {
        const categoryVideos = filtered.filter((v) => v.category === category)
        const limit = shown[category] ?? initial
        const visible = categoryVideos.slice(0, limit)
        const remaining = categoryVideos.length - visible.length
        return (
          <section key={category} className="mt-14" aria-labelledby={`seccion-${slug(category)}`}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3
                id={`seccion-${slug(category)}`}
                className="font-serif text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
              >
                {category}
              </h3>
              <p className="text-sm text-muted-foreground" aria-live="polite">
                {visible.length < categoryVideos.length
                  ? `Mostrando ${visible.length} de ${categoryVideos.length} videos`
                  : `${categoryVideos.length} ${categoryVideos.length === 1 ? 'video' : 'videos'}`}
              </p>
            </div>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {visible.map((video) => (
                <article
                  key={video.id}
                  className="flex flex-col overflow-hidden rounded-xl border border-border bg-card"
                >
                  <VideoEmbed youtubeId={video.youtubeId} title={video.title} />
                  <div className="flex flex-col gap-2 p-5">
                    <h4 className="font-serif text-lg leading-snug text-foreground text-balance">
                      {video.title}
                    </h4>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {video.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
            {remaining > 0 && (
              <div className="mt-8 flex justify-center">
                <button
                  type="button"
                  onClick={() =>
                    setShown((current) => ({ ...current, [category]: limit + STEP }))
                  }
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-border bg-card px-5 text-sm font-semibold text-primary transition-colors hover:border-accent"
                >
                  <Plus aria-hidden="true" className="size-4" />
                  Ver más videos de «{category}»
                  <span className="font-normal text-muted-foreground">
                    ({remaining} {remaining === 1 ? 'restante' : 'restantes'})
                  </span>
                </button>
              </div>
            )}
          </section>
        )
      })}
    </div>
  )
}
