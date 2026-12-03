// -----------------------------------------------------------------------------
// NOTION DATA LAYER — REDIPAZ
// Server-only module: it reads NOTION_TOKEN and the database IDs from the
// environment and must only be imported from server components / route
// handlers. If credentials are missing or a query fails, it falls back to the
// sample data in lib/site-data.ts during local development. In CI builds it
// throws instead, so a Notion outage keeps the last good deployment online
// rather than publishing sample data.
// -----------------------------------------------------------------------------

import { Client, isFullPage } from '@notionhq/client'
import type { PageObjectResponse } from '@notionhq/client/build/src/api-endpoints'
import {
  annualReports as mockAnnualReports,
  articles as mockArticles,
  baseDocuments as mockBaseDocuments,
  books as mockBooks,
  newsItems as mockNewsItems,
  partners as mockPartners,
  spotifyEmbeds as mockSpotifyEmbeds,
  videos as mockVideos,
  type Article,
  type Book,
  type NewsItem,
  type NewsType,
  type Partner,
  type Report,
  type SpotifyEmbed,
  type Video,
} from '@/lib/site-data'

const NOTION_TOKEN = process.env.NOTION_TOKEN
const DB_IDS = {
  noticias: process.env.NOTION_DB_NOTICIAS,
  produccion: process.env.NOTION_DB_PRODUCCION,
  multimedia: process.env.NOTION_DB_MULTIMEDIA,
  repositorio: process.env.NOTION_DB_REPOSITORIO,
  aliados: process.env.NOTION_DB_ALIADOS,
} as const

type DbKey = keyof typeof DB_IDS

const REQUIRE_NOTION = Boolean(process.env.CI || process.env.WORKERS_CI)

let client: Client | null = null
const warned = new Set<string>()

function warnOnce(key: string, message: string) {
  if (warned.has(key)) return
  warned.add(key)
  console.warn(`[notion] ${message}`)
}

function getClient(): Client | null {
  if (!NOTION_TOKEN) {
    warnOnce(
      'token',
      'NOTION_TOKEN no está definido; se usa el contenido de muestra de lib/site-data.ts.',
    )
    return null
  }
  if (!client) client = new Client({ auth: NOTION_TOKEN })
  return client
}

// -----------------------------------------------------------------------------
// Query helpers
// -----------------------------------------------------------------------------

type Sort =
  | { property: string; direction: 'ascending' | 'descending' }
  | { timestamp: 'created_time' | 'last_edited_time'; direction: 'ascending' | 'descending' }

const dataSourceIdCache = new Map<string, Promise<string>>()

async function resolveDataSourceId(notion: Client, databaseId: string): Promise<string> {
  let pending = dataSourceIdCache.get(databaseId)
  if (!pending) {
    pending = (async () => {
      try {
        const db = await notion.databases.retrieve({ database_id: databaseId })
        if ('data_sources' in db && db.data_sources.length > 0) {
          return db.data_sources[0].id
        }
      } catch {
        // The ID may already be a data source ID; fall through.
      }
      return databaseId
    })()
    dataSourceIdCache.set(databaseId, pending)
  }
  return pending
}

async function queryAllPages(
  notion: Client,
  databaseId: string,
  sorts?: Sort[],
): Promise<PageObjectResponse[]> {
  const dataSourceId = await resolveDataSourceId(notion, databaseId)
  const pages: PageObjectResponse[] = []
  let cursor: string | null | undefined = undefined

  do {
    const response = await notion.dataSources.query({
      data_source_id: dataSourceId,
      filter: { property: 'Publicado', checkbox: { equals: true } },
      sorts,
      start_cursor: cursor,
      page_size: 100,
    })
    for (const result of response.results) {
      if (isFullPage(result)) pages.push(result)
    }
    cursor = response.has_more ? response.next_cursor : undefined
  } while (cursor)

  return pages
}

// -----------------------------------------------------------------------------
// Property readers
// -----------------------------------------------------------------------------

type Properties = PageObjectResponse['properties']

