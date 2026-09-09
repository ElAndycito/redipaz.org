// -----------------------------------------------------------------------------
// SAMPLE DATA — REDIPAZ
// This file holds sample content only. It is intentionally shaped so it can be
// replaced later by data coming from an external API (Notion). Components read
// these arrays through props, so swapping the source should require no changes
// to the UI components themselves.
// -----------------------------------------------------------------------------

export type NavLink = {
  label: string
  href: string
}

export const navLinks: NavLink[] = [
  { label: 'Inicio', href: '/' },
  { label: 'Quiénes Somos', href: '/quienes-somos' },
  { label: 'Noticias y Eventos', href: '/noticias' },
  { label: 'Producción Académica', href: '/produccion' },
  { label: 'Multimedia', href: '/multimedia' },
  { label: 'Repositorio', href: '/repositorio' },
  { label: 'Contáctenos', href: '/contacto' },
]

export const siteInfo = {
  name: 'REDIPAZ',
  fullName: 'Red Interuniversitaria por la Paz',
  mission:
    'Articulamos profesores y estudiantes de universidades de América Latina para construir conocimiento sobre paz, memoria histórica y reconciliación.',
  email: 'contacto@redipaz.org',
  phone: '+57 (1) 000 0000',
  address: 'Bogotá, Colombia',
  social: {
    twitter: 'https://twitter.com',
    facebook: 'https://facebook.com',
    instagram: 'https://instagram.com',
    youtube: 'https://youtube.com',
  },
}

// -----------------------------------------------------------------------------

export type NewsType = 'proximo-evento' | 'evento-pasado' | 'noticia'

export type NewsItem = {
  id: string
  slug: string
  title: string
  date: string // ISO date
  type: NewsType
  category: string
  excerpt: string
  image: string
}

export const newsTypeLabels: Record<NewsType, string> = {
  'proximo-evento': 'Próximo evento',
  'evento-pasado': 'Evento pasado',
  noticia: 'Noticia',
}

export const newsItems: NewsItem[] = [
  {
    id: 'n1',
    slug: 'catedra-abierta-memoria-2025',
    title: 'Cátedra abierta: Memoria histórica y territorio',
    date: '2025-09-18',
    type: 'proximo-evento',
    category: 'Cátedra',
    excerpt:
      'Encuentro académico con investigadores de cinco universidades para debatir las relaciones entre memoria, territorio y construcción de paz.',
    image: '/images/event-1.png',
  },
  {
    id: 'n2',
    slug: 'taller-memoria-comunitaria',
    title: 'Taller de memoria comunitaria en el suroccidente',
    date: '2025-08-02',
    type: 'evento-pasado',
    category: 'Taller',
    excerpt:
      'Comunidades y estudiantes compartieron experiencias de reconstrucción del tejido social a través de la memoria colectiva.',
    image: '/images/event-2.png',
  },
  {
    id: 'n3',
    slug: 'lanzamiento-libro-paces-plurales',
    title: 'Lanzamiento del libro «Paces plurales»',
    date: '2025-07-15',
    type: 'evento-pasado',
    category: 'Publicación',
    excerpt:
      'Presentación de la obra colectiva que reúne diez años de investigación de la red sobre pedagogías para la paz.',
    image: '/images/event-3.png',
  },
  {
    id: 'n4',
    slug: 'convocatoria-jovenes-investigadores',
    title: 'Convocatoria para jóvenes investigadores 2025',
    date: '2025-06-28',
    type: 'noticia',
    category: 'Convocatoria',
    excerpt:
      'Abrimos inscripciones para estudiantes de pregrado y posgrado interesados en sumarse a los semilleros de la red.',
    image: '/images/event-1.png',
  },
]

// -----------------------------------------------------------------------------

export type Book = {
  id: string
  title: string
  author: string
  year: number
  cover: string
  downloadUrl: string
}

export const books: Book[] = [
  {
    id: 'b1',
    title: 'Paces plurales: pedagogías desde la universidad',
    author: 'Red Interuniversitaria por la Paz (Ed.)',
    year: 2025,
    cover: '/images/book-1.png',
    downloadUrl: '#',
  },
  {
    id: 'b2',
    title: 'Memoria, territorio y reconciliación',
    author: 'M. Restrepo, J. Ossa (Comps.)',
    year: 2023,
    cover: '/images/book-2.png',
    downloadUrl: '#',
  },
  {
    id: 'b3',
    title: 'Redes universitarias para la paz en América Latina',
    author: 'A. Herrera et al.',
    year: 2021,
    cover: '/images/book-3.png',
    downloadUrl: '#',
  },
]

// -----------------------------------------------------------------------------

export type Stat = {
  value: string
  label: string
}

export const stats: Stat[] = [
  { value: '12', label: 'Años de trayectoria' },
  { value: '140+', label: 'Eventos académicos' },
  { value: '38', label: 'Publicaciones' },
  { value: '17', label: 'Universidades aliadas' },
]

// -----------------------------------------------------------------------------

export type Partner = {
  id: string
  name: string
  shortName: string
  country: string
  href: string
}

export const partners: Partner[] = [
  { id: 'p1', name: 'Universidad Nacional', shortName: 'UNAL', country: 'Colombia', href: '#' },
  { id: 'p2', name: 'Universidad de los Andes', shortName: 'UNIANDES', country: 'Colombia', href: '#' },
  { id: 'p3', name: 'Universidad del Valle', shortName: 'UNIVALLE', country: 'Colombia', href: '#' },
  { id: 'p4', name: 'Universidad de Antioquia', shortName: 'UDEA', country: 'Colombia', href: '#' },
  { id: 'p5', name: 'Universidad Autónoma de México', shortName: 'UNAM', country: 'México', href: '#' },
  { id: 'p6', name: 'Universidad de Buenos Aires', shortName: 'UBA', country: 'Argentina', href: '#' },
  { id: 'p7', name: 'Universidad de Chile', shortName: 'UCHILE', country: 'Chile', href: '#' },
  { id: 'p8', name: 'Universidad de São Paulo', shortName: 'USP', country: 'Brasil', href: '#' },
]

// -----------------------------------------------------------------------------

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('es-CO', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  })
}
