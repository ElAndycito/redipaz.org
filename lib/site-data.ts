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
  {
    id: 'n5',
    slug: 'seminario-pedagogias-paz-2025',
    title: 'Seminario internacional de pedagogías para la paz',
    date: '2025-10-24',
    type: 'proximo-evento',
    category: 'Seminario',
    excerpt:
      'Tres días de conferencias y mesas de trabajo sobre la enseñanza de la paz en la educación superior latinoamericana.',
    image: '/images/event-2.png',
  },
  {
    id: 'n6',
    slug: 'nuevo-nodo-cono-sur',
    title: 'La red suma un nuevo nodo en el Cono Sur',
    date: '2024-11-12',
    type: 'noticia',
    category: 'Institucional',
    excerpt:
      'Dos universidades del Cono Sur se integran formalmente a la red, ampliando su presencia regional y sus líneas de trabajo.',
    image: '/images/event-3.png',
  },
  {
    id: 'n7',
    slug: 'encuentro-semilleros-2024',
    title: 'Encuentro nacional de semilleros de investigación',
    date: '2024-09-05',
    type: 'evento-pasado',
    category: 'Encuentro',
    excerpt:
      'Estudiantes de ocho universidades presentaron sus avances de investigación en estudios de paz y memoria.',
    image: '/images/event-1.png',
  },
  {
    id: 'n8',
    slug: 'foro-memoria-reconciliacion-2023',
    title: 'Foro regional: memoria y reconciliación',
    date: '2023-05-19',
    type: 'evento-pasado',
    category: 'Foro',
    excerpt:
      'Académicos, víctimas y organizaciones sociales dialogaron sobre los desafíos de la reconciliación en los territorios.',
    image: '/images/event-2.png',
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
// QUIÉNES SOMOS
// -----------------------------------------------------------------------------

export const aboutIntro = {
  eyebrow: 'Quiénes somos',
  title: 'Una red latinoamericana al servicio de la paz',
  lead: 'La Red Interuniversitaria por la Paz reúne a comunidades académicas comprometidas con la investigación, la enseñanza y la incidencia social en torno a la construcción de paz, la memoria histórica y la reconciliación.',
}

export const mission = {
  title: 'Nuestra misión',
  body: 'Articular a profesores, estudiantes e instituciones de educación superior de América Latina para producir y difundir conocimiento riguroso sobre paz, memoria y derechos humanos, fortaleciendo el diálogo entre la universidad, las comunidades y los territorios.',
}

export const vision = {
  title: 'Nuestra visión',
  body: 'Ser en 2030 la principal red universitaria de la región en estudios de paz, reconocida por su producción académica, su formación de nuevas generaciones de investigadores y su capacidad de incidir en políticas públicas orientadas a la reconciliación.',
}

export type TimelineEvent = {
  year: string
  title: string
  description: string
}

export const timeline: TimelineEvent[] = [
  {
    year: '2016',
    title: 'Fundación de la red',
    description:
      'Cinco universidades colombianas firman el acuerdo fundacional para articular sus grupos de investigación en estudios de paz.',
  },
  {
    year: '2018',
    title: 'Primer congreso internacional',
    description:
      'Se realiza el primer congreso regional con la participación de instituciones de México, Argentina y Chile.',
  },
  {
    year: '2020',
    title: 'Semilleros de investigación',
    description:
      'Nacen los semilleros estudiantiles y la red adopta un modelo de trabajo virtual que amplía su alcance a toda América Latina.',
  },
  {
    year: '2022',
    title: 'Repositorio abierto',
    description:
      'Se lanza el repositorio de acceso abierto que reúne publicaciones, tesis y recursos pedagógicos de todos los nodos.',
  },
  {
    year: '2025',
    title: 'Consolidación regional',
    description:
      'La red supera las 17 universidades aliadas y consolida sus líneas de memoria histórica, pedagogía y reconciliación.',
  },
]

export type Objective = {
  id: string
  title: string
  description: string
}

export const objectives: Objective[] = [
  {
    id: 'o1',
    title: 'Investigar',
    description:
      'Promover investigación colaborativa e interdisciplinaria sobre paz, conflicto, memoria y reconciliación en la región.',
  },
  {
    id: 'o2',
    title: 'Formar',
    description:
      'Acompañar a nuevas generaciones de investigadores mediante semilleros, cátedras y programas de intercambio académico.',
  },
  {
    id: 'o3',
    title: 'Difundir',
    description:
      'Publicar y divulgar conocimiento en acceso abierto para ampliar el impacto social de la producción universitaria.',
  },
  {
    id: 'o4',
    title: 'Incidir',
    description:
      'Aportar evidencia y análisis a los debates públicos y a las políticas orientadas a la construcción de paz.',
  },
  {
    id: 'o5',
    title: 'Articular',
    description:
      'Tejer alianzas entre universidades, comunidades y organizaciones sociales en distintos territorios.',
  },
  {
    id: 'o6',
    title: 'Dialogar',
    description:
      'Crear espacios de encuentro entre la academia, las víctimas y los actores del territorio para la reconciliación.',
  },
]

// -----------------------------------------------------------------------------

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('es-CO', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  })
}
