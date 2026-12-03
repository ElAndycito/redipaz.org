# Reporte de avances del sitio web de REDIPAZ

**Sitio:** https://redipaz.org
**Periodo:** del 5 de noviembre al 3 de diciembre de 2026
**Fecha del reporte:** 3 de diciembre de 2026
**Preparado por:** Andrés Díaz, desarrollador del sitio

---

## En resumen

- El sitio está **en línea en redipaz.org** y **se actualiza solo cuatro veces al día** con lo que el equipo publica en Notion. No hace falta pedirle al desarrollador que publique nada.
- El **formulario de contacto ya funciona**: los mensajes llegan al correo de la red y tiene protección contra correo basura.
- El equipo ya puede **agregar instituciones aliadas desde Notion**. La cifra de instituciones del inicio se actualiza sola, y también los años de trayectoria.
- Se corrigieron detalles de **noticias y eventos**: fechas, lectura en celular, paginación y textos.
- Hay **cuatro guías paso a paso** para que el equipo publique eventos, documentos, libros e instituciones aliadas.
- Se hizo una **revisión completa del sitio** (diseño, facilidad de uso, accesibilidad y velocidad), con una lista priorizada de mejoras. Algunas necesitan decisiones de la red (ver «Lo que necesitamos de la red»).

---

## Contexto

Entre septiembre y octubre se construyó el sitio nuevo con el diseño sobrio que la red aprobó, y se trasladó todo el contenido histórico del sitio anterior: **711 registros** entre noticias, eventos, publicaciones, videos y documentos. Ese contenido vive en Notion, en cuatro bases de datos (Noticias y Eventos, Producción Académica, Multimedia y Repositorio). Este reporte cubre lo que se hizo desde que el sitio salió a producción.

---

## Cambios realizados

### 1. El sitio se publica y se actualiza solo

- **Desde el 5 de noviembre**, el sitio funciona en **redipaz.org**, alojado en Cloudflare. La dirección con «www» lleva a la misma página.
- **Actualización automática:** el sitio se vuelve a generar todos los días a las **12 a. m., 6 a. m., 12 p. m. y 6 p. m.** (hora de Colombia), con lo publicado en Notion. Lo que el equipo publique aparece como máximo en 6 horas.
- **Protección ante fallas:** si Notion no responde en el momento de actualizar, el sitio no se daña: sigue mostrando la última versión buena.
- **Datos siempre al día:** se corrigió un detalle técnico que a veces hacía que el sitio mostrara información guardada de una actualización anterior.

### 2. Noticias y eventos

- **Fechas correctas:** antes, algunas fechas se veían un día antes en la lista que en el detalle de la noticia. Ya coinciden en todas partes.
- **Mejor lectura del detalle:** el texto de cada noticia se separa en párrafos y va justificado. La invitación o cartel se muestra completa, sin recortes.
- **Paginación más cómoda:** los botones de página están arriba de las noticias, caben en la pantalla del celular y no cambian de lugar al pasar de página.
- **Filtros:** se puede filtrar por tipo (próximo evento, evento pasado o noticia) y por año.

### 3. Formulario de contacto

- **Desde el 9 de noviembre**, el formulario de **Contáctenos** envía los mensajes directamente al correo de la red (redipazcolombia@gmail.com), con el nombre y el correo de quien escribe. Para contestar basta con pulsar «Responder» en el correo.
- **Protección contra correo basura:** tiene un filtro que detecta envíos automáticos y un límite de mensajes por persona en poco tiempo.
- **Ayuda a quien escribe:** si falta un dato o el correo está mal escrito, el formulario lo indica junto al campo. Si el envío falla, ofrece el correo de la red como alternativa.

### 4. Instituciones aliadas

- **Ahora son 17.** Se agregaron la **Universidad Pedagógica Nacional** y el **Politécnico Colombiano Jaime Isaza Cadavid**, con sus logos.
- **El equipo las administra desde Notion:** hay una base nueva llamada **Aliados**. Para agregar una institución se llena una fila (nombre, sigla, país, sitio web, logo y orden) y se marca «Publicado». Aparece en el **Inicio** y en **Quiénes Somos** en la siguiente actualización.
- **Preparado para América Latina:** cada institución muestra su país, de modo que las universidades de otros países se verán bien cuando se vinculen.
- Para quitar una institución basta con desmarcar «Publicado»; no hay que borrarla.

### 5. Cifras del inicio que se actualizan solas

- **«Instituciones aliadas»** se cuenta directamente de la base Aliados. Antes decía 15 cuando ya eran 17; ya no puede volver a desfasarse.
- **«Años de trayectoria»** se calcula desde 1997, año de creación de REDUNIPAZ. Hoy muestra 29 y el 1 de enero de 2027 pasará a 30 sin que nadie lo cambie.
- «Eventos académicos» (120+) y «Publicaciones» (90+) siguen siendo cifras fijas. Si la red quiere, también pueden calcularse desde Notion.

### 6. Producción Académica

- **El 2 de diciembre se retiró la pestaña «Cátedras y ponencias».** Queda pendiente definir con la red cómo presentarla, probablemente con los videos de YouTube de cada cátedra.
- La sección sigue mostrando **Libros** y **Artículos y memorias**, con buscador por título, autor o publicación.

### 7. Guías para el equipo

Hay cuatro guías paso a paso, escritas para personas sin conocimientos técnicos. Están en Notion, dentro de la página *REDIPAZ — Contenido del sitio*, y tienen copia en el repositorio del sitio:

