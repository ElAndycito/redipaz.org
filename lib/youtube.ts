// -----------------------------------------------------------------------------
// ÚLTIMOS VIDEOS DE UN CANAL DE YOUTUBE — sin clave de API
// Se leen del feed RSS público del canal en cada build. Como el sitio se
// reconstruye cada 6 horas, los videos más recientes se actualizan solos.
// Si YouTube no responde, se devuelve una lista vacía y la página muestra solo
// el enlace al canal: un problema con YouTube nunca detiene el build.
// -----------------------------------------------------------------------------

export type ChannelVideo = {
  id: string
  title: string
  published: string // ISO
}

export const kavilandoChannel = {
  id: 'UCYU9REHZLNwXSmfdxJDr34A',
  url: 'https://www.youtube.com/@GrupoKavilandoCol',
  name: 'Grupo Kavilando',
}

const FEED_URL = 'https://www.youtube.com/feeds/videos.xml'

function decodeEntities(text: string): string {
  return text
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
}

// Los títulos del canal empiezan con emojis («🏠✊ OKUPAS: …»): se quitan los
// del inicio para que convivan con la tipografía sobria del sitio.
function cleanTitle(title: string): string {
  return decodeEntities(title)
    .replace(/^[\p{Extended_Pictographic}\p{Emoji_Modifier}‍️\s]+/u, '')
    .trim()
}

type FeedEntry = ChannelVideo & { link: string }

async function readFeed(query: string): Promise<FeedEntry[]> {
  const response = await fetch(`${FEED_URL}?${query}`, {
    signal: AbortSignal.timeout(10_000),
  })
  if (!response.ok) throw new Error(`HTTP ${response.status}`)
  const xml = await response.text()

  return [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].map(([, entry]) => {
    const read = (pattern: RegExp) => entry.match(pattern)?.[1] ?? ''
    return {
      id: read(/<yt:videoId>([^<]+)<\/yt:videoId>/),
      title: cleanTitle(read(/<title>([^<]*)<\/title>/)),
      published: read(/<published>([^<]+)<\/published>/),
      link: read(/<link rel="alternate" href="([^"]+)"/),
    }
  })
}

// Los N videos largos más recientes (sin Shorts, que son verticales).
// Primero la lista «UULF…» del canal, que YouTube arma solo con videos largos;
// si falla, el feed completo del canal quitando los Shorts.
export async function getLatestVideos(channelId: string, count = 3): Promise<ChannelVideo[]> {
  const longForm = `playlist_id=UULF${channelId.slice(2)}`
  for (const query of [longForm, `channel_id=${channelId}`]) {
    try {
      const entries = (await readFeed(query)).filter(
        (entry) => entry.id && !entry.link.includes('/shorts/'),
      )
      if (entries.length > 0) {
        return entries
          .sort((a, b) => b.published.localeCompare(a.published))
          .slice(0, count)
          .map(({ id, title, published }) => ({ id, title, published }))
      }
    } catch (error) {
      console.warn(
        `[youtube] No se pudo leer el feed (${query}): ${error instanceof Error ? error.message : String(error)}`,
      )
    }
  }
  return []
}

let kavilandoPromise: Promise<ChannelVideo[]> | null = null
export function getKavilandoLatest(): Promise<ChannelVideo[]> {
  if (!kavilandoPromise) kavilandoPromise = getLatestVideos(kavilandoChannel.id, 3)
  return kavilandoPromise
}
