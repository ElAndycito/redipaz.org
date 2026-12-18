# Changelog

Registro técnico de los cambios del sitio redipaz.org, de la versión más reciente a la más antigua.
Cada versión agrupa un conjunto de cambios que se publicó junto; sus fechas son las de los commits
en `main`. Para la explicación en lenguaje no técnico, ver los reportes para la red en
[`reportes/`](reportes/).

Numeración: `0.x`, desarrollo antes de la publicación; `1.0`, el sitio en redipaz.org; cada
`1.x` siguiente, un grupo de mejoras publicado. Categorías: **Agregado**, **Cambiado**,
**Corregido**, **Eliminado**, **Documentación**.

## Versiones

| Versión | Fechas | Qué incluye |
| --- | --- | --- |
| [1.7.0](#170--3-de-diciembre-de-2026) | 3 dic 2026 | Componentes comunes y accesibilidad (bloque 4 de la auditoría) |
| [1.6.0](#160--3-de-diciembre-de-2026) | 3 dic 2026 | Alianza audiovisual con Kavilando, Multimedia paginado, imágenes optimizadas (bloque 2) |
| [1.5.0](#150--3-de-diciembre-de-2026) | 3 dic 2026 | Accesibilidad, contenido y SEO (bloque 1 de la auditoría) |
| [1.4.0](#140--3-de-diciembre-de-2026) | 3 dic 2026 | Auditoría UI/UX, instituciones aliadas desde Notion, cifras automáticas |
| [1.3.0](#130--2-de-diciembre-de-2026) | 2 dic 2026 | Retiro de «Cátedras y ponencias», datos frescos de Notion, guía de libros |
| [1.2.0](#120--23-al-24-de-noviembre-de-2026) | 23–24 nov 2026 | Nuevas instituciones aliadas y guías para el equipo |
| [1.1.0](#110--8-al-9-de-noviembre-de-2026) | 8–9 nov 2026 | Actualización automática, formulario de contacto y correcciones |
| [1.0.0](#100--2-al-5-de-noviembre-de-2026) | 2–5 nov 2026 | Publicación en redipaz.org (exportación estática en Cloudflare) |
| [0.2.0](#020--4-al-21-de-octubre-de-2026) | 4–21 oct 2026 | Migración del contenido histórico a Notion y contenido real de la red |
| [0.1.0](#010--9-al-22-de-septiembre-de-2026) | 9–22 sep 2026 | Sitio inicial: diseño y páginas |

## Sin publicar

### Agregado
- Noticias y Eventos: columna `Enlace` (URL) en Notion. El detalle de la noticia muestra el enlace
  como un botón «Ver más» y los enlaces escritos dentro del Resumen se pueden abrir con un clic.
  `scripts/verificar-notion.mjs` espera la columna nueva y la guía para publicar eventos la explica.
- Repositorio en cuatro secciones: Informes de gestión, Convenios marco, Convenios específicos y
  Otros documentos de interés, a pedido de la red. En Notion, `Tipo` tiene las opciones nuevas
  `Convenio marco`, `Convenio específico` y `Otros documentos de interés`; una fila con otro Tipo
  (el antiguo `Documento base`) sale en «Otros documentos de interés». Las secciones se definen en
  `repositorySections` (`lib/site-data.ts`), solo se muestran las que tienen documentos y arriba
  hay accesos directos a cada una con su número de documentos.

### Cambiado
- «Cátedras y ponencias» queda retirada de forma definitiva: los videos de cátedras y conversatorios
  se presentan en Multimedia. En Notion, la columna `Tipo` de Producción ya no tiene esas opciones y
  se eliminó la vista «Cátedras y Ponencias»; `scripts/verificar-notion.mjs` ya no las espera.

## 1.7.0 — 3 de diciembre de 2026

Bloque 4 de la auditoría: pulido, accesibilidad y mantenimiento.

### Agregado
- Componentes comunes: `PageHeading` (etiqueta + H1 + descripción, en 5 páginas), `EmptyState`
  (recuadro punteado de «sin resultados», 10 usos), `SearchInput` (3 buscadores), `NewsTypeBadge`
  (tipo de noticia, igual en la tarjeta y el detalle) y `actionVariants` en
  `components/ui/action-styles.ts` (botones `cta`, `outline-inverse` y `outline`, 6 usos).
- Inicio: franja compacta de logos de aliados (`PartnersSection variant="compact"`) con «Ver las N
  instituciones» → `/quienes-somos#aliados`. Quiénes Somos mantiene las tarjetas completas. En móvil
  el inicio pasa de ~8.030 a ~6.565 px de alto.
- Encabezado: «REDIPAZ» en texto junto al logo (y el nombre completo en móvil y tableta); entre
  1024 y 1279 px solo el logo, para que el menú no se parta.
- `prefers-reduced-motion`: sin transiciones ni animaciones para quien lo pide en su sistema.

### Cambiado
- Pestañas de Producción según el patrón de WAI-ARIA: `aria-controls`/`aria-labelledby`, tabindex
  móvil (solo la activa entra en el Tab) y flechas, Inicio y Fin para cambiar de pestaña.
- Tarjeta de noticia con un solo enlace (el título, estirado sobre la tarjeta): antes eran tres al
  mismo destino. La imagen pasa a `alt=""` (el título ya está escrito) y el foco se ve en toda la
  tarjeta (`has-[a:focus-visible]`). Zoom de imágenes solo con `motion-safe`.
- Flechas: → para enlaces internos («Ver todo», «Leer más») y ↗ solo para sitios externos.
- Aliados: los enlaces a los sitios de las instituciones se abren en otra pestaña y lo anuncian a
  los lectores de pantalla; en las tarjetas completas el logo usa `alt=""` porque el nombre ya está
  escrito.
- Artículos externos («Leer») se abren en otra pestaña, con el título en el texto del enlace para
  lectores de pantalla.
- Footer: enlaces de navegación de ~32 px de alto (antes 17 px).
- Texto justificado de Quiénes Somos con `hyphens-auto` (sin huecos entre palabras).
- Campos de búsqueda y filtros con `text-base` en móvil (sin zoom en iPhone).
- `/noticias` manda al navegador solo los primeros 240 caracteres de cada resumen, no el texto
  completo de las 291 noticias.

### Eliminado
- `components/page-placeholder.tsx` (sin uso).

### Sin cambios, a propósito
- Paginación: los botones se quedan en 32 px en móvil. Con 40 px, las 9 casillas no caben en 343 px
  de ancho y la barra se partiría en dos líneas. 32 px cumple WCAG 2.2 AA (mínimo 24 px).
- Datos de muestra de `lib/site-data.ts`: siguen como respaldo para el desarrollo local sin Notion.
  En CI nunca se publican (`REQUIRE_NOTION`).
- Imagen del hero a 1920 px: no hay un original más grande que el actual (1100 px).

## 1.6.0 — 3 de diciembre de 2026

Bloque 2 de la auditoría (rendimiento) y alianza audiovisual con Kavilando.

### Agregado
- Banner **«Miradas que tejen paz»** (alianza audiovisual REDIPAZ y Kavilando) en `/multimedia`
  (`components/multimedia/kavilando-alliance.tsx`): texto sobre el azul, los dos logos sobre fondo
  claro (ambos son oscuros o azules sobre transparente) y enlace al canal.
- Los 3 videos largos más recientes del canal de Kavilando, leídos en cada build del feed RSS público
  (`lib/youtube.ts`, sin clave de API): primero la lista `UULF…` (solo videos largos) y, si falla,
  el feed del canal sin Shorts. Se quitan los emojis del inicio de los títulos. Si YouTube no
  responde, la sección muestra solo el banner y el build sigue. Con el rebuild de 6 h, siempre al día.
- `scripts/optimizar-imagenes.mjs` (`--simular`): achica y recomprime `public/images` sin cambiar
  nombres ni formatos, para no romper los enlaces guardados en Notion. Contenido a 1400 px como
  máximo, logos de aliados a 400 px; JPG con mozjpeg (calidad 80), PNG con paleta (calidad 85); solo
  reemplaza si ahorra al menos 5 %. Usa el `sharp` que trae Next.js.

### Cambiado
- `public/images`: 273 de 303 imágenes optimizadas, 82,4 MB → 32,7 MB (−60 %).
- Multimedia paginado por sección: 4 videos por sección (12 al elegir una sola) y «Ver más videos de
  …» suma 6; muestra «Mostrando X de N» (`aria-live`). Se reinicia al buscar o filtrar. El HTML de
  `/multimedia` dibuja 42 miniaturas en lugar de 262.
- Jerarquía de títulos en Multimedia: H2 para la alianza y para «Archivo audiovisual de la red», H3
  por sección y H4 por video.
- Logos de aliados con `loading="lazy"` y `decoding="async"`.

### Documentación
- Guía de eventos: tamaño recomendado de la imagen (1400 px, 500 KB) y que el «Evento pasado» ya es
  automático. Guía de libros: tamaño recomendado de la portada (1000 px, 300 KB).

## 1.5.0 — 3 de diciembre de 2026

Bloque 1 de la auditoría (`docs/auditoria-ui-ux.md`): críticos y quick wins.

### Agregado
- Open Graph y tarjeta de X/Twitter: `metadataBase` (`https://redipaz.org`) y `openGraph` en
  `app/layout.tsx` (imagen por defecto `hero-redipaz.jpg`). Cada noticia define su `openGraph`
  (`type: 'article'`, invitación como imagen o la imagen por defecto, descripción recortada a 200
  caracteres). Constantes compartidas en `lib/seo.ts`.
- `app/sitemap.ts` (páginas del menú + cada noticia, `lastModified` = fecha) y `app/robots.ts`
  (bloquea `/api/`), ambos con `dynamic = 'force-static'` para el export estático.
- Enlace «Saltar al contenido» (primer Tab) hacia `<main id="contenido">`, y `scroll-padding-top`
  para que el encabezado fijo no tape el destino.
- H1 «Repositorio institucional» en `/repositorio` (antes la página empezaba en H2).
- Plazo de respuesta en el formulario («como máximo en 5 días hábiles»), debajo del botón y en la
  pantalla de enviado. Teléfono como enlace `tel:` (`siteInfo.phoneHref`) en Contacto y el footer.

### Cambiado
- Token `--accent-text` (`#9a5a1e`, 5,2:1 sobre el crema) para el texto ámbar sobre fondos claros:
  etiquetas superiores, años, números de objetivos y `hover` de enlaces. `--accent` se mantiene en
  botones, íconos y sobre el azul (footer), donde ya cumple. Contraste mínimo del inicio: 4,96:1
  (antes 2,43:1).
- Foco visible global: `:focus-visible` con contorno de 2 px azul (ámbar dentro de `.bg-primary`).
  Los buscadores y el formulario ya no quitan el contorno (`focus:outline-none`).
- Tarjeta de noticia sin imagen: fondo azul con «REDIPAZ» y la categoría, en lugar de
  `placeholder.svg`. El detalle sin imagen no muestra el recuadro vacío de hasta 85vh.
- Formulario: campos con `text-base` en móvil (evita el zoom de iOS), errores en 14 px con ícono, y
  foco en el primer campo con error al enviar.
- «Ver repositorio» de Publicaciones recientes → «Ver todos los libros» (`/produccion`).

### Corregido
- Menú móvil: cerrado queda `inert` (sus 7 enlaces ya no reciben el foco del teclado sin verse); Esc
  lo cierra y devuelve el foco al botón; `aria-controls`.
- «Próximo evento» con fecha pasada (hora de Colombia) se muestra como «Evento pasado»
  (`markPastEvents()` en `getNoticias()`). Con el rebuild de 6 h, sin tocar Notion.
- `readTitle()` une los saltos de línea de los títulos de Notion (títulos de libros partidos).

### Eliminado
- Ícono de Instagram mientras la cuenta no exista: `siteInfo.social.instagram` vacío y el footer
  filtra las redes sin enlace.
- `generator: 'v0.app'` de los metadatos.

## 1.4.0 — 3 de diciembre de 2026

Auditoría UI/UX del sitio, instituciones aliadas administradas desde Notion y cifras del inicio
calculadas solas.

### Agregado
- «Años de trayectoria» se calcula en cada build: `new Date().getFullYear() - siteInfo.foundedYear`
  (`foundedYear: 1997`, creación de REDUNIPAZ). `Stat.source` acepta `'aliados' | 'trayectoria'`
  y `StatsBand` resuelve el valor con `valueOf()`. Cambia sola el 1 de enero con el rebuild de 6 h.
- Base de Notion **Aliados** (`NOTION_DB_ALIADOS`) para que la red administre las instituciones
  aliadas. Columnas: `Name` (título), `Sigla`, `País` (select), `Sitio web`, `Logo` (URL), `Orden`
  (número) y `Publicado` (checkbox).
- `getAliados()` y `toAliados()` en `lib/notion.ts`: ordena por `Orden` (vacíos al final) y luego
  por nombre (`localeCompare('es')`). Respaldo: `partners` de `lib/site-data.ts`.
- `withFallback()` acepta `optional`: si falta la variable de una base opcional, usa el respaldo
  aunque el build corra en CI (`CI`/`WORKERS_CI`). Un error al consultarla sí detiene el build, como
  en las demás bases. Solo Aliados es opcional.
- `scripts/importar-aliados.mjs` (`--simular`): crea las columnas que falten, renombra la columna de
  título a `Name` y carga `partners` en la base (orden de 10 en 10, idempotente por nombre). Lee la
  lista desde `lib/site-data.ts` por expresión regular: mantener una institución por línea.
- `scripts/verificar-notion.mjs` revisa también la base Aliados (opcional: si la variable está vacía,
  solo avisa).

### Cambiado
- `PartnersSection` y `StatsBand` son componentes de servidor asíncronos que leen `getAliados()`.
  La cifra «Instituciones aliadas» (antes «Universidades aliadas: 15», fijo) se calcula con
  `aliados.length`.
- Tarjeta de aliado sin `href`: se muestra como `div`, sin enlace. Sin país: no muestra esa línea.
- La descripción de «Instituciones aliadas» ya no dice «de Colombia» (el alcance es latinoamericano).

### Documentación
- `docs/auditoria-ui-ux.md`: auditoría UI/UX (escritorio y móvil 375 px) con puntuaciones, hallazgos
  por sección, top 10, plan en 3 fases y checklist de publicación. P-1 (aliados editables) quedó
  implementado.
- `docs/guia-agregar-aliado.md` y, en el README, los pasos de activación de la base Aliados y la
  sexta variable de Notion en Cloudflare.
- `CHANGELOG.md` (este archivo) y `reportes/` con el reporte de avances para los docentes.

## 1.3.0 — 2 de diciembre de 2026

Ajustes de contenido acordados con la red y datos siempre frescos desde Notion.

### Eliminado
- Pestaña «Cátedras y ponencias» de Producción Académica (`ProductionTabs`), junto con su lectura en
  `lib/notion.ts` y sus datos de muestra. La red decidió no volver a publicarla: los videos se
  presentan en Multimedia (ver 1.6.0).

### Corregido
- `pnpm build` borra `.next/cache/fetch-cache` antes de `next build`. Sin esto, el build podía
  reutilizar respuestas de Notion en caché y publicar datos viejos.

### Documentación
- Guías con carpetas por sección en R2 (`imagenes/…`, `documentos/…`) y `docs/guia-subir-libro.md`.

## 1.2.0 — 23 al 24 de noviembre de 2026

Nuevas instituciones aliadas y primeras guías para que el equipo publique sin el desarrollador.

### Agregado
- Dos instituciones aliadas: Universidad Pedagógica Nacional y Politécnico Colombiano Jaime Isaza
  Cadavid, con logos en `public/images/aliados/`.

### Documentación
- `docs/guia-publicar-evento.md` y `docs/guia-subir-documento.md` (copias de las guías de Notion).
- README con la arquitectura actual (export estático, Notion, R2, Workers) y la historia de la
  migración desde el sitio anterior.

## 1.1.0 — 8 al 9 de noviembre de 2026

Primeros ajustes con el sitio ya publicado: actualización automática desde Notion, formulario de
contacto real y correcciones de Noticias.

### Agregado
- Worker `workers/rebuild-cron`: llama al deploy hook de Cloudflare (`DEPLOY_HOOK_URL`) con cron
  `0 5,11,17,23 * * *` (UTC), es decir 12 a. m., 6 a. m., 12 p. m. y 6 p. m. en Colombia.
- `REQUIRE_NOTION`: en CI, si falta `NOTION_TOKEN`, el ID de una base o falla una consulta, el build
  lanza un error en lugar de publicar los datos de muestra. Sigue publicada la última versión buena.
- Formulario de contacto funcional. `workers/site/index.js` atiende `POST /api/contacto`
  (`assets.run_worker_first: ["/api/*"]`) y envía el correo con Cloudflare Email Routing
  (binding `send_email` `CONTACT_EMAIL`), de `formulario@redipaz.org` a `redipazcolombia@gmail.com`,
  con `replyTo` = quien escribe.
- Antispam: campo trampa `website` (si viene lleno se responde `ok` sin enviar) y límite por IP con
  el binding `ratelimits` `CONTACT_LIMITER` (3 envíos por minuto → `429`). Validación en el servidor
  de nombre, correo y longitud del mensaje.

### Corregido
- Paginación de ancho fijo: siempre 7 casillas (`1 … 4 5 6 … 47`), así las flechas no se mueven.
- Paginación compacta, arriba del contenido y sin desborde horizontal en móvil (Noticias y
  Artículos). Tarjetas del Repositorio sin desborde con títulos largos.
- `formatDate()` formatea en UTC: la lista y el detalle mostraban días distintos por la diferencia
  entre el servidor y el navegador (UTC−5).
- Detalle de noticia: el resumen se divide en párrafos (`\n+`), justificados con `hyphens-auto`.

## 1.0.0 — 2 al 5 de noviembre de 2026

Publicación del sitio en redipaz.org.

### Cambiado
- Exportación estática (`output: 'export'`, carpeta `out/`) y despliegue en Cloudflare Workers con
  `wrangler.jsonc` (assets estáticos + Worker). `images.unoptimized: true`.

## 0.2.0 — 4 al 21 de octubre de 2026

Migración del contenido histórico del sitio anterior y contenido real de la red.

### Agregado
- Extracción de los enlaces y recursos del sitio anterior (scripts de scraping, limpieza y
  resolución de enlaces en `scripts/`), base de la migración.
- Integración con Notion (`lib/notion.ts`, `@notionhq/client`): bases Noticias y Eventos, Producción
  Académica, Multimedia y Repositorio, con respaldo en `lib/site-data.ts`. Importación del contenido
  histórico del sitio anterior (711 páginas) con `scripts/importar-notion.mjs`.
- Instituciones reales de la red con logos; imágenes oficiales (logo, banner, favicon).
- Buscadores en Artículos y memorias, Multimedia y Repositorio; filtro por sección en Multimedia.
- Detalle de noticia con la invitación completa (`object-contain`, máx. 85vh).
- Crédito del autor en el footer.

### Cambiado
- Contenido real: estadísticas, línea de tiempo, misión, visión, objetivos y datos de contacto.

## 0.1.0 — 9 al 22 de septiembre de 2026

Diseño y primeras páginas del sitio nuevo.

### Agregado
- Sitio inicial (generado con v0 y reestructurado): Inicio, Quiénes Somos, Noticias y Eventos (con
  detalle `/noticias/[slug]`), Producción Académica, Multimedia, Repositorio y Contáctenos. Navbar y
  footer centralizados en el layout.
