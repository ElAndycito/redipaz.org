import type { Metadata } from 'next'
import { siteInfo } from '@/lib/site-data'

// Dominio canónico (www.redipaz.org redirige aquí). Base de las URL absolutas
// de Open Graph, sitemap.xml y robots.txt.
export const siteUrl = 'https://redipaz.org'

export const siteTitle = `${siteInfo.name} — ${siteInfo.fullName}`

export const siteDescription =
  'Red académica que agrupa profesores y estudiantes de varias universidades trabajando temas de paz, memoria y academia en América Latina.'

// Imagen al compartir cualquier página sin imagen propia (WhatsApp, Facebook…).
export const defaultShareImage = {
  url: '/images/hero-redipaz.jpg',
  width: 1100,
  height: 733,
  alt: 'Auditorio lleno durante el XIV Congreso Latinoamericano de Investigación para la Paz (CLAIP)',
}

// Una página que define su propio openGraph reemplaza el del layout entero
// (no se combinan), así que las páginas parten de esta base.
export const baseOpenGraph = {
  siteName: siteInfo.name,
  locale: 'es_CO',
  type: 'website',
} satisfies Metadata['openGraph']

// Recorta un texto para la descripción al compartir, sin partir palabras.
export function shareDescription(text: string, max = 200): string {
  const clean = text.replace(/\s+/g, ' ').trim()
  if (clean.length <= max) return clean
  return `${clean.slice(0, clean.lastIndexOf(' ', max))}…`
}
