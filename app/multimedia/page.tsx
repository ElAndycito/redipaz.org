import { KavilandoAlliance } from '@/components/multimedia/kavilando-alliance'
import { VideoBrowser } from '@/components/multimedia/video-browser'
import { getMultimedia } from '@/lib/notion'

export const metadata = {
  title: 'Multimedia — REDIPAZ',
  description:
    'Videos de cátedras, documentales y entrevistas, junto con los episodios del pódcast de la Red Interuniversitaria por la Paz.',
}

export default async function MultimediaPage() {
  const { videos, spotifyEmbeds } = await getMultimedia()

  return (
    <>
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-sm font-semibold uppercase tracking-widest text-accent-text">
            Multimedia
          </span>
          <h1 className="mt-2 font-serif text-4xl font-bold tracking-tight text-foreground text-balance sm:text-5xl">
            Videos y pódcast de la red
          </h1>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground text-pretty">
            Cátedras, documentales y entrevistas producidos por los nodos de la
            red, y los episodios de nuestro pódcast sobre paz y memoria.
          </p>
        </div>

        <KavilandoAlliance />

        <div className="mt-20 max-w-2xl">
          <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground text-balance sm:text-4xl">
            Archivo audiovisual de la red
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground text-pretty">
            Cátedras, foros y conversatorios de la red, organizados por secciones.
          </p>
        </div>

        <VideoBrowser videos={videos} />
      </section>

      {spotifyEmbeds.length > 0 && (
        <section className="bg-muted/40">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <span className="text-sm font-semibold uppercase tracking-widest text-accent-text">
                Pódcast
              </span>
              <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-foreground text-balance sm:text-4xl">
                Escucha REDIPAZ en Spotify
              </h2>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground text-pretty">
                Conversaciones con investigadores, estudiantes y comunidades sobre
                la construcción de paz desde la universidad.
              </p>
            </div>

            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              {spotifyEmbeds.map((episode) => (
                <article
                  key={episode.id}
                  className="flex flex-col gap-4 rounded-xl border border-border bg-card p-5"
                >
                  <div>
                    <h3 className="font-serif text-lg leading-snug text-foreground text-balance">
                      {episode.title}
                    </h3>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-accent-text">
                      {episode.show}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {episode.description}
                    </p>
                  </div>
                  <iframe
                    src={`https://open.spotify.com/embed/episode/${episode.spotifyId}?utm_source=generator&theme=0`}
                    title={`${episode.title} en Spotify`}
                    loading="lazy"
                    allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                    className="mt-auto h-40 w-full rounded-lg border-0"
                  />
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