function readTitle(props: Properties, name: string): string {
  const prop = props[name]
  // Los títulos copiados a Notion a veces traen saltos de línea: se unen en
  // una sola línea para que no se partan en las tarjetas.
  if (prop?.type === 'title') {
    return prop.title.map((t) => t.plain_text).join('').replace(/\s+/g, ' ').trim()
  }
  return ''
}

function readRichText(props: Properties, name: string): string {
  const prop = props[name]
  if (prop?.type === 'rich_text') {
    return prop.rich_text.map((t) => t.plain_text).join('').trim()
  }
  return ''
}

function readSelect(props: Properties, name: string): string {
  const prop = props[name]
  if (prop?.type === 'select') return prop.select?.name ?? ''
  return ''
}

function readUrl(props: Properties, name: string): string {
  const prop = props[name]
  if (prop?.type === 'url') return prop.url ?? ''
  return ''
}

function readNumber(props: Properties, name: string): number | null {
  const prop = props[name]
  if (prop?.type === 'number') return prop.number
  return null
}

function readDateStart(props: Properties, name: string): string {
  const prop = props[name]
  if (prop?.type === 'date') return prop.date?.start ?? ''
  return ''
}

// -----------------------------------------------------------------------------
// Mappers
// -----------------------------------------------------------------------------

function slugify(title: string): string {
  return title
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/[\s-]+/g, '-')
}

const newsTypeMap: Record<string, NewsType> = {
  'Próximo evento': 'proximo-evento',
  'Evento pasado': 'evento-pasado',
  Noticia: 'noticia',
}

function toNewsItems(pages: PageObjectResponse[]): NewsItem[] {
  const usedSlugs = new Set<string>()
  const items = pages.map((page) => {
    const props = page.properties
    const title = readTitle(props, 'Name')
    let slug = slugify(title)
    if (!slug || usedSlugs.has(slug)) {
      const suffix = page.id.replace(/-/g, '').slice(-6)
      slug = slug ? `${slug}-${suffix}` : suffix
    }
    usedSlugs.add(slug)

    return {
      id: page.id,
      slug,
      title,
      date: readDateStart(props, 'Fecha'),
      type: newsTypeMap[readSelect(props, 'Tipo')] ?? 'noticia',
      category: readSelect(props, 'Categoría'),
      excerpt: readRichText(props, 'Resumen'),
      image: readUrl(props, 'Imagen'),
      link: readUrl(props, 'Enlace') || undefined,
    } satisfies NewsItem
  })

  // Fecha desc; registros sin fecha al final.
  return items.sort((a, b) => {
    if (!a.date && !b.date) return 0
    if (!a.date) return 1
    if (!b.date) return -1
    return b.date.localeCompare(a.date)
  })
}

function toProduction(pages: PageObjectResponse[]): {
  books: Book[]
  articles: Article[]
} {
  const books: Book[] = []
  const articles: Article[] = []

  for (const page of pages) {
    const props = page.properties
    const tipo = readSelect(props, 'Tipo')
    const title = readTitle(props, 'Name')
    const year = readNumber(props, 'Año') ?? 0
    const autores = readRichText(props, 'Autor(es)')
    const publicadoEn = readRichText(props, 'Publicado en')
    const enlace = readUrl(props, 'Enlace')

    if (tipo === 'Libro' || tipo === 'Revista') {
      books.push({
        id: page.id,
        title,
        author: autores,
        year,
        cover: readUrl(props, 'Portada'),
        downloadUrl: enlace || undefined,
      })
    } else {
      // Artículo, Memoria y cualquier tipo no previsto.
      articles.push({
        id: page.id,
        title,
        authors: autores,
        venue: publicadoEn,
        year,
        url: enlace || undefined,
      })
    }
  }

  const byYearDesc = <T extends { year: number }>(a: T, b: T) => b.year - a.year
  books.sort(byYearDesc)
  articles.sort(byYearDesc)

  return { books, articles }
}

