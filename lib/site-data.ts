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
    slug: 'festival-cine-memoria-2025',
    title: 'Festival de cine y memoria: convocatoria de cortometrajes',
    date: '2025-12-05',
    type: 'proximo-evento',
    category: 'Festival',
    excerpt:
      'Las universidades de la red reciben propuestas de cortometrajes estudiantiles sobre memoria y reconciliación hasta fin de año.',
    image: '/images/event-2.png',
  },
  {
    id: 'n6',
    slug: 'foro-regional-paz-territorial',
    title: 'Foro regional: paz territorial y participación comunitaria',
    date: '2024-11-20',
    type: 'evento-pasado',
    category: 'Foro',
    excerpt:
      'Autoridades locales, organizaciones sociales y académicos debatieron los retos de la implementación territorial de los acuerdos de paz.',
    image: '/images/event-3.png',
  },
  {
    id: 'n7',
    slug: 'catedra-pedagogias-para-la-paz',
    title: 'Cátedra: Pedagogías para la paz en el aula universitaria',
    date: '2024-09-12',
    type: 'evento-pasado',
    category: 'Cátedra',
    excerpt:
      'Docentes de ocho universidades compartieron experiencias de innovación pedagógica centradas en la cultura de paz.',
    image: '/images/event-1.png',
  },
  {
    id: 'n8',
    slug: 'alianza-universidad-sao-paulo',
    title: 'Nueva alianza con la Universidad de São Paulo',
    date: '2024-05-30',
    type: 'noticia',
    category: 'Alianza',
    excerpt:
      'La USP se suma a la red con un programa de movilidad académica y una línea conjunta de investigación sobre memoria en Brasil y Colombia.',
    image: '/images/event-2.png',
  },
  {
    id: 'n9',
    slug: 'seminario-derechos-humanos-2024',
    title: 'Seminario internacional de derechos humanos y academia',
    date: '2024-03-15',
    type: 'evento-pasado',
    category: 'Seminario',
    excerpt:
      'Tres días de ponencias sobre el rol de las universidades en la defensa de los derechos humanos en la región.',
    image: '/images/event-3.png',
  },
  {
    id: 'n10',
    slug: 'congreso-internacional-redipaz-2023',
    title: 'Tercer congreso internacional REDIPAZ',
    date: '2023-10-05',
    type: 'evento-pasado',
    category: 'Congreso',
    excerpt:
      'Más de 400 asistentes de doce países participaron en el encuentro anual de la red, con 90 ponencias y seis mesas temáticas.',
    image: '/images/event-1.png',
  },
  {
    id: 'n11',
    slug: 'premio-investigacion-joven-2023',
    title: 'Semillero de la red gana premio nacional de investigación joven',
    date: '2023-06-22',
    type: 'noticia',
    category: 'Reconocimiento',
    excerpt:
      'El trabajo sobre memoria comunitaria en el suroccidente colombiano fue reconocido por la asociación nacional de universidades.',
    image: '/images/event-2.png',
  },
  {
    id: 'n12',
    slug: 'lanzamiento-repositorio-abierto',
    title: 'La red lanza su repositorio de acceso abierto',
    date: '2022-08-19',
    type: 'noticia',
    category: 'Repositorio',
    excerpt:
      'Publicaciones, tesis y recursos pedagógicos de todos los nodos quedan disponibles para consulta y descarga gratuita.',
    image: '/images/event-3.png',
  },
  {
    id: 'n13',
    slug: 'encuentro-semilleros-2022',
    title: 'Primer encuentro presencial de semilleros de investigación',
    date: '2022-04-08',
    type: 'evento-pasado',
    category: 'Encuentro',
    excerpt:
      'Estudiantes de los semilleros de la red se reunieron por primera vez para presentar avances y tejer proyectos conjuntos.',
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
// PRODUCCIÓN ACADÉMICA
// -----------------------------------------------------------------------------

export type Talk = {
  id: string
  title: string
  speakers: string
  event: string
  year: number
  kind: 'Cátedra' | 'Ponencia'
}

export const talks: Talk[] = [
  {
    id: 't1',
    title: 'Memoria histórica y territorio: aprendizajes del suroccidente colombiano',
    speakers: 'M. Restrepo, J. Ossa',
    event: 'Cátedra abierta REDIPAZ',
    year: 2025,
    kind: 'Cátedra',
  },
  {
    id: 't2',
    title: 'Pedagogías de la reconciliación en la educación superior',
    speakers: 'A. Herrera',
    event: 'Congreso internacional REDIPAZ',
    year: 2024,
    kind: 'Ponencia',
  },
  {
    id: 't3',
    title: 'Archivos orales y reconstrucción del tejido social',
    speakers: 'L. Cabrera, P. Sandoval',
    event: 'Seminario de memoria y derechos humanos',
    year: 2024,
    kind: 'Ponencia',
  },
  {
    id: 't4',
    title: 'La universidad frente al conflicto: lecciones latinoamericanas',
    speakers: 'R. Bustamante',
    event: 'Cátedra abierta REDIPAZ',
    year: 2023,
    kind: 'Cátedra',
  },
  {
    id: 't5',
    title: 'Semilleros de investigación como escenarios de construcción de paz',
    speakers: 'Equipo de semilleros REDIPAZ',
    event: 'Encuentro de semilleros',
    year: 2023,
    kind: 'Ponencia',
  },
  {
    id: 't6',
    title: 'Paz territorial y participación comunitaria',
    speakers: 'D. Quintero, S. Molina',
    event: 'Foro regional de paz territorial',
    year: 2022,
    kind: 'Ponencia',
  },
]

export type Article = {
  id: string
  title: string
  authors: string
  venue: string
  year: number
  url: string
}

export const articles: Article[] = [
  {
    id: 'a1',
    title: 'Redes universitarias y construcción de paz: un balance de diez años',
    authors: 'Herrera, A.; Restrepo, M.',
    venue: 'Revista de Estudios de Paz, vol. 18',
    year: 2025,
    url: '#',
  },
  {
    id: 'a2',
    title: 'Memoria comunitaria y pedagogía universitaria en contextos de posconflicto',
    authors: 'Ossa, J.; Cabrera, L.',
    venue: 'Cuadernos de Memoria y Sociedad, no. 12',
    year: 2024,
    url: '#',
  },
  {
    id: 'a3',
    title: 'La incidencia de las redes académicas en políticas públicas de reconciliación',
    authors: 'Bustamante, R.; Quintero, D.',
    venue: 'Anuario Latinoamericano de Educación Superior',
    year: 2023,
    url: '#',
  },
  {
    id: 'a4',
    title: 'Memorias del primer congreso internacional REDIPAZ',
    authors: 'Red Interuniversitaria por la Paz',
    venue: 'Editorial REDIPAZ',
    year: 2022,
    url: '#',
  },
  {
    id: 'a5',
    title: 'Formación de investigadores jóvenes en estudios de paz: el modelo de semilleros',
    authors: 'Molina, S.; Sandoval, P.',
    venue: 'Revista Iberoamericana de Educación, vol. 64',
    year: 2021,
    url: '#',
  },
]

// -----------------------------------------------------------------------------
// MULTIMEDIA
// -----------------------------------------------------------------------------

export type Video = {
  id: string
  title: string
  category: string
  youtubeId: string
  description: string
}

export const videoCategories = ['Cátedras', 'Documentales', 'Entrevistas'] as const

export const videos: Video[] = [
  {
    id: 'v1',
    title: 'Cátedra abierta: Memoria histórica y territorio',
    category: 'Cátedras',
    youtubeId: 'aqz-KE-bpKQ',
    description: 'Grabación completa de la cátedra con investigadores de cinco universidades de la red.',
  },
  {
    id: 'v2',
    title: 'Pedagogías para la paz en el aula universitaria',
    category: 'Cátedras',
    youtubeId: 'LXb3EKWsInQ',
    description: 'Experiencias de innovación pedagógica compartidas por docentes de ocho universidades.',
  },
  {
    id: 'v3',
    title: 'Memorias del territorio: suroccidente colombiano',
    category: 'Documentales',
    youtubeId: 'eRsGyueVLvQ',
    description: 'Documental producido con comunidades y estudiantes de los semilleros de la red.',
  },
  {
    id: 'v4',
    title: 'Voces de la reconciliación',
    category: 'Documentales',
    youtubeId: 'jNQXAC9IVRw',
    description: 'Historias de víctimas y excombatientes que participan en los espacios de diálogo de la red.',
  },
  {
    id: 'v5',
    title: 'Conversación con A. Herrera: diez años de REDIPAZ',
    category: 'Entrevistas',
    youtubeId: '9bZkp7q19f0',
    description: 'La coordinadora de la red repasa la trayectoria y los retos de la articulación universitaria.',
  },
  {
    id: 'v6',
    title: 'Jóvenes investigadores por la paz',
    category: 'Entrevistas',
    youtubeId: 'kJQP7kiw5Fk',
    description: 'Estudiantes de los semilleros cuentan cómo la investigación transformó su mirada del conflicto.',
  },
]

export type SpotifyEmbed = {
  id: string
  title: string
  show: string
  spotifyId: string
  description: string
}

export const spotifyEmbeds: SpotifyEmbed[] = [
  {
    id: 's1',
    title: 'Paz y memoria: conversaciones desde la academia',
    show: 'Pódcast REDIPAZ',
    spotifyId: '4rOoJ6Egrf8K2IrywzwOMk',
    description: 'Episodio destacado del pódcast institucional de la red.',
  },
  {
    id: 's2',
    title: 'Víctimas, universidad y reconciliación',
    show: 'Pódcast REDIPAZ',
    spotifyId: '7ouMYWpwJ422jRcDASZB7P',
    description: 'Diálogo con organizaciones de víctimas aliadas a los nodos regionales.',
  },
  {
    id: 's3',
    title: 'Semilleros que investigan la paz',
    show: 'Pódcast REDIPAZ',
    spotifyId: '0VjIjW4GlUZAMYd2vXMi3b',
    description: 'Los semilleros de investigación narran sus proyectos en primera persona.',
  },
]

// -----------------------------------------------------------------------------
// REPOSITORIO
// -----------------------------------------------------------------------------

export type Report = {
  id: string
  title: string
  year: number
  fileSize: string
  downloadUrl: string
}

export const annualReports: Report[] = [
  { id: 'r2025', title: 'Informe de gestión 2025', year: 2025, fileSize: '4,2 MB', downloadUrl: '#' },
  { id: 'r2024', title: 'Informe de gestión 2024', year: 2024, fileSize: '3,8 MB', downloadUrl: '#' },
  { id: 'r2023', title: 'Informe de gestión 2023', year: 2023, fileSize: '3,5 MB', downloadUrl: '#' },
  { id: 'r2022', title: 'Informe de gestión 2022', year: 2022, fileSize: '3,1 MB', downloadUrl: '#' },
  { id: 'r2021', title: 'Informe de gestión 2021', year: 2021, fileSize: '2,9 MB', downloadUrl: '#' },
  { id: 'r2020', title: 'Informe de gestión 2020', year: 2020, fileSize: '2,7 MB', downloadUrl: '#' },
  { id: 'r2019', title: 'Informe de gestión 2019', year: 2019, fileSize: '2,4 MB', downloadUrl: '#' },
  { id: 'r2018', title: 'Informe de gestión 2018', year: 2018, fileSize: '2,2 MB', downloadUrl: '#' },
  { id: 'r2017', title: 'Informe de gestión 2017', year: 2017, fileSize: '1,9 MB', downloadUrl: '#' },
  { id: 'r2016', title: 'Informe de gestión 2016', year: 2016, fileSize: '1,6 MB', downloadUrl: '#' },
]

export const baseDocuments: Report[] = [
  {
    id: 'd1',
    title: 'Convenio marco fundacional de la red',
    year: 2016,
    fileSize: '1,1 MB',
    downloadUrl: '#',
  },
  {
    id: 'd2',
    title: 'Estatutos y reglamento interno',
    year: 2017,
    fileSize: '860 KB',
    downloadUrl: '#',
  },
  {
    id: 'd3',
    title: 'Convenio de cooperación académica interuniversitaria',
    year: 2019,
    fileSize: '980 KB',
    downloadUrl: '#',
  },
  {
    id: 'd4',
    title: 'Política de acceso abierto y publicación',
    year: 2022,
    fileSize: '540 KB',
    downloadUrl: '#',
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
