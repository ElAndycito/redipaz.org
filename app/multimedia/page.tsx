import { VideoEmbed } from '@/components/multimedia/video-embed'
import { getMultimedia } from '@/lib/notion'

export const metadata = {
  title: 'Multimedia — REDIPAZ',
  description:
    'Videos de cátedras, documentales y entrevistas, junto con los episodios del pódcast de la Red Interuniversitaria por la Paz.',
}

export default async function MultimediaPage() {
  const { videos, spotifyEmbeds } = await getMultimedia()

  const categories = [...new Set(videos.map((v) => v.category))]

  return (
    <>
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-sm font-semibold uppercase tracking-widest text-accent">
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

        {categories.length === 0 && (
          <p className="mt-14 rounded-xl border border-dashed border-border py-16 text-center text-sm text-muted-foreground">
            Aún no hay videos publicados. Vuelve pronto.
          </p>
        )}

        {categories.map((category) => {
          const categoryVideos = videos.filter((v) => v.category === category)
          return (
            <div key={category} className="mt-14">
              <h2 className="font-serif text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                {category}
              </h2>
              <div className="mt-8 grid gap-6 md:grid-cols-2">
                {categoryVideos.map((video) => (
                  <article
                    key={video.id}
                    className="flex flex-col overflow-hidden rounded-xl border border-border bg-card"
                  >
                    <VideoEmbed youtubeId={video.youtubeId} title={video.title} />
                    <div className="flex flex-col gap-2 p-5">
                      <h3 className="font-serif text-lg leading-snug text-foreground text-balance">
                        {video.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-muted-foreground">
                        {video.description}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )
        })}
      </section>

      {spotifyEmbeds.length > 0 && (
        <section className="bg-muted/40">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <span className="text-sm font-semibold uppercase tracking-widest text-accent">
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
                    <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-accent">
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
