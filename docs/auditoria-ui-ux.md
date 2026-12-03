# Auditoría UI/UX — redipaz.org

**Fecha:** 3 de diciembre de 2026 · **Branch:** `auditoria-ui-ux` · **Alcance:** sitio en vivo (https://redipaz.org) en escritorio (1440 px) y móvil (375 px), y el código en `app/`, `components/`, `app/globals.css` y `lib/site-data.ts`.

**Método.** Recorrido como visitante nuevo, con este objetivo: entender qué es la red, consultar su producción y escribirle o vincular una universidad desde `/contacto`. Además se midieron en el navegador el contraste de cada texto, el foco por teclado, los tamaños táctiles, el peso de los recursos, LCP y CLS. Como referencia se usó la base de UI UX Pro Max: el patrón *Trust & Authority*, el producto *Non-profit*, el estilo *Minimalism & Swiss* y las guías de accesibilidad, formularios, rendimiento y Next.js.

**Decisiones confirmadas por la red (3 de diciembre de 2026):**

- **Alcance:** América Latina. Por ahora todas las instituciones son colombianas, así que el mensaje debe decir las dos cosas: hoy está en Colombia y está abierta a la región.
- **Instituciones aliadas:** son **17** (se sumaron 2). La red quiere poder agregar universidades sin depender del desarrollador, así que la lista y la cifra deben salir de una fuente editable (ver P-1).
- **Plazo de respuesta:** «en el menor tiempo posible, como máximo en 5 días hábiles».
- **Costo de vincularse:** pendiente de consultar. Hasta tener la respuesta, ningún texto dice «sin costo».
- **Instagram:** la cuenta está en desarrollo. Mientras tanto, se quita el ícono.
- **Actualización del sitio:** ya existe un deploy hook en Cloudflare que reconstruye el sitio cada 6 horas (`workers/rebuild-cron`). Lo que cambie en Notion aparece en máximo 6 horas.

**Qué no se toca.** La identidad visual actual (azul marino, ámbar, Lora + Inter, mucho aire) es sobria y coherente, y la red ya la aprobó. **No se propone cambiar la paleta ni la tipografía.** Solo se propone un tono ámbar más oscuro para *texto* sobre fondos claros, porque el actual no cumple el contraste mínimo (ver A-1). Tampoco se trata la pestaña de Cátedras y ponencias: la red decidió no volver a publicarla, y los videos de cátedras y conversatorios se presentan en Multimedia (alianza audiovisual con Kavilando).

---

## 10. Entregables (resumen primero)

### Resumen ejecutivo

1. El sitio se ve profesional, sobrio y coherente. En los primeros segundos se entiende que es una red universitaria sobre paz y memoria, y el rendimiento percibido es muy bueno (LCP ≈ 0,4 s y CLS 0 en la prueba).
2. El fallo más visible está en el contenido de Noticias: **las 6 noticias más recientes se muestran sin imagen** (un recuadro gris), también en el inicio. Además hay **3 «Próximos eventos» que ya pasaron** (12 y 24 de noviembre de 2026). Para un visitante nuevo, eso hace ver el sitio abandonado.
3. La conversión (vincular una universidad o escribir) es débil. El botón principal del inicio dice «Conócenos», no invita a vincularse. El menú no destaca la acción de contacto. El formulario no pregunta el motivo ni tiene aviso de tratamiento de datos (Ley 1581 de 2012).
4. Accesibilidad: el ámbar usado como texto sobre fondo claro tiene un contraste de 2,4:1 (el mínimo es 4,5:1). Con el menú móvil cerrado, sus 7 enlaces siguen recibiendo el foco del teclado sin verse. No hay enlace para saltar al contenido, `/repositorio` no tiene `<h1>` y el foco es casi invisible sobre fondo claro.
5. Rendimiento: las imágenes no se optimizan (`images.unoptimized`). Hay portadas y carteles de 0,8 a 1,5 MB que se muestran a 345 px de ancho, y `/multimedia` carga 262 miniaturas de YouTube en una sola página.
6. Faltan metadatos para compartir (Open Graph), `sitemap.xml` y `robots.txt`. Además, `generator: v0.app` aparece publicado en el HTML.
7. La red pidió poder agregar instituciones aliadas por su cuenta. Ya quedó hecha en esta branch una base «Aliados» en Notion (P-1), que además mantiene la cifra al día sola.
8. Casi todo se arregla con poco esfuerzo: la Fase 1 cabe en uno o dos días de trabajo sin tocar la identidad visual.

### Puntuaciones (0–100)

| Área | Puntuación | Motivo principal |
|---|---|---|
| UI visual | **80** | Identidad sólida y consistente; restan los recuadros grises en las tarjetas y el logo pequeño e ilegible en el encabezado. |
| UX / usabilidad | **68** | Arquitectura clara, pero hay eventos «próximos» vencidos, un enlace equivocado («Ver repositorio» lleva a informes, no a libros) y un Multimedia sin paginar. |
| Accesibilidad | **60** | Contraste del ámbar, foco oculto en el menú móvil, foco débil, sin enlace para saltar al contenido, sin `<h1>` en Repositorio y el menú no se cierra con Esc. |
| Conversión | **50** | No hay un llamado claro a vincularse, el contacto no destaca en el menú y el formulario no pregunta el motivo ni avisa sobre el tratamiento de datos. |
| Contenido | **64** | Buen tono institucional; cifras incoherentes (dice 15 universidades y muestra 17 instituciones); la vocación latinoamericana no se explica junto a una lista solo colombiana; falta una propuesta de valor por público. |
| Rendimiento | **72** | LCP y CLS excelentes en el inicio, pero imágenes pesadas sin optimizar en Noticias y Producción, y Multimedia muy pesado. |

---

## 1. Primera impresión

**Qué entiende un visitante en 5 segundos (escritorio y móvil).** Que es una red de universidades que trabaja por la paz y la memoria en Colombia o Latinoamérica. La foto del auditorio lleno (congreso CLAIP) transmite trayectoria y la tipografía serif da seriedad académica. La franja de cifras (29 años, 120+ eventos, 90+ publicaciones, 15 universidades) refuerza la credibilidad de inmediato. **Esto funciona bien.**

**Qué no queda claro:**

| Pregunta del visitante | ¿Se responde? | Problema |
|---|---|---|
| ¿Qué es? | Sí | «Universidades unidas por la paz y la memoria» es claro, aunque genérico: podría ser el lema de cualquier red. |
| ¿Para quién es? | A medias | El subtítulo habla de «profesores y estudiantes de universidades de América Latina», lo cual es correcto, pero las 17 instituciones visibles son colombianas y el sitio no explica que la red está abierta a toda la región. Una universidad de otro país no sabe si puede entrar, y ningún docente sabe qué gana con hacerlo. |
| ¿Qué hago ahora? | No | Los dos botones son «Conócenos» (ir a leer) y «Ver eventos». Ninguno lleva al objetivo de la red (vincular universidades o personas). El único llamado a la acción real («Súmate a la red») está al final, después de 17 tarjetas de aliados (en móvil, a más de 7.000 px de scroll). |

**Jerarquía visual.** Es correcta: etiqueta, luego H1 serif grande, luego subtítulo, luego el botón ámbar y un segundo botón con borde. El botón ámbar sobre azul tiene buen contraste (6,2:1). El problema no es visual sino de mensaje: el botón con más peso visual («Conócenos») lleva a la acción menos valiosa.

**Veredicto.** El mensaje es específico en el tema (paz y memoria) pero vago en la oferta: no dice qué hace la red en concreto (cátedras, investigación conjunta, publicaciones de libre acceso, semilleros) ni qué se gana al sumarse.

---

## 2. Estructura y navegación

**Arquitectura actual:** Inicio · Quiénes Somos · Noticias y Eventos · Producción Académica · Multimedia · Repositorio · Contáctenos (7 entradas, todas del mismo nivel).

Hallazgos:

- **N-1 · «Contáctenos» no destaca en el menú (Alta).** Es la única acción del sitio y se ve igual que «Multimedia». *Por qué importa:* el objetivo principal queda escondido entre las secciones informativas. *Arreglo:* mostrarlo como botón (ámbar o con borde) al final del menú de escritorio y como botón de ancho completo al pie del menú móvil, con el texto «Vincúlate» o «Contáctanos». *Resultado esperado:* más clics hacia `/contacto` desde cualquier página.
- **N-2 · El enlace «Ver repositorio» de «Publicaciones recientes» lleva al sitio equivocado (Alta).** En `components/home/publications-section.tsx` el enlace apunta a `/repositorio`, que contiene informes de gestión y documentos base, no libros. *Por qué importa:* quien quería ver más libros llega a una lista de informes y se pierde. *Arreglo:* `href: '/produccion'` con el texto «Ver todos los libros». *Resultado esperado:* el recorrido Inicio → Producción funciona como se espera.
- **N-3 · «Producción Académica» y «Repositorio» se confunden (Media).** Para un visitante, «repositorio» significa «donde están las publicaciones». *Arreglo:* renombrar en el menú a «Publicaciones» y «Documentos institucionales» (o «Transparencia»), o dejar un solo «Publicaciones» con un submenú. *Resultado esperado:* menos idas y vueltas entre las dos secciones.
- **N-4 · Multimedia sin paginar (Media).** `/multimedia` dibuja 262 videos en grupos (Eventos 2022, Eventos 2023…) sin límite, con unos 41.000 caracteres de texto. En móvil es un scroll interminable. *Arreglo:* mostrar 4 videos por grupo con un botón «Ver los N videos de esta sección», o paginar con el componente `Pagination` que ya existe. *Resultado esperado:* una página más liviana y fácil de recorrer.
- **N-5 · El menú móvil no se cierra con Esc, no atrapa el foco y sigue enfocable cerrado (Alta; ver A-2).**
- **N-6 · El footer repite el menú, pero sus enlaces miden 17 px de alto (Baja).** Cumplen WCAG 2.5.8 gracias al espaciado, pero son incómodos en pantallas táctiles. *Arreglo:* `py-1.5` o `space-y-3` con `inline-block py-1`.
- **N-7 · Enlace de Instagram roto (Media).** En `siteInfo.social.instagram` el valor es `https://instagram.com` a secas, sin cuenta. *Por qué importa:* lleva al inicio de Instagram, se ve descuidado y resta credibilidad. *Arreglo (confirmado: la cuenta aún no existe):* quitar Instagram de la lista `socials` en `site-footer.tsx` y dejar `instagram: ''` en `siteInfo`. Mejor aún, filtrar las redes con `href` vacío, para que el ícono aparezca solo cuando la cuenta exista y se llene el dato. *Resultado esperado:* ningún enlace sin destino.
- **N-8 · Rutas de conversión largas.** Hoy el recorrido es Inicio → (scroll largo) → «Súmate a la red» → Contacto → un formulario genérico. Lo ideal: Inicio → «Vincular mi universidad» (en el hero) → Contacto con el motivo ya seleccionado (`/contacto?motivo=vincular`). Son dos clics en lugar de un scroll de 7.000 px.

**Secciones que faltan para una red académica:**

- **Cómo vincularse:** 3 pasos, requisitos y lo que se compromete y se recibe. Hoy no existe en ningún lugar. Es la objeción principal de una universidad.
- **Preguntas frecuentes (FAQ):** ¿Cuánto cuesta? ¿Quién puede participar? ¿Hay que firmar un convenio? Ver la sección 8.
- **Contacto para prensa o enlaces institucionales:** opcional.

**Secciones que sobran o están desordenadas:** «Instituciones aliadas» aparece completa en Inicio y en Quiénes somos (17 tarjetas cada vez). En Inicio conviene una franja compacta de logos, con «Ver todas» hacia Quiénes somos.

---

## 3. Diseño visual y sistema de diseño

**Lo que está bien (conservar):**

- La paleta de azul marino `oklch(0.32 0.055 258)`, ámbar `oklch(0.72 0.13 62)` y fondo crema es sobria e institucional. Coincide con lo que la base de datos recomienda para el patrón *Trust & Authority* (azul de confianza, acento reservado para la acción).
- Lora (titulares) e Inter (texto) es una pareja editorial y académica correcta, equivalente a la que sugiere la herramienta (serif académica + sans legible). **No se recomienda cambiarla.**
- Hay un ritmo consistente: secciones con `py-20`, contenedor `max-w-6xl`, el patrón etiqueta + H2 + descripción repetido con `SectionHeading`, tarjetas `rounded-xl border` y radio de 0,5 rem.
- No se usan emojis como íconos (todos son de Lucide), y los estados hover tienen transiciones.

**Problemas:**

- **V-1 · El ámbar como color de texto sobre fondo claro no se lee (Alta).** Las etiquetas superiores («ACTUALIDAD», «PRODUCCIÓN ACADÉMICA»), los años de los libros, los años de la línea de tiempo, los números de los objetivos y los hover `hover:text-accent` tienen un contraste de **2,43:1** (#DE9046 sobre #F7F9FB). *Arreglo, sin cambiar la identidad:* agregar un token solo para texto, `--accent-text: #9A5A1E` (≈ `oklch(0.53 0.1 58)`, contraste de **5,2:1** sobre el crema), y usarlo en `text-accent` cuando el fondo es claro. El ámbar actual se mantiene en botones, viñetas, íconos y en todo lo que va sobre el azul (4,96:1, que ya cumple). *Resultado esperado:* cumple AA y conserva el tono cálido.
- **V-2 · Tarjetas de noticias con recuadro gris (Crítica para la percepción).** Las 6 noticias más recientes (y las 3 del inicio) no tienen imagen en Notion y se ve `placeholder.svg`: un cuadro gris con un ícono genérico. En total hay 39 de 291 noticias sin imagen. *Arreglo:* (a) en Notion, subir la invitación o una foto; (b) en el código, cambiar el placeholder por uno de marca, por ejemplo un fondo azul con el logo de REDIPAZ en blanco y la categoría («Evento», «Noticia»). En el detalle de la noticia, si no hay imagen, no mostrar ninguna en lugar de un recuadro gris de hasta 85vh. *Resultado esperado:* que el sitio se vea «vivo» aunque falte una imagen.
- **V-3 · Logo del encabezado pequeño e ilegible (Media).** El PNG de 250×187 se muestra a 75×56 px y el texto «RediPaz» en cursiva casi no se lee, sobre todo en móvil. *Arreglo:* poner junto al logo el texto «REDIPAZ» en Lora semibold (oculto en pantallas de menos de 360 px si no cabe), o pedir a la red una versión horizontal del logo en SVG. *Resultado esperado:* reconocimiento de marca inmediato.
- **V-4 · Tres estilos distintos de etiqueta en las tarjetas (Baja).** En `event-card.tsx` «Próximo evento» es ámbar, «Evento pasado» es gris y «Noticia» es azul. En el detalle, el tipo va en gris y la categoría en ámbar, con los colores al revés que en la tarjeta. *Arreglo:* un componente `Badge` único con las variantes `upcoming` (ámbar), `neutral` (gris) y `info` (azul), usado igual en la tarjeta y en el detalle.
- **V-5 · Botones definidos a mano en muchos lugares (Baja).** El botón ámbar «h-12 rounded-lg bg-accent…» está copiado en `hero.tsx`, `join-cta.tsx` y `contact-form.tsx`. Ya existe `components/ui/button.tsx` (shadcn), pero casi no se usa. *Arreglo:* unificar con `buttonVariants` y agregar las variantes `cta` (ámbar) y `outline-inverse` (para el hero). Así un cambio de estilo (foco, tamaño) se hace en un solo lugar.
- **V-6 · Tres buscadores con el foco en ámbar sobre blanco (Media).** En Producción, Repositorio y Multimedia, `focus:border-accent focus:outline-none` quita el anillo de foco y deja un borde ámbar de 2,4:1. *Arreglo:* usar el mismo `inputClass` del formulario de contacto (anillo visible) y sacarlo a un componente `SearchInput` común.
- **V-7 · Texto justificado en «Quiénes somos» (Baja).** `text-justify` sin `hyphens-auto` en misión, visión, introducción y línea de tiempo crea huecos irregulares entre palabras, sobre todo en móvil. *Arreglo:* agregar `hyphens-auto` (como ya se hizo en el detalle de noticias) o usar `text-left` por debajo de `sm`.

**Componentes para unificar:** Button (CTA, secundario, inverso), Badge de tipo de noticia, SearchInput, EmptyState (el recuadro con borde punteado y «No hay resultados…» está repetido 9 veces) y la cabecera de página (el patrón etiqueta + H1 + descripción está copiado en 5 páginas: debería ser `PageHeading`, la versión H1 de `SectionHeading`).

**Componentes para eliminar:** `components/page-placeholder.tsx` («En construcción») si ya no se usa; los datos de ejemplo de `lib/site-data.ts` (noticias, artículos, videos, informes y spotifyEmbeds de prueba, como la «Nueva alianza con la Universidad de São Paulo») si ya no sirven de respaldo, porque alguien podría publicarlos por error; y la línea `generator: 'v0.app'` de `app/layout.tsx`.

---

## 4. Conversión y CTAs

### Inventario de CTAs

| Ubicación | Texto actual | Destino | Evaluación |
|---|---|---|---|
| Hero (principal, ámbar) | Conócenos → | /quienes-somos | **Débil.** Es la acción de menor valor y tiene el mayor peso visual. |
| Hero (secundario) | Ver eventos | /noticias | Aceptable, pero «eventos» no coincide con «Noticias y eventos». |
| Noticias (inicio) | Ver todo ↗ | /noticias | Correcto; el ícono ↗ sugiere un enlace externo, mejor →. |
| Publicaciones (inicio) | Ver repositorio ↗ | /repositorio | **Equivocado** (N-2). |
| Aliados | Cada tarjeta enlaza al sitio de la universidad | externo | Sin `target`/`rel` ni indicación de que es un enlace externo; el visitante sale del sitio sin aviso. |
| Bloque final | Contáctanos → | /contacto | Es el CTA correcto, pero va al final, el texto es genérico y no dice qué pasa después. |
| Tarjetas de documentos | Descargar | PDF | Bien; falta el tamaño en algunos y el aviso de que abre un PDF. |
| Libros sin enlace | «Descarga disponible pronto» | — | Callejón sin salida: 6 casos en Producción. |
| Formulario | Enviar mensaje | POST | Correcto. |

**CTAs que compiten o confunden.** En el hero, «Conócenos» y «Ver eventos» compiten entre sí y ninguno es de conversión. El bloque «Súmate a la red» mezcla tres públicos (docente, investigador, estudiante) con un solo destino genérico.

### Formulario de contacto (`components/contact/contact-form.tsx`)

Lo que está bien: etiquetas visibles con `htmlFor`, `autoComplete`, validación con mensajes junto a cada campo, `aria-invalid` y `aria-describedby`, honeypot, conserva lo escrito si falla, ofrece el correo como alternativa ante un error y muestra una pantalla de éxito clara.

Problemas:

- **F-1 · Sin aviso de tratamiento de datos (Alta).** En Colombia aplica la Ley 1581 de 2012 (habeas data): al recolectar nombre y correo hay que informar la finalidad. *Arreglo:* bajo el botón, «Usaremos tus datos solo para responder tu mensaje. No los compartimos con terceros.» y un enlace a una política breve (puede ser una sección de `/contacto` o un PDF del repositorio). *Resultado esperado:* cumplimiento legal y más confianza para quien escribe.
- **F-2 · No pregunta el motivo (Alta para la conversión).** Sin ese dato, la red no puede priorizar las solicitudes de vinculación. *Arreglo:* agregar un campo «¿Sobre qué nos escribes?» con las opciones «Vincular mi universidad u organización», «Participar en un semillero o evento», «Proponer una publicación o colaboración», «Prensa» y «Otro». Debe leer `?motivo=` de la URL para que los CTAs lleguen con la opción ya marcada. Opcionalmente, el campo «Institución». Siguen siendo 4 o 5 campos, una fricción baja.
- **F-3 · Texto de 14 px en los campos en móvil (Media).** En iOS, Safari hace zoom automático al enfocar un campo con fuente menor de 16 px. *Arreglo:* `text-base sm:text-sm` en `inputClass`.
- **F-4 · Errores solo en color y en 12 px (Media).** El borde rojo y el texto `text-xs` son poco visibles, y al enviar con errores el foco no se mueve. *Arreglo:* subir los mensajes a `text-sm`, agregar el ícono `AlertCircle` y, al fallar, enfocar el primer campo con error (`ref.focus()`).
- **F-5 · El teléfono no es un enlace (Baja).** En `/contacto` y en el footer, «+57 305 4784787» es texto plano. *Arreglo:* `href="tel:+573054784787"` y, si la red lo usa, un enlace a WhatsApp (`https://wa.me/573054784787`).
- **F-6 · No dice cuándo responderán (Baja).** «Te responderemos pronto» es vago. *Arreglo (plazo confirmado):* «Te responderemos en el menor tiempo posible, como máximo en 5 días hábiles.», bajo el botón y en la pantalla de «¡Mensaje enviado!».

### Oferta y CTA principal propuestos

- **Oferta:** «Vincula tu universidad a la red académica que desde 1997 articula investigación, cátedras y publicaciones abiertas sobre paz y memoria, desde Colombia y abierta a toda América Latina.»
- **CTA principal (hero, ámbar):** «Vincular mi universidad» → `/contacto?motivo=vincular`.
- **CTA secundario (hero, con borde):** «Ver publicaciones» → `/produccion`. Es la producción lo que demuestra el valor de la red.
- **Estructura del inicio orientada a la conversión** (patrón *Trust & Authority*: Hero → Prueba → Oferta → CTA claro):
  1. Hero con la oferta y dos CTAs.
  2. Franja de cifras: ya existe; «17 instituciones aliadas», calculado desde la lista (P-1).
  3. **Nuevo:** «Qué hace la red», con 3 o 4 bloques (Investigación conjunta · Cátedras y eventos · Publicaciones de libre acceso · Semilleros), cada uno con un enlace a su sección.
  4. Noticias y eventos: solo los próximos, o los 3 más recientes con imagen.
  5. Publicaciones recientes.
  6. Franja compacta de logos de aliados con «Ver las N instituciones» (N calculado).
  7. **Nuevo:** «Cómo vincularse en 3 pasos», con un CTA.
  8. **Nuevo:** FAQ corta (4 o 5 preguntas).
  9. Bloque final «Súmate a la red», con un CTA para instituciones y otro para personas.

---

## 5. Contenido y copywriting

Hallazgos:

- **C-1 · Cifras que no cuadran (Alta para la credibilidad).** Las cifras dicen «15 Universidades aliadas» y la sección de aliados muestra **17** instituciones (confirmado por la red: se sumaron 2), entre ellas una editorial (Kavilando). *Arreglo:* calcular el número desde la lista de aliados (`partners.length`), con el texto «Instituciones aliadas» (no todas son universidades), para que no vuelva a desfasarse cuando la red agregue más (ver P-1). Revisar con la red las cifras de «120+ eventos» (en Notion hay 131 eventos pasados) y «90+ publicaciones»: también podrían calcularse desde Notion.
- **C-2 · Alcance latinoamericano sin explicar (Media).** Confirmado: la vocación de la red es latinoamericana, pero hoy todas las instituciones son colombianas y la red se presenta como REDIPAZ-Colombia. El sitio dice «América Latina» en el hero y en Quiénes somos y «Colombia» en la introducción, sin unir las dos ideas, y el visitante lo lee como una contradicción. *Arreglo:* una fórmula única en todo el sitio: «nacida en Colombia, abierta a toda América Latina». Usarla en el hero, en Quiénes somos, en la FAQ («¿Puede vincularse una universidad de otro país?») y en el bloque final. El país en cada tarjeta de aliado ya está preparado para cuando entren instituciones de otros países. *Resultado esperado:* una universidad extranjera entiende que puede escribir.
- **C-3 · «Próximo evento» vencido (Alta).** Tres noticias marcadas como «Próximo evento» tienen fecha del 12 y el 24 de noviembre de 2026 (hoy es 3 de diciembre). El tipo se elige a mano en Notion, y nadie lo cambia cuando el evento pasa. *Arreglo:* al generar el sitio, si `type === 'proximo-evento'` y la fecha ya pasó, mostrarlo como «Evento pasado» (en `toNewsItems` de `lib/notion.ts`). Como el deploy hook ya reconstruye el sitio cada 6 horas, un evento deja de figurar como «próximo» como mucho 6 horas después de su fecha, sin tocar Notion. *Resultado esperado:* el filtro «Próximo evento» siempre es confiable.
- **C-4 · Títulos con saltos de línea dentro (Baja).** «El primer gobierno progresista\nen Colombia (2022–2026)…» viene de Notion con saltos de línea. *Arreglo:* `.replace(/\s+/g, ' ')` al leer los títulos en `lib/notion.ts`.
- **C-5 · Introducción de «Quiénes somos» larga y abstracta (Media).** Tres párrafos justificados con «procesos organizativos», «diálogo de saberes» y «defensa de los territorios», sin ningún dato concreto. *Arreglo:* empezar con una frase concreta y una lista de lo que hace la red.
- **Prueba social:** hay cifras y logos (bien), pero no hay testimonios ni voces de docentes o estudiantes. Una cita corta de un rector, docente o semillerista, con nombre, cargo y foto, aportaría mucho.
- **Precios:** no aplica. Pero «¿cuesta algo vincularse?» es una duda real que hoy no se responde: incluirla en la FAQ.
- **Objeciones sin respuesta:** requisitos, costo, compromiso de tiempo, si hace falta un convenio y quién coordina la red.

### Reescritura de los 5 textos más débiles

| # | Texto actual | Propuesta | Por qué |
|---|---|---|---|
| 1 | Hero, subtítulo: «Articulamos profesores y estudiantes de universidades de América Latina para construir conocimiento sobre paz, memoria histórica y reconciliación.» | «Desde 1997 unimos universidades e instituciones para investigar, enseñar y publicar en acceso abierto sobre paz, memoria y justicia social. Nacimos en Colombia y estamos abiertos a toda América Latina.» | Concreto (año, qué se hace) y explica el alcance sin contradicción. Sin cifra fija en el texto, para que no se desactualice cuando entren más instituciones (la cifra ya está en la franja de estadísticas). |
| 2 | Hero, botón principal: «Conócenos» | «Vincular mi universidad» (y como secundario, «Ver publicaciones») | Orienta a la acción y al objetivo de la red. |
| 3 | Bloque final: «Súmate a la red. ¿Eres docente, investigador o estudiante interesado en la paz y la memoria? Escríbenos y forma parte de la comunidad.» + «Contáctanos» | «Súmate a REDIPAZ. Las universidades, grupos de investigación y semilleros de la red comparten cátedras, investigaciones y publicaciones, en Colombia y en toda América Latina.» + botones «Vincular mi institución» y «Participar como docente o estudiante» | Nombra el beneficio, el alcance y separa los públicos. **Pendiente:** si la red confirma que vincularse no tiene costo, agregar «Vincularse no tiene costo.», que responde la objeción principal. |
| 4 | Contacto, H1 y subtítulo: «Hablemos de paz y academia» / «…Déjanos tu mensaje y te responderemos pronto.» | «Escríbenos o vincula tu institución» / «Cuéntanos si quieres vincular tu universidad, sumarte a un semillero o proponer una publicación. Te responderemos en el menor tiempo posible, como máximo en 5 días hábiles.» | Dice qué se puede hacer y cuándo llegará la respuesta (plazo confirmado por la red). |
| 5 | Quiénes somos, H1: «Una red latinoamericana al servicio de la paz» | «Casi tres décadas de academia por la paz, desde Colombia para América Latina» | Concreto, coherente con la historia (REDUNIPAZ, 1997) y con el alcance confirmado. |

---

## 6. Accesibilidad (WCAG 2.2 AA)

| ID | Problema | Criterio | Severidad | Arreglo |
|---|---|---|---|---|
| A-1 | El ámbar como texto sobre fondo claro tiene un contraste de **2,43:1** (etiquetas, años, números de objetivos). Incluso los años de la línea de tiempo, que son texto grande, quedan por debajo de 3:1. | 1.4.3 | **Alta** | Token `--accent-text: #9A5A1E` (5,2:1) para el texto sobre fondo claro (ver V-1). |
| A-2 | **El menú móvil cerrado sigue en el orden de tabulación:** con `opacity-0` y `pointer-events-none`, sus 7 enlaces reciben el foco sin verse (comprobado por debajo de 1024 px: el 3.er Tab cae en «Noticias y Eventos», que está invisible). | 2.4.7, 2.4.11 | **Crítica** | Agregar `inert={!open}` (o `hidden`/`invisible` cuando está cerrado) al contenedor; cerrar con Esc; devolver el foco al botón; usar `aria-controls`. |
| A-3 | Foco poco visible: `outline-ring/50` da un contorno ámbar al 50 % de opacidad y 1 px (≈1,6:1 sobre crema). Los buscadores quitan el contorno (`focus:outline-none`). | 2.4.7, 1.4.11 | Alta | En `globals.css`: `:focus-visible { outline: 2px solid var(--primary); outline-offset: 2px }` y, sobre fondos oscuros (hero, footer, bloque final), `outline-color: var(--accent)`. |
| A-4 | No hay enlace «Saltar al contenido», y el menú tiene 8 elementos antes del contenido. | 2.4.1 | Media | `<a href="#contenido" class="sr-only focus:not-sr-only …">Saltar al contenido</a>` y `<main id="contenido">`. |
| A-5 | `/repositorio` no tiene `<h1>` (empieza en H2). | 1.3.1, 2.4.6 | Media | Agregar una cabecera de página con H1 «Repositorio institucional». |
| A-6 | Tabs de Producción: `role="tab"` sin `aria-controls`, sin `id` en el panel ni navegación con flechas; los dos tabs quedan en el orden de tabulación. | 4.1.2 | Media | Implementar el patrón de tabs de WAI-ARIA, o usar `Tabs` de shadcn/Radix, que ya lo trae. |
| A-7 | Las imágenes de las tarjetas usan como `alt` el título, que también aparece en el H3: un lector de pantalla lo lee dos veces. Además hay tres enlaces por tarjeta al mismo destino (imagen, título y «Leer más»). | 1.1.1, 2.4.4 | Baja | `alt=""` en la imagen de la tarjeta y que la imagen y «Leer más» tengan `tabIndex={-1}` y `aria-hidden`, o hacer toda la tarjeta clicable con un solo enlace. |
| A-8 | Los enlaces de aliados no avisan que abren un sitio externo. | 3.2.5 (AAA, buena práctica) | Baja | Ícono ↗ y `<span class="sr-only">(sitio externo)</span>`. |
| A-9 | No respeta `prefers-reduced-motion`: el zoom de las imágenes al pasar el mouse y la transición del menú siguen activos. | 2.3.3 (AAA) | Baja | `motion-safe:group-hover:scale-105`. |
| A-10 | Los campos del formulario tienen texto de 14 px en móvil (zoom en iOS) y los errores de 12 px se distinguen casi solo por el color. | 1.4.4, 1.4.1 | Media | Ver F-3 y F-4. |
| A-11 | Botones de paginación de 32×32 px en móvil: cumplen el mínimo de 24 px de WCAG 2.5.8, pero están por debajo de los 44 px recomendados. | 2.5.8 / buena práctica | Baja | `size-10` en móvil; caben 9 × 40 px + huecos en 343 px. |
| A-12 | `<html lang="es">` está bien. Los títulos de los iframes y los `aria-label` de las redes sociales y de los botones de reproducir están bien. | — | — | Nada que corregir. |

En móvil (375 px) no hay scroll horizontal (`scrollWidth = 375`) ni texto cortado, y los botones del hero miden 48 px de alto.

---

## 7. Rendimiento y calidad técnica visible

**Mediciones en el sitio en vivo (inicio, conexión rápida):** LCP **≈ 0,4 s** (imagen del hero, 136 KB, con `priority`), CLS **0,000**, 19 scripts, unos 3,5 MB transferidos en total contando las páginas que se precargan. El HTML del inicio pesa 99 KB.

| ID | Problema | Impacto | Prioridad | Recomendación |
|---|---|---|---|---|
| R-1 | `images.unoptimized: true`: las portadas y los carteles de `public/images/contenido` (277 archivos, **73 MB**, 71 de ellos PNG) se sirven a tamaño completo. En el inicio, dos portadas pesan 813 KB y 841 KB y se muestran a 345 px. | LCP en Noticias y Producción, datos móviles | **Alta** | Optimizar en el build: un script con `sharp` en el paso de descarga (ya existe un proceso que guarda las imágenes en `images/contenido`) que genere WebP de 480 y 960 px. Alternativa: el *custom loader* que documenta `node_modules/next/dist/docs/01-app/02-guides/static-exports.md` (sección «Image Optimization»), apuntando a Cloudflare Image Transformations (`/cdn-cgi/image/width=…,format=auto/`), si el plan de Cloudflare lo permite. Ahorro esperado: más del 80 % por imagen. |
| R-2 | `/multimedia` dibuja 262 miniaturas de YouTube de una vez (`loading="lazy"` evita descargarlas todas, pero el DOM y el RSC son grandes: 77 KB de payload). | INP y memoria en móviles de gama baja | Media | Paginación o «ver más» por grupo (N-4). |
| R-3 | El RSC de `/noticias` (215 KB sin comprimir) incluye los 291 resúmenes completos, y se precarga desde el menú en todas las páginas. | Datos móviles | Baja | Mandar al cliente solo los campos de la tarjeta y recortar `excerpt` a unos 200 caracteres en la lista. |
| R-4 | Los logos de aliados se cargan sin `loading="lazy"` y sin `width`/`height` (el de UPN mide 1397×1362 para mostrarse a 57 px, 102 KB; el de UNICLARETIANA, 142 KB). | Peso del inicio | Media | `loading="lazy"`, `decoding="async"`, y convertirlos a WebP de 200 px (en conjunto bajan de 656 KB a unos 60 KB). |
| R-5 | El hero mide 1100 px de ancho y se muestra a 1440 px: se ve suave en pantallas retina. | Calidad visual | Baja | Exportarlo a 1920 px en WebP (≈ 150 KB) con un `srcset` de 960 px para móvil. |
| R-6 | Las fuentes Inter y Lora se cargan completas con `display: swap`, por lo que hay un pequeño cambio de fuente (no se midió CLS). | — | Baja | Correcto; opcional: `adjustFontFallback` (por defecto). |
| R-7 | Falta SEO técnico visible: no hay `og:*` (al compartir en WhatsApp o Facebook sale sin imagen), ni `canonical`, ni `sitemap.xml`, ni `robots.txt`, y está `generator: v0.app`. | Difusión de las noticias en redes | **Alta** (el público comparte mucho por WhatsApp) | `metadataBase: new URL('https://redipaz.org')` + `openGraph` en `layout.tsx` y por noticia en `generateMetadata` (con la imagen de la invitación); `app/sitemap.ts` y `app/robots.ts` (funcionan con `output: 'export'`); quitar `generator`. |

**Experiencia móvil:** no hay scroll horizontal, el menú se abre bien y los botones principales miden 48 px. Riesgos: la longitud del inicio (8.030 px), Multimedia interminable y el zoom de iOS en el formulario.

**Core Web Vitals:** LCP y CLS están bien en el inicio. El riesgo real de LCP está en `/noticias/[slug]` (la invitación de hasta 1,5 MB es el elemento LCP) y en `/produccion` (portadas de 800 KB o más). El riesgo de INP está en `/multimedia` por el tamaño del DOM.

---

## 8. Auditoría por secciones

| Sección | Problema encontrado | Impacto en usuario/conversión | Severidad | Recomendación concreta | Ejemplo o copy mejorado |
|---|---|---|---|---|---|
| Header | «Contáctenos» se ve igual que el resto; logo ilegible a 56 px; menú móvil enfocable cerrado y sin Esc | La acción principal pasa desapercibida; barrera para usuarios de teclado | Alta | CTA de botón al final del menú; texto «REDIPAZ» junto al logo; `inert` y Esc en el menú móvil | Botón «Vincúlate» (ámbar, `h-10`) |
| Hero | El CTA principal lleva a «Quiénes somos»; el subtítulo dice «América Latina» sin aclarar que hoy la red está en Colombia | No convierte; el alcance se lee como contradicción | Alta | Cambiar el CTA y el subtítulo | «Vincular mi universidad» / «Ver publicaciones»; subtítulo en la sección 5 #1 |
| Propuesta de valor | No existe: se pasa del hero a las cifras sin decir qué hace la red | El visitante no sabe qué gana al vincularse | Alta | Nueva sección «Qué hace la red», con 4 bloques e íconos de Lucide | «Investigación conjunta · Cátedras y eventos · Publicaciones de libre acceso · Semilleros» |
| Beneficios | No hay beneficios explícitos para universidades, docentes ni estudiantes | Sin motivo para escribir | Media | Dentro de «Cómo vincularse», una lista corta por público | «Tu universidad: coautoría en publicaciones, sede de cátedras, visibilidad en la red.» |
| Prueba social (cifras y aliados) | 15 frente a 17; 17 tarjetas grandes repetidas en Inicio y Quiénes somos; enlaces externos sin aviso | Duda sobre la credibilidad; scroll excesivo en móvil | Media | Lista y cifra desde una base editable por la red (P-1); en Inicio, una franja de logos en escala de grises (color al pasar el mouse) en 2 filas, con «Ver las N instituciones» | «17 instituciones aliadas» (calculado) |
| Producto/servicios (Noticias, Publicaciones, Multimedia, Repositorio) | Tarjetas sin imagen; «próximos» vencidos; «Ver repositorio» equivocado; Multimedia sin paginar; 6 libros «disponible pronto» | Sensación de abandono; recorridos rotos | **Crítica** (imágenes y fechas) / Alta | Placeholder de marca; tipo automático según la fecha; corregir el enlace; paginar; ocultar o explicar los libros sin PDF | «Ver todos los libros →»; «Solicitar ejemplar» (mailto) en lugar de «disponible pronto» |
| Precios | No aplica (red sin ánimo de lucro) | La duda del costo queda sin responder | Media | Responder en la FAQ y en el bloque final cuando la red lo confirme | **Pendiente de consulta.** Si no tiene costo: «Vincularse a REDIPAZ no tiene costo.» Si lo tiene: explicar qué incluye y cómo se paga. |
| Testimonios | No existen | Falta una voz humana que respalde | Media | 2 o 3 citas cortas (docente, estudiante de semillero, directivo), con nombre, cargo, institución y foto con permiso | «“La red nos permitió publicar con otras seis universidades.” — Docente, UNAULA» (texto de ejemplo, no una cita real; hay que recogerla) |
| FAQ | No existe | Las objeciones (costo, requisitos, convenio) quedan sin resolver y llegan como correos | Media | 5 preguntas con `<details>` (accesible y sin JavaScript) en Inicio o en Contacto | ¿Quién puede vincularse? ¿Tiene costo? ¿Hace falta un convenio? ¿Cómo participo como estudiante? ¿Cómo propongo una publicación? |
| CTA final | Genérico; mezcla tres públicos; va después de 17 tarjetas | Pocos lo ven y no orienta | Alta | Dos botones (institución y persona) con `?motivo=`; poner una versión corta también después de «Qué hace la red» | Ver la sección 5 #3 |
| Formulario | Sin motivo; sin aviso de datos personales; 14 px en móvil; errores débiles | Solicitudes sin clasificar; riesgo legal; zoom en iOS | Alta | F-1 a F-6 | «¿Sobre qué nos escribes?» + aviso de la Ley 1581 |
| Footer | Instagram roto (la cuenta aún no existe); teléfono sin `tel:`; enlaces de 17 px; la descripción repite la misión completa | Pérdida de credibilidad; fricción para llamar | Media | Ocultar las redes sin enlace; `tel:` y WhatsApp; más alto táctil; una frase corta | «Red Interuniversitaria por la Paz · Desde Colombia para América Latina, desde 1997.» |
| Detalle de noticia | Placeholder gris de hasta 85vh cuando no hay imagen; sin OG; sin navegación a la noticia anterior o siguiente ni CTA | Mala impresión; al compartir no sale imagen; recorrido cortado | Alta | Ocultar la imagen si falta; `openGraph.images`; al final, «¿Quieres participar en eventos como este? Escríbenos» y 3 noticias relacionadas | «Participa en el próximo evento → Contáctanos» |
| Contacto (página) | H1 abstracto; sin plazo de respuesta; teléfono sin enlace | Duda sobre si alguien responderá | Media | Copy de la sección 5 #4; F-5 y F-6 | «Te responderemos en el menor tiempo posible, como máximo en 5 días hábiles.» |
| Quiénes somos | H1 «latinoamericana»; introducción larga y justificada; los aliados se repiten | Mensaje difuso | Media | H1 de la sección 5 #5; `hyphens-auto`; un CTA al final de la página | «¿Tu universidad comparte estos objetivos? Vincúlate →» |
| Repositorio | Sin H1; la etiqueta «Repositorio» es ambigua frente a Producción | Orientación y accesibilidad | Media | H1 «Repositorio institucional» con una descripción | «Informes de gestión, estatutos y convenios de la red.» |

---

## 9. Priorización

### Top 10 problemas (por impacto y facilidad)

| # | Problema | Impacto | Esfuerzo |
|---|---|---|---|
| 1 | El menú móvil cerrado sigue recibiendo el foco del teclado (A-2) | Crítico (a11y) | 15 min |
| 2 | «Próximos eventos» vencidos (C-3) | Crítico (credibilidad) | 30 min (el rebuild cada 6 h ya existe) |
| 3 | Tarjetas con placeholder gris (V-2) | Crítico (percepción) | 1 h código + carga en Notion |
| 4 | Contraste del ámbar como texto (A-1, V-1) | Alto (a11y) | 30 min |
| 5 | CTA del hero y del menú no orientados a vincularse (N-1, sección 4) | Alto (conversión) | 1 h |
| 6 | Enlace «Ver repositorio» equivocado e Instagram roto (N-2, N-7) | Alto (recorridos rotos) | 5 min |
| 7 | Formulario: motivo + aviso de datos + 16 px en móvil (F-1, F-2, F-3) | Alto (conversión y cumplimiento legal) | 2 h (incluye ajustar el Worker para el nuevo campo) |
| 8 | Open Graph, sitemap, robots, quitar `v0.app` (R-7) | Alto (difusión) | 1–2 h |
| 9 | Imágenes sin optimizar (R-1, R-4) | Alto (rendimiento móvil) | 3–4 h |
| 10 | Cifra de aliados desactualizada y alcance sin explicar (C-1, C-2) | Medio (credibilidad) | 20 min para el copy y la cifra calculada; la base editable de aliados (P-1) es una mejora estratégica |

### Quick wins (hoy, bajo esfuerzo)

- `inert={!open}` y Esc en el menú móvil.
- Token `--accent-text` y su uso en las etiquetas, años y números.
- `href: '/produccion'` en Publicaciones recientes; ocultar Instagram hasta que la cuenta exista.
- `tel:` en el teléfono; `text-base sm:text-sm` en los campos.
- Calcular la cifra de aliados desde `partners.length`.
- Quitar `generator: 'v0.app'`; agregar `metadataBase` y `openGraph` básicos.
- Enlace «Saltar al contenido» y H1 en Repositorio.
- Foco visible global (`:focus-visible`) y quitar `focus:outline-none` de los buscadores.
- Normalizar los espacios en los títulos de Notion.
- Tipo «Próximo evento» automático según la fecha.

### Mejoras estratégicas

- Reestructurar el inicio con «Qué hace la red», «Cómo vincularse», FAQ y el doble CTA (sección 4).
- Formulario con motivo e institución, y el Worker reenviando el motivo en el asunto del correo para que la red pueda clasificarlo.
- Pipeline de imágenes (WebP con varios tamaños) en el script que descarga el contenido de Notion.
- Testimonios reales (hay que recogerlos con la red).
- Unificar componentes: Button, Badge, SearchInput, EmptyState y PageHeading.
- Multimedia paginado o con «ver más» por grupo.
- Renombrar Producción y Repositorio en el menú (tras validarlo con la red).
- **Aliados editables por la red (P-1, pedido por la red): implementado en esta branch.**

### P-1 · Que la red pueda agregar instituciones aliadas

**Qué está mal.** La lista de 17 aliados está escrita a mano en `lib/site-data.ts` (`partners`) y la cifra de la franja de estadísticas (`stats`) es un número fijo, desconectado de la lista. Cada institución nueva exige un cambio de código y un deploy, y la cifra ya se desfasó una vez (dice 15 y hay 17).

**Por qué importa.** La red quiere sumar universidades, también de otros países, sin depender del desarrollador. La lista de aliados es la principal prueba social del sitio, y una lista o una cifra desactualizada resta credibilidad justo ante las instituciones que se quiere atraer.

**Cómo se corrigió** (implementado en la branch `auditoria-ui-ux`, con el mismo patrón que las otras 4 bases de Notion y sin servicios nuevos):

1. Crear en Notion una quinta base, **«Aliados»**, con estas propiedades: `Name` (título, como en las demás bases), `Sigla` (texto), `País` (select), `Sitio web` (URL), `Logo` (URL a `archivos.redipaz.org/imagenes/aliados/…`, igual que las portadas), `Orden` (número, opcional) y `Publicado` (checkbox, para preparar una alianza antes de anunciarla).
2. Agregar `NOTION_DB_ALIADOS` a `DB_IDS` en `lib/notion.ts` y una función `getAliados()` con la misma lógica de respaldo: si falla Notion, usar `partners` de `site-data.ts`.
3. Hacer que `PartnersSection` reciba los aliados por props (se usa en Inicio y en Quiénes somos) y que la cifra de `StatsBand` se calcule con `aliados.length`, con el texto «Instituciones aliadas».
4. Para los logos: una guía corta en `docs/` (como la que ya existe para subir libros) con la carpeta en R2, el formato recomendado (PNG o WebP con fondo transparente, unos 300 px de ancho, menos de 50 KB) y los pasos para añadir la fila en Notion.
5. Como el sitio es estático, la institución aparece en el siguiente build: con el deploy hook actual, en máximo 6 horas y sin intervención del desarrollador.

**Detalles de la implementación:**

- `getAliados()` en `lib/notion.ts` es la única base **opcional**: si `NOTION_DB_ALIADOS` no está en Cloudflare, el build usa la lista de respaldo en lugar de fallar. Así el código se puede desplegar antes de crear la base. Si la variable existe y la consulta falla, el build sí se detiene, como en las demás bases.
- `PartnersSection` y `StatsBand` leen la base directamente (`stats` marca la cifra con `source: 'aliados'`). Una institución sin sitio web se muestra sin enlace, y una sin país no muestra la línea del país.
- `scripts/importar-aliados.mjs` crea las columnas que falten y carga las 17 instituciones actuales en la base vacía, con orden de 10 en 10 y sin duplicar si se corre otra vez. `scripts/verificar-notion.mjs` revisa también esta base.
- La guía para el equipo está en `docs/guia-agregar-aliado.md`, y los pasos de activación en el README.

**Resultado esperado.** La red agrega una institución en Notion y en menos de 6 horas aparece en Inicio y en Quiénes somos con la cifra actualizada. Cuando entre la primera institución de otro país, su tarjeta ya mostrará el país, lo que refuerza el alcance latinoamericano.

### Plan en 3 fases

**Fase 1 — Críticos y quick wins (1–2 días).** Top 10 del 1 al 8 en su parte de código, y todos los quick wins. Ya confirmado: alcance latinoamericano, 17 aliados, plazo de 5 días hábiles, Instagram en desarrollo. Queda por pedir a la red: imágenes para las noticias que no tienen, si vincularse tiene costo, y quién se encargará de mantener la base de aliados (P-1).

**Fase 2 — Diseño, contenido y conversión (1–2 semanas, sujeto a validación de la red).** Nuevas secciones del inicio (propuesta de valor, cómo vincularse, FAQ, doble CTA), formulario con motivo y aviso de datos, copy de la sección 5, unificación de componentes, placeholder de marca, CTA al final de las noticias y de Quiénes somos, y testimonios. (La base de aliados en Notion, P-1, ya está hecha.)

**Fase 3 — Rendimiento, accesibilidad avanzada y pruebas (1 semana).** Pipeline de imágenes WebP, Multimedia paginado, recorte del RSC de noticias, tabs accesibles, `prefers-reduced-motion`, tarjetas con un solo enlace, sitemap y OG por noticia. Pruebas: Lighthouse en móvil (objetivo ≥ 90 en Rendimiento y Accesibilidad), axe DevTools, recorrido completo solo con teclado, VoiceOver (iOS) y TalkBack (Android), y prueba con 3 docentes reales de la tarea «averigua cómo vincular tu universidad y escríbele a la red».

---

## Recomendaciones de diseño concretas

**Color (se conserva la paleta; solo un token nuevo):**

| Token | Valor | Uso |
|---|---|---|
| `--primary` | `oklch(0.32 0.055 258)` (sin cambio) | Encabezados, botones secundarios, fondos de hero y footer |
| `--accent` | `oklch(0.72 0.13 62)` (sin cambio) | Botón CTA, viñetas, íconos y texto **solo sobre azul** |
| `--accent-text` | `#9A5A1E` ≈ `oklch(0.53 0.1 58)` **(nuevo)** | Etiquetas superiores, años, números y hover de enlaces **sobre fondo claro** (5,2:1) |
| `--muted-foreground` | sin cambio (5,5–6:1) | Texto secundario; cumple |
| Foco | `outline: 2px solid var(--primary)`, offset de 2 px; sobre azul, `var(--accent)` | Todos los elementos interactivos |

**Tipografía (sin cambio de familias):** Lora para H1 y H2, Inter para el texto. Ajustes: texto base de 16 px en los campos del formulario en móvil; mensajes de error de 14 px; títulos de tarjeta a `text-lg` como mínimo (ya lo son); `hyphens-auto` siempre que haya `text-justify`.

**Jerarquía:** un solo CTA ámbar por pantalla (el de vincularse). Los demás CTAs, con borde o como enlace de texto. Usar → para la navegación interna y ↗ solo para enlaces externos.

**Estructura de secciones del inicio:** la indicada en la sección 4 (9 bloques), con el aire actual (`py-20`) y alternando fondos crema y `muted/40`, como hoy.

---

## Checklist de validación antes de publicar

- [ ] Por debajo de 1024 px, con el menú cerrado, Tab no cae en enlaces invisibles; Esc cierra el menú y devuelve el foco al botón.
- [ ] Todo el sitio se recorre solo con teclado y el foco se ve siempre (en fondo claro y en fondo azul).
- [ ] «Saltar al contenido» aparece al primer Tab y lleva a `<main>`.
- [ ] Cada página tiene exactamente un `<h1>` y los niveles de encabezado no se saltan.
- [ ] axe DevTools o Lighthouse sin errores de contraste (el ámbar como texto sobre fondo claro ≥ 4,5:1).
- [ ] Ninguna tarjeta de noticia muestra el recuadro gris genérico; el detalle sin imagen no deja un hueco.
- [ ] Ningún evento con fecha pasada aparece como «Próximo evento» (revisar tras el siguiente rebuild de 6 horas).
- [ ] «Ver todos los libros» lleva a `/produccion`; ningún ícono de red social queda sin cuenta (Instagram oculto hasta que exista).
- [ ] Una institución agregada en Notion aparece en Inicio y en Quiénes somos tras el siguiente build, y la cifra «instituciones aliadas» sube sola.
- [ ] El formulario en iPhone no hace zoom al enfocar; el campo de motivo llega con la opción marcada desde `?motivo=`; el aviso de datos es visible; un envío real llega al correo de la red con el motivo en el asunto (probar en producción con un mensaje de prueba acordado).
- [ ] La cifra de aliados coincide con las tarjetas mostradas.
- [ ] Al compartir una noticia en WhatsApp o Facebook sale el título, la descripción y la imagen (probar con el depurador de Facebook).
- [ ] `https://redipaz.org/sitemap.xml` y `/robots.txt` responden; el HTML no contiene `v0.app`.
- [ ] Lighthouse en móvil: Rendimiento ≥ 90 en Inicio, Noticias y Producción; CLS < 0,1; LCP < 2,5 s.
- [ ] A 375 px no hay scroll horizontal en ninguna página (`document.documentElement.scrollWidth === 375`).
- [ ] Con `prefers-reduced-motion` activado, no hay zoom en las imágenes.
- [ ] La red aprobó el copy nuevo (alcance Colombia o Latinoamérica, «sin costo», plazo de respuesta, testimonios con permiso).
- [ ] `pnpm build` termina sin errores (con `pnpm dev` detenido) y se revisó `out/` en local antes de desplegar.
