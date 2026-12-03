import Image from 'next/image'
import { ArrowUpRight, CalendarDays } from 'lucide-react'
import { VideoEmbed } from '@/components/multimedia/video-embed'
import { formatDate, siteInfo } from '@/lib/site-data'
import { getKavilandoLatest, kavilandoChannel } from '@/lib/youtube'

// Alianza audiovisual REDIPAZ – Kavilando: el banner con los dos logos y los
// 3 videos largos más recientes del canal de Kavilando, leídos en cada build.
export async function KavilandoAlliance() {
  const videos = await getKavilandoLatest()

  return (
    <section aria-labelledby="alianza-titulo" className="mt-14">
      <div className="grid overflow-hidden rounded-2xl border border-border lg:grid-cols-[3fr_2fr]">
        {/* Texto sobre el azul de la marca */}
        <div className="flex flex-col items-start gap-5 bg-primary px-6 py-10 text-primary-foreground sm:px-10 sm:py-12">
          <span className="text-xs font-semibold uppercase tracking-widest text-accent">
            Alianza audiovisual · REDIPAZ y Kavilando
          </span>
          <h2
            id="alianza-titulo"
            className="font-serif text-3xl font-bold leading-tight tracking-tight text-balance sm:text-4xl"
          >
            Miradas que tejen paz
          </h2>
          <p className="max-w-xl text-base leading-relaxed text-primary-foreground/80 text-pretty">
            La Red Interuniversitaria por la Paz y el Grupo Kavilando unen la
            investigación y la comunicación popular para contar, desde los
            territorios, las luchas por la paz, la memoria y la justicia social.
          </p>
          <a
            href={kavilandoChannel.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1 inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-primary-foreground/30 px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-foreground/10"
          >
            Ver el canal en YouTube
            <ArrowUpRight aria-hidden="true" className="size-4" />
            <span className="sr-only">(se abre en una pestaña nueva)</span>
          </a>
        </div>

        {/* Los logos van sobre fondo claro: los dos son oscuros o azules sobre
            transparente y en el azul no se verían. */}
        <div className="flex flex-col items-center justify-center gap-5 bg-card px-6 py-10 sm:px-10">
          <div className="flex items-center justify-center gap-6 sm:gap-8">
            <Image
              src="/images/logo-redipaz.png"
              alt={siteInfo.fullName}
              width={250}
              height={187}
              className="h-20 w-auto sm:h-24"
            />
            <span aria-hidden="true" className="h-16 w-px bg-accent sm:h-20" />
            <Image
              src="/images/aliados/kavilando.png"
              alt="Grupo de Investigación y Editorial Kavilando"
              width={304}
              height={86}
              className="h-9 w-auto sm:h-11"
            />
          </div>
          <p className="max-w-xs text-center text-xs leading-relaxed text-muted-foreground">
            Una alianza para contar la paz desde los territorios
          </p>
        </div>
      </div>

      {videos.length > 0 && (
        <div className="mt-10">
          <h3 className="font-serif text-xl font-semibold text-foreground sm:text-2xl">
            Lo más reciente del canal
          </h3>
          <ul className="mt-6 grid gap-6 md:grid-cols-3">
            {videos.map((video) => (
              <li
                key={video.id}
                className="flex flex-col overflow-hidden rounded-xl border border-border bg-card"
              >
                <VideoEmbed youtubeId={video.id} title={video.title} />
                <div className="flex flex-1 flex-col gap-2 p-5">
                  <p className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
                    <CalendarDays aria-hidden="true" className="size-4 text-accent" />
                    <time dateTime={video.published}>{formatDate(video.published)}</time>
                  </p>
                  <h4 className="font-serif text-base leading-snug text-foreground text-balance">
                    {video.title}
                  </h4>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  )
}