| Para… | Guía |
| --- | --- |
| Publicar un evento o una noticia | Cómo publicar un evento |
| Subir un informe, convenio o acta al Repositorio | Cómo subir un documento al Repositorio |
| Subir un libro o una revista | Cómo subir un libro a Producción Académica |
| Agregar una universidad u organización aliada | Cómo agregar una institución aliada |

Todas siguen el mismo esquema: se suben los archivos (imágenes y PDF) a Cloudflare, se llena la fila en Notion, se marca «Publicado» y se espera la siguiente actualización.

### 8. Revisión completa del sitio

El 3 de diciembre se revisó el sitio desde el punto de vista de una persona que llega por primera vez, en computador y en celular. Calificación general (de 0 a 100):

| Aspecto | Calificación | Comentario |
| --- | --- | --- |
| Diseño visual | 80 | Sobrio, elegante y coherente. Se recomienda **conservar** los colores y las tipografías actuales. |
| Facilidad de uso | 68 | La estructura es clara; hay detalles por corregir en Noticias y Multimedia. |
| Accesibilidad | 60 | Algunos textos dorados se leen con dificultad y hay detalles para quienes navegan con teclado. |
| Invitación a vincularse | 50 | El sitio informa bien, pero casi no invita a las universidades a vincularse a la red. |
| Contenido | 64 | Buen tono institucional; falta explicar qué gana una universidad al vincularse. |
| Velocidad | 72 | La página principal carga muy rápido; algunas imágenes de noticias y libros son muy pesadas. |

**Lo más importante que encontró la revisión:**

1. **Las noticias más recientes no tienen imagen.** Se ven con un recuadro gris, también en el inicio, y eso da la impresión de un sitio descuidado. En total son 39 noticias sin imagen.
2. **Hay eventos marcados como «Próximo evento» que ya pasaron** (los del 12 y 24 de noviembre). Se propone que el sitio los pase solo a «Evento pasado» cuando llegue su fecha.
3. **Falta una invitación clara a vincularse.** El botón principal del inicio dice «Conócenos». Se propone «Vincular mi universidad», junto con una sección corta de «Cómo vincularse» y preguntas frecuentes.
4. **El formulario debería preguntar el motivo** del mensaje (vincular una universidad, participar en un semillero, proponer una publicación, prensa…) e **incluir el aviso de tratamiento de datos personales** que exige la Ley 1581 de 2012.
5. **Mejoras para personas con discapacidad visual o que navegan con teclado,** y optimización de las imágenes para que el sitio cargue más rápido en celulares.

---

## Lo que necesitamos de la red

Para avanzar con las mejoras pendientes, necesitamos estas respuestas e insumos:

| # | Tema | Qué necesitamos | Para qué |
| --- | --- | --- | --- |
| 1 | **Costo de vinculación** | Confirmar si vincularse a la red tiene algún costo | Responderlo en el sitio. Es la primera duda de una universidad interesada. |
| 2 | **Imágenes de noticias** | Fotos o invitaciones de las noticias recientes que no tienen imagen | Quitar los recuadros grises del inicio y de Noticias. |
| 3 | **Cátedras y ponencias** | Definir cómo presentarlas (¿videos de YouTube por cátedra?) y qué material hay | Volver a publicar la pestaña en Producción Académica. |
| 4 | **Instagram** | El enlace de la cuenta cuando esté lista | Por ahora el ícono no lleva a ninguna cuenta; se oculta hasta tenerla. |
| 5 | **Testimonios** | 2 o 3 frases cortas de docentes, estudiantes o directivos, con nombre, cargo, institución y permiso para publicarlas | Mostrar la experiencia de quienes ya participan en la red. |
| 6 | **Textos nuevos** | Revisar y aprobar los textos propuestos para el inicio, Quiénes Somos y Contacto | Explicar mejor qué es la red, que nació en Colombia y está abierta a toda América Latina, y cómo vincularse. |
| 7 | **Responsable de aliados** | Quién del equipo mantendrá la base de Aliados en Notion | Que las nuevas instituciones aparezcan sin depender del desarrollador. |

**Ya definido por la red:** el alcance es **América Latina** (por ahora todas las instituciones son colombianas), hay **17 instituciones aliadas** y el formulario de contacto dirá que se responde **en el menor tiempo posible, como máximo en 5 días hábiles**.

---

## Próximos pasos propuestos

**Fase 1 — Correcciones rápidas (1 a 2 días de trabajo).**
Pasar solos a «Evento pasado» los eventos que ya ocurrieron, mejorar la legibilidad de los textos dorados, corregir enlaces equivocados, ocultar Instagram hasta tener la cuenta, hacer que al compartir una noticia por WhatsApp o Facebook se vean su imagen y su título, y ajustes de accesibilidad.

**Fase 2 — Invitar a vincularse (1 a 2 semanas, con la aprobación de la red).**
Nuevo botón principal «Vincular mi universidad», secciones «Qué hace la red», «Cómo vincularse» y preguntas frecuentes, formulario con el motivo del mensaje y el aviso de datos personales, textos nuevos y testimonios.

**Fase 3 — Velocidad y pruebas (1 semana).**
Imágenes más livianas, sección Multimedia por páginas (hoy carga más de 260 videos de una vez) y pruebas con tres docentes reales de la tarea «averiguar cómo vincular su universidad y escribirle a la red».

---

*El detalle técnico completo de la revisión está en el documento «Auditoría UI/UX» del repositorio del sitio (`docs/auditoria-ui-ux.md`).*
