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
  email: 'redipazcolombia@gmail.com',
  phone: '+57 305 4784787',
  // El mismo número para enlaces tel: (sin espacios).
  phoneHref: 'tel:+573054784787',
  address: 'Medellín, Colombia',
  // Año de creación de REDUNIPAZ, antecedente de la red (ver «Nuestra
  // historia»). Con él se calculan los «Años de trayectoria».
  foundedYear: 1997,
  social: {
    twitter: 'https://x.com/RedipazColombia',
    facebook: 'https://www.facebook.com/share/1D3F3ZoyMG/',
    // Vacío mientras la cuenta no exista: el footer oculta las redes sin enlace.
    instagram: '',
    youtube: 'https://youtube.com/@redinteruniversitariaporla735?si=T4W_VfHCjCWx_aY0',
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
  // Enlace externo de la noticia (nota completa, inscripción, transmisión…).
  link?: string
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
  downloadUrl?: string
}

export const books: Book[] = [
  {
    id: 'b1',
    title: 'Paces plurales: pedagogías desde la universidad',
    author: 'Red Interuniversitaria por la Paz (Ed.)',
    year: 2025,
    cover: '/images/book-1.png',
  },
  {
    id: 'b2',
    title: 'Memoria, territorio y reconciliación',
    author: 'M. Restrepo, J. Ossa (Comps.)',
    year: 2023,
    cover: '/images/book-2.png',
  },
  {
    id: 'b3',
    title: 'Redes universitarias para la paz en América Latina',
    author: 'A. Herrera et al.',
    year: 2021,
    cover: '/images/book-3.png',
  },
]

// -----------------------------------------------------------------------------

export type Stat = {
  value: string
  label: string
  // Cifras que se calculan en cada build para que no se desactualicen:
  // 'aliados' = instituciones publicadas en la base «Aliados» de Notion;
  // 'trayectoria' = años desde siteInfo.foundedYear.
  source?: 'aliados' | 'trayectoria'
}

export const stats: Stat[] = [
  { value: '', label: 'Años de trayectoria', source: 'trayectoria' },
  { value: '120+', label: 'Eventos académicos' },
  { value: '90+', label: 'Publicaciones' },
  { value: '', label: 'Instituciones aliadas', source: 'aliados' },
]

// -----------------------------------------------------------------------------

export type Partner = {
  id: string
  name: string
  shortName: string
  country: string
  // Vacío si la institución no tiene sitio web: la tarjeta no es enlace.
  href: string
  logo?: string
}

