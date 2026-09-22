'use client'

import { useState } from 'react'
import { Play, VideoOff } from 'lucide-react'

type State = 'poster' | 'player' | 'error'

export function VideoEmbed({
  youtubeId,
  title,
}: {
  youtubeId: string
  title: string
}) {
  const [state, setState] = useState<State>('poster')

  if (state === 'error') {
    return (
      <div className="flex aspect-video flex-col items-center justify-center gap-3 bg-muted px-6 text-center">
        <VideoOff className="size-8 text-muted-foreground" />
        <p className="text-sm font-medium text-foreground">
          Este video no está disponible
        </p>
        <p className="text-xs text-muted-foreground">
          Es posible que se haya eliminado o que el enlace sea incorrecto.
        </p>
      </div>
    )
  }

  if (state === 'player') {
    return (
      <div className="aspect-video">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="size-full"
        />
      </div>
    )
  }

  return (
    <button
      type="button"
      onClick={() => setState('player')}
      aria-label={`Reproducir: ${title}`}
      className="group relative block aspect-video w-full overflow-hidden bg-primary"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`}
        alt=""
        loading="lazy"
        onError={() => setState('error')}
        className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <span className="absolute inset-0 flex items-center justify-center bg-primary/30 transition-colors group-hover:bg-primary/20">
        <span className="flex size-14 items-center justify-center rounded-full bg-accent text-accent-foreground shadow-lg transition-transform group-hover:scale-110">
          <Play className="size-6 fill-current" />
        </span>
      </span>
    </button>
  )
}