function parseYoutubeId(url: string): string {
  const match = url.match(
    /(?:youtube\.com\/(?:watch\?[^#]*v=|embed\/|shorts\/|live\/)|youtu\.be\/)([\w-]{11})/,
  )
  if (match) return match[1]
  const vParam = url.match(/[?&]v=([\w-]{11})/)
  return vParam?.[1] ?? ''
}

function parseSpotifyId(url: string): string {
  const match = url.match(/spotify\.com\/(?:intl-[\w-]+\/)?(?:episode|show|track|album|playlist)\/(\w+)/)
  if (match) return match[1]
  // Fallback: último segmento de la ruta, sin query string.
  const segment = url.split('?')[0].split('/').filter(Boolean).pop() ?? ''
  return /^[\w]{22}$/.test(segment) ? segment : ''
}

function toMultimedia(pages: PageObjectResponse[]): {
  videos: Video[]
  spotifyEmbeds: SpotifyEmbed[]
} {
  const videos: Video[] = []
  const spotifyEmbeds: SpotifyEmbed[] = []

  for (const page of pages) {
    const props = page.properties
    const tipo = readSelect(props, 'Tipo')
    const title = readTitle(props, 'Name')
    const videoUrl = readUrl(props, 'URL del video')
    const spotifyUrl = readUrl(props, 'URL de Spotify')
    const categoria = readSelect(props, 'Categoría')
    const descripcion = readRichText(props, 'Descripción')

    if (tipo === 'Spotify' || (!tipo && spotifyUrl)) {
      spotifyEmbeds.push({
        id: page.id,
        title,
        show: categoria || 'Pódcast REDIPAZ',
        spotifyId: parseSpotifyId(spotifyUrl),
        description: descripcion,
      })
    } else {
      videos.push({
        id: page.id,
        title,
        category: categoria || 'Otros',
        youtubeId: parseYoutubeId(videoUrl),
        description: descripcion,
      })
    }
  }

  return { videos, spotifyEmbeds }
}

function toRepositorio(pages: PageObjectResponse[]): {
  annualReports: Report[]
  baseDocuments: Report[]
} {
  const annualReports: Report[] = []
  const baseDocuments: Report[] = []

  for (const page of pages) {
    const props = page.properties
    const report: Report = {
      id: page.id,
      title: readTitle(props, 'Name'),
      year: readNumber(props, 'Año') ?? 0,
      fileSize: readRichText(props, 'Tamaño') || '—',
      downloadUrl: readUrl(props, 'Enlace de descarga') || undefined,
    }
    if (readSelect(props, 'Tipo') === 'Informe anual') annualReports.push(report)
    else baseDocuments.push(report)
  }

  const byYearDesc = (a: Report, b: Report) => b.year - a.year
  annualReports.sort(byYearDesc)
  baseDocuments.sort(byYearDesc)

  return { annualReports, baseDocuments }
}

function toAliados(pages: PageObjectResponse[]): Partner[] {
  const aliados = pages
    .map((page) => {
      const props = page.properties
      const name = readTitle(props, 'Name')
      return {
        partner: {
          id: page.id,
          name,
          shortName: readRichText(props, 'Sigla') || name,
          country: readSelect(props, 'País'),
          href: readUrl(props, 'Sitio web'),
          logo: readUrl(props, 'Logo') || undefined,
        } satisfies Partner,
        order: readNumber(props, 'Orden'),
      }
    })
    .filter(({ partner }) => partner.name)

  // Por «Orden» (los que no tienen van al final) y luego por nombre.
  aliados.sort((a, b) => {
    if (a.order !== b.order) {
      if (a.order === null) return 1
      if (b.order === null) return -1
      return a.order - b.order
    }
    return a.partner.name.localeCompare(b.partner.name, 'es')
  })

  return aliados.map(({ partner }) => partner)
}

// -----------------------------------------------------------------------------
// Public API (memoizada a nivel módulo para el build)
// -----------------------------------------------------------------------------

async function withFallback<T>(
  dbKey: DbKey,
  fallback: T,
  fetcher: (pages: PageObjectResponse[]) => T,
  sorts?: Sort[],
  // Base agregada después del lanzamiento: si su variable aún no existe en
  // Cloudflare, el build usa el respaldo en lugar de fallar. Un error al
  // consultarla sí detiene el build, como en las demás bases.
  optional = false,
): Promise<T> {
  const notion = getClient()
  const databaseId = DB_IDS[dbKey]
  if (notion && !databaseId && optional) {
    warnOnce(
      `db-${dbKey}`,
      `Falta la variable de entorno para la base «${dbKey}»; se usa el contenido de respaldo.`,
    )
    return fallback
  }
  if (!notion || !databaseId) {
    if (REQUIRE_NOTION) {
      throw new Error(`[notion] Falta NOTION_TOKEN o el ID de la base «${dbKey}».`)
    }
    if (notion) {
      warnOnce(
        `db-${dbKey}`,
        `Falta la variable de entorno para la base «${dbKey}»; se usa el contenido de muestra.`,
      )
    }
    return fallback
  }
  try {
    const pages = await queryAllPages(notion, databaseId, sorts)
    return fetcher(pages)
  } catch (error) {
    if (REQUIRE_NOTION) {
      throw new Error(`[notion] No se pudo consultar la base «${dbKey}».`, { cause: error })
    }
    warnOnce(
      `error-${dbKey}`,
      `No se pudo consultar la base «${dbKey}» (${error instanceof Error ? error.message : String(error)}); se usa el contenido de muestra.`,
    )
    return fallback
  }
}

// Fecha de hoy en Colombia (YYYY-MM-DD), sin importar la zona del servidor.
function todayInColombia(): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Bogota' }).format(new Date())
}

// El tipo se elige a mano en Notion y nadie lo cambia cuando el evento ocurre:
// un «Próximo evento» cuya fecha ya pasó se muestra como «Evento pasado». Con
// el rebuild cada 6 horas, el cambio llega a más tardar 6 horas después.
function markPastEvents(items: NewsItem[]): NewsItem[] {
  const today = todayInColombia()
  return items.map((item) =>
    item.type === 'proximo-evento' && item.date && item.date.slice(0, 10) < today
      ? { ...item, type: 'evento-pasado' }
      : item,
  )
}

let noticiasPromise: Promise<NewsItem[]> | null = null
export function getNoticias(): Promise<NewsItem[]> {
  if (!noticiasPromise) {
    noticiasPromise = withFallback('noticias', mockNewsItems, toNewsItems, [
      { property: 'Fecha', direction: 'descending' },
    ]).then(markPastEvents)
  }
  return noticiasPromise
}

type Production = { books: Book[]; articles: Article[] }
let produccionPromise: Promise<Production> | null = null
export function getProduccion(): Promise<Production> {
  if (!produccionPromise) {
    produccionPromise = withFallback(
      'produccion',
      { books: mockBooks, articles: mockArticles },
      toProduction,
      [{ property: 'Año', direction: 'descending' }],
    )
  }
  return produccionPromise
}

type Multimedia = { videos: Video[]; spotifyEmbeds: SpotifyEmbed[] }
let multimediaPromise: Promise<Multimedia> | null = null
export function getMultimedia(): Promise<Multimedia> {
  if (!multimediaPromise) {
    multimediaPromise = withFallback(
      'multimedia',
      { videos: mockVideos, spotifyEmbeds: mockSpotifyEmbeds },
      toMultimedia,
      [{ timestamp: 'created_time', direction: 'ascending' }],
    )
  }
  return multimediaPromise
}

type Repositorio = { annualReports: Report[]; baseDocuments: Report[] }
let repositorioPromise: Promise<Repositorio> | null = null
export function getRepositorio(): Promise<Repositorio> {
  if (!repositorioPromise) {
    repositorioPromise = withFallback(
      'repositorio',
      { annualReports: mockAnnualReports, baseDocuments: mockBaseDocuments },
      toRepositorio,
      [{ property: 'Año', direction: 'descending' }],
    )
  }
  return repositorioPromise
}

let aliadosPromise: Promise<Partner[]> | null = null
export function getAliados(): Promise<Partner[]> {
  if (!aliadosPromise) {
    aliadosPromise = withFallback('aliados', mockPartners, toAliados, undefined, true)
  }
  return aliadosPromise
}