// Respaldo de la base «Aliados» de Notion (ver lib/notion.ts). También es la
// fuente de scripts/importar-aliados.mjs, que carga esta lista en Notion: si
// cambias el formato de las líneas, revisa ese script.
// Instituciones de la red según el sitio anterior (captura final de sept. 2026)
export const partners: Partner[] = [
  { id: 'p1', name: 'Universidad Autónoma Latinoamericana', shortName: 'UNAULA', country: 'Colombia', href: 'https://www.unaula.edu.co', logo: '/images/aliados/unaula.jpg' },
  { id: 'p2', name: 'Escuela Superior de Administración Pública', shortName: 'ESAP', country: 'Colombia', href: 'https://www.esap.edu.co', logo: '/images/aliados/esap.png' },
  { id: 'p3', name: 'Corporación Universitaria de Sabaneta', shortName: 'UNISABANETA', country: 'Colombia', href: 'https://www.unisabaneta.edu.co', logo: '/images/aliados/unisabaneta.jpg' },
  { id: 'p4', name: 'Corporación Unificada Nacional de Educación Superior', shortName: 'CUN', country: 'Colombia', href: 'https://cun.edu.co', logo: '/images/aliados/cun.png' },
  { id: 'p5', name: 'Fundación Universitaria Claretiana', shortName: 'UNICLARETIANA', country: 'Colombia', href: 'https://uniclaretiana.edu.co', logo: '/images/aliados/uniclaretiana.jpg' },
  { id: 'p6', name: 'Universidad de San Buenaventura — Medellín', shortName: 'USB', country: 'Colombia', href: 'https://www.usbmed.edu.co', logo: '/images/aliados/usb.jpg' },
  { id: 'p7', name: 'Grupo de Investigación y Editorial Kavilando', shortName: 'KAVILANDO', country: 'Colombia', href: 'https://www.ojs.kavilando.org', logo: '/images/aliados/kavilando.png' },
  { id: 'p8', name: 'Fundación Universitaria Católica del Norte', shortName: 'UCN', country: 'Colombia', href: 'https://ucn.edu.co', logo: '/images/aliados/ucn.png' },
  { id: 'p9', name: 'Academia Superior de Artes', shortName: 'CORPOASA', country: 'Colombia', href: 'https://www.corpoasa.edu.co', logo: '/images/aliados/corpoasa.jpg' },
  { id: 'p10', name: 'Universidad Católica de Oriente', shortName: 'UCO', country: 'Colombia', href: 'https://www.uco.edu.co', logo: '/images/aliados/uco.png' },
  { id: 'p11', name: 'Instituto Tecnológico Metropolitano', shortName: 'ITM', country: 'Colombia', href: 'https://www.itm.edu.co', logo: '/images/aliados/itm.png' },
  { id: 'p12', name: 'Corporación Universitaria Minuto de Dios', shortName: 'UNIMINUTO', country: 'Colombia', href: 'https://www.uniminuto.edu', logo: '/images/aliados/uniminuto.png' },
  { id: 'p13', name: 'Universidad Cooperativa de Colombia', shortName: 'UCC', country: 'Colombia', href: 'https://www.ucc.edu.co', logo: '/images/aliados/ucc.png' },
  { id: 'p14', name: 'Corporación Universitaria Remington', shortName: 'UNIREMINGTON', country: 'Colombia', href: 'https://www.uniremington.edu.co', logo: '/images/aliados/uniremington.png' },
  { id: 'p15', name: 'Universidad Pontificia Bolivariana', shortName: 'UPB', country: 'Colombia', href: 'https://www.upb.edu.co', logo: '/images/aliados/upb.png' },
  { id: 'p16', name: 'Universidad Pedagógica Nacional', shortName: 'UPN', country: 'Colombia', href: 'https://www.upn.edu.co', logo: '/images/aliados/upn.png' },
  { id: 'p17', name: 'Politécnico Colombiano Jaime Isaza Cadavid', shortName: 'Politécnico JIC', country: 'Colombia', href: 'https://www.politecnicojic.edu.co', logo: '/images/aliados/politecnicojic.png' },
]

// -----------------------------------------------------------------------------
// QUIÉNES SOMOS
// -----------------------------------------------------------------------------

export const aboutIntro = {
  eyebrow: 'Quiénes somos',
  title: 'Una red latinoamericana al servicio de la paz',
  lead: 'La Red Interuniversitaria por la Paz (REDIPAZ-Colombia) es un proceso de articulación académica que reúne a docentes, estudiantes, investigadores, universidades y organizaciones sociales y populares comprometidas con la construcción de paz y la justicia social en Colombia. \n\nDesde el trabajo conjunto entre las universidades y las comunidades, promovemos el diálogo de saberes, la investigación y la cooperación para acompañar procesos organizativos y contribuir a la defensa de los territorios. \n\nNuestro compromiso es construir espacios de encuentro entre la academia y la sociedad, reconociendo la diversidad de conocimientos y experiencias que aportan a la construcción de una paz con justicia social.',
}

export const mission = {
  title: 'Nuestra misión',
  body: 'Articular el trabajo de grupos de investigación, docentes, estudiantes, instituciones de educación superior y organizaciones sociales y populares para contribuir a la construcción de paz con justicia social en Colombia. \n\nA través de la investigación, la educación popular, el diálogo de saberes y el trabajo colaborativo, buscamos acompañar procesos comunitarios y organizativos, fortalecer sus capacidades y aportar a la defensa de los territorios.',
}

export const vision = {
  title: 'Nuestra visión',
  body: 'Consolidar un proceso de articulación entre universidades, comunidades y organizaciones sociales y populares que contribuya a la construcción de paz con justicia social, al fortalecimiento de los procesos organizativos y a la generación de conocimientos comprometidos con las realidades de los territorios.',
}

export type TimelineEvent = {
  year: string
  title: string
  description: string
}

export const timeline: TimelineEvent[] = [
  {
    year: '1997',
    title: 'Nace REDUNIPAZ',
    description:
      'Académicos y directivos de distintas universidades del país impulsan la creación de la Red Universitaria por la Paz (REDUNIPAZ), como espacio de articulación del trabajo académico en torno a la paz. \n\nEntre las instituciones vinculadas a esta iniciativa se encontraban la Universidad Nacional de Colombia, la Universidad del Valle, la Pontificia Universidad Javeriana, la Universidad de Caldas, la Universidad del Cauca, la Universidad Cooperativa de Colombia y la Universidad de Antioquia, entre otras.',
  },
  {
    year: '2014',
    title: 'Articulación por nodos regionales',
    description:
      'Después del VII Congreso Regional de REDUNIPAZ, realizado en 2014, se impulsa una organización mediante nodos regionales y temáticos, con el propósito de facilitar la comunicación, identificar puntos de encuentro y desarrollar planes de acción conjuntos. \n\nEn este proceso se encontraba el Nodo Antioquia-Chocó, desde el cual se promovía el trabajo articulado entre universidades y actores sociales de la región.',
  },
  {
    year: '2016',
    title: 'El camino hacia REDIPAZ',
    description:
      'Ante los cambios organizativos de REDUNIPAZ y la formalización de una corporación con personería jurídica, integrantes del Nodo Antioquia-Chocó reafirmaron su decisión de continuar como un proceso vinculado directamente a las universidades, sin constituirse en una organización independiente o alternativa a ellas.\n\nEn julio de 2016, durante una asamblea general del nodo, se decidió adoptar el nombre de Red Interuniversitaria por la Paz (REDIPAZ), con el propósito de dar continuidad al trabajo regional y nacional desde la articulación universitaria.',
  },
  {
    year: '2022',
    title: 'Repositorio abierto',
    description:
      'Se lanza el repositorio de acceso abierto que reúne publicaciones, tesis y recursos pedagógicos de todos los nodos.',
  },
  {
    year: '2026',
    title: 'Consolidación regional',
    description:
      'La red supera las 15 universidades aliadas y consolida sus líneas de memoria histórica, pedagogía y reconciliación.',
  },
    {
    year: 'Actualidad',
    title: 'Un compromiso que continúa',
    description:
      'Desde entonces, el proceso se orienta a fortalecer los vínculos entre grupos de investigación, instituciones de educación superior, comunidades y organizaciones sociales y populares.\n\nSu trabajo busca acompañar procesos de formación, investigación y fortalecimiento organizativo, especialmente con organizaciones indígenas, afrodescendientes y campesinas, en relación con la defensa de los territorios, la educación popular y la recuperación y articulación de diversos saberes.',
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
      'Crear espacios de encuentro entre distintos actores de los territorios para la reconciliación y construcción de una cultura de paz.',
  },
]

// -----------------------------------------------------------------------------
// PRODUCCIÓN ACADÉMICA
// -----------------------------------------------------------------------------

export type Article = {
  id: string
  title: string
  authors: string
  venue: string
  year: number
  url?: string
}

export const articles: Article[] = [
  {
    id: 'a1',
    title: 'Redes universitarias y construcción de paz: un balance de diez años',
    authors: 'Herrera, A.; Restrepo, M.',
    venue: 'Revista de Estudios de Paz, vol. 18',
    year: 2025,
  },
  {
    id: 'a2',
    title: 'Memoria comunitaria y pedagogía universitaria en contextos de posconflicto',
    authors: 'Ossa, J.; Cabrera, L.',
    venue: 'Cuadernos de Memoria y Sociedad, no. 12',
    year: 2024,
  },
  {
    id: 'a3',
    title: 'La incidencia de las redes académicas en políticas públicas de reconciliación',
    authors: 'Bustamante, R.; Quintero, D.',
    venue: 'Anuario Latinoamericano de Educación Superior',
    year: 2023,
  },
  {
    id: 'a4',
    title: 'Memorias del primer congreso internacional REDIPAZ',
    authors: 'Red Interuniversitaria por la Paz',
    venue: 'Editorial REDIPAZ',
    year: 2022,
  },
  {
    id: 'a5',
    title: 'Formación de investigadores jóvenes en estudios de paz: el modelo de semilleros',
    authors: 'Molina, S.; Sandoval, P.',
    venue: 'Revista Iberoamericana de Educación, vol. 64',
    year: 2021,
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
  downloadUrl?: string
}

// Secciones del Repositorio, en el orden en que salen en la página. `tipo` es
// la opción de la columna Tipo en Notion. Una fila con otro Tipo (por ejemplo
// el antiguo «Documento base») cae en «Otros documentos de interés».
export const repositorySections = [
  {
    key: 'informes',
    tipo: 'Informe anual',
    title: 'Informes de gestión',
    description:
      'Rendición de cuentas anual de la red: actividades, publicaciones, alianzas y balances de cada año desde su fundación.',
  },
  {
    key: 'marco',
    tipo: 'Convenio marco',
    title: 'Convenios marco',
    description:
      'Los convenios que dan existencia y soporte institucional a la red, de consulta y uso permanente.',
  },
  {
    key: 'especificos',
    tipo: 'Convenio específico',
    title: 'Convenios específicos',
    description:
      'Los acuerdos que se derivan de los convenios marco y las demás alianzas particulares de la red.',
  },
  {
    key: 'otros',
    tipo: 'Otros documentos de interés',
    title: 'Otros documentos de interés',
    description:
      'Acuerdos, cartas de intención y documentos de articulación con grupos de investigación, instituciones del Estado, organizaciones sociales y otros actores, en el marco del trabajo por la paz.',
  },
] as const

export type RepositorySectionKey = (typeof repositorySections)[number]['key']
export type Repository = Record<RepositorySectionKey, Report[]>

const annualReports: Report[] = [
  { id: 'r2025', title: 'Informe de gestión 2025', year: 2025, fileSize: '4,2 MB' },
  { id: 'r2024', title: 'Informe de gestión 2024', year: 2024, fileSize: '3,8 MB' },
  { id: 'r2023', title: 'Informe de gestión 2023', year: 2023, fileSize: '3,5 MB' },
  { id: 'r2022', title: 'Informe de gestión 2022', year: 2022, fileSize: '3,1 MB' },
  { id: 'r2021', title: 'Informe de gestión 2021', year: 2021, fileSize: '2,9 MB' },
  { id: 'r2020', title: 'Informe de gestión 2020', year: 2020, fileSize: '2,7 MB' },
  { id: 'r2019', title: 'Informe de gestión 2019', year: 2019, fileSize: '2,4 MB' },
  { id: 'r2018', title: 'Informe de gestión 2018', year: 2018, fileSize: '2,2 MB' },
  { id: 'r2017', title: 'Informe de gestión 2017', year: 2017, fileSize: '1,9 MB' },
  { id: 'r2016', title: 'Informe de gestión 2016', year: 2016, fileSize: '1,6 MB' },
]

export const repository: Repository = {
  informes: annualReports,
  marco: [
    { id: 'd1', title: 'Convenio marco fundacional de la red', year: 2016, fileSize: '1,1 MB' },
  ],
  especificos: [
    {
      id: 'd3',
      title: 'Convenio de cooperación académica interuniversitaria',
      year: 2019,
      fileSize: '980 KB',
    },
  ],
  otros: [
    { id: 'd2', title: 'Estatutos y reglamento interno', year: 2017, fileSize: '860 KB' },
    { id: 'd4', title: 'Política de acceso abierto y publicación', year: 2022, fileSize: '540 KB' },
  ],
}

// -----------------------------------------------------------------------------

export function formatDate(iso: string): string {
  if (!iso) return ''
  // Se formatea el día tal como está en Notion, en UTC: si no, el servidor y el
  // navegador (UTC-5 en Colombia) muestran fechas distintas.
  const date = new Date(`${iso.slice(0, 10)}T00:00:00Z`)
  if (Number.isNaN(date.getTime())) return ''
  return date.toLocaleDateString('es-CO', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  })
}
