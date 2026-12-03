# Reporte de avances del sitio web de REDIPAZ

**Sitio:** https://redipaz.org
**Periodo:** del 5 de noviembre al 3 de diciembre de 2026
**Fecha del reporte:** 3 de diciembre de 2026
**Preparado por:** Andrés Díaz, desarrollador del sitio

---

## En resumen

- El sitio está **en línea en redipaz.org** y **se actualiza solo cuatro veces al día** con lo que el equipo publica en Notion. No hace falta pedirle al desarrollador que publique nada.
- El **formulario de contacto ya funciona**: los mensajes llegan al correo de la red, tiene protección contra correo basura e indica el plazo de respuesta.
- El equipo ya puede **agregar instituciones aliadas desde Notion**. La cifra de instituciones del inicio se actualiza sola, y también los años de trayectoria.
- **Nueva alianza audiovisual con Kavilando** en Multimedia, con los 3 videos más recientes de su canal, que se actualizan solos.
- Se hizo una **revisión completa del sitio** y ya se aplicaron las mejoras que no dependían de la red: accesibilidad, legibilidad, velocidad (las imágenes pesan un 60 % menos) y orden de las secciones.
- Hay **cuatro guías paso a paso** para que el equipo publique eventos, documentos, libros e instituciones aliadas.
- Lo que falta (sobre todo, **invitar a las universidades a vincularse**) depende de algunas respuestas de la red: ver «Lo que necesitamos de la red».

---

## Contexto

Entre septiembre y octubre se construyó el sitio nuevo con el diseño sobrio que la red aprobó, y se trasladó todo el contenido histórico del sitio anterior: **711 registros** entre noticias, eventos, publicaciones, videos y documentos. Ese contenido vive en Notion, en bases de datos que el equipo puede editar. Este reporte cubre lo que se hizo desde que el sitio salió a producción.

---

## Cambios realizados

### 1. El sitio se publica y se actualiza solo

- **Desde el 5 de noviembre**, el sitio funciona en **redipaz.org**, alojado en Cloudflare. La dirección con «www» lleva a la misma página.
- **Actualización automática:** el sitio se vuelve a generar todos los días a las **12 a. m., 6 a. m., 12 p. m. y 6 p. m.** (hora de Colombia), con lo publicado en Notion. Lo que el equipo publique aparece como máximo en 6 horas.
- **Protección ante fallas:** si Notion no responde en el momento de actualizar, el sitio no se daña: sigue mostrando la última versión buena.
- **Datos siempre al día:** se corrigió un detalle técnico que a veces hacía que el sitio mostrara información guardada de una actualización anterior.

### 2. Noticias y eventos

- **«Próximo evento» se vuelve «Evento pasado» solo:** cuando la fecha de un evento pasa, la página lo muestra como evento pasado en la siguiente actualización. El equipo ya no tiene que cambiarlo en Notion.
- **Noticias sin imagen:** en lugar de un recuadro gris, muestran un fondo azul con el nombre de la red. En la página de la noticia ya no queda un hueco vacío.
- **Al compartir por WhatsApp o Facebook** se ven la imagen y el título de la noticia, no solo el enlace.
- **Fechas correctas:** antes, algunas fechas se veían un día antes en la lista que en el detalle. Ya coinciden en todas partes.
- **Mejor lectura:** el texto de cada noticia se separa en párrafos justificados y la invitación se muestra completa, sin recortes. Toda la tarjeta de una noticia se puede tocar para abrirla.
- **Paginación cómoda** en el celular, y **filtros** por tipo (próximo evento, evento pasado, noticia) y por año.

### 3. Formulario de contacto

- **Desde el 9 de noviembre**, el formulario de **Contáctenos** envía los mensajes directamente al correo de la red (redipazcolombia@gmail.com), con el nombre y el correo de quien escribe. Para contestar basta con pulsar «Responder» en el correo.
- **Protección contra correo basura:** tiene un filtro que detecta envíos automáticos y un límite de mensajes por persona en poco tiempo.
- **Plazo de respuesta visible:** «Te responderemos en el menor tiempo posible, como máximo en 5 días hábiles».
- **Más fácil de usar en el celular:** los campos no hacen zoom al tocarlos, los errores se ven con claridad junto a cada campo y el teléfono de la red se puede tocar para llamar.

### 4. Instituciones aliadas

- **Ahora son 17.** Se agregaron la **Universidad Pedagógica Nacional** y el **Politécnico Colombiano Jaime Isaza Cadavid**, con sus logos.
- **El equipo las administra desde Notion:** hay una base llamada **Aliados**, ya cargada con las 17. Para agregar una institución se llena una fila (nombre, sigla, país, sitio web, logo y orden) y se marca «Publicado». Aparece en la siguiente actualización.
- **En el inicio** se muestran solo los logos, en una franja compacta con el enlace «Ver las 17 instituciones». En **Quiénes Somos** siguen las tarjetas completas con nombre y país.
- **Preparado para América Latina:** cada institución muestra su país, de modo que las universidades de otros países se verán bien cuando se vinculen.

### 5. Cifras del inicio que se actualizan solas

- **«Instituciones aliadas»** se cuenta directamente de la base Aliados. Antes decía 15 cuando ya eran 17; ya no puede volver a desfasarse.
- **«Años de trayectoria»** se calcula desde 1997, año de creación de REDUNIPAZ. Hoy muestra 29 y el 1 de enero de 2027 pasará a 30 sin que nadie lo cambie.
- «Eventos académicos» (120+) y «Publicaciones» (90+) siguen siendo cifras fijas. Si la red quiere, también pueden calcularse desde Notion.

### 6. Multimedia y alianza audiovisual con Kavilando

- **Banner «Miradas que tejen paz»:** presenta la alianza audiovisual entre REDIPAZ y el Grupo Kavilando, con los dos logos y un enlace al canal de YouTube de Kavilando.
- **Los 3 videos más recientes del canal** aparecen debajo y **se actualizan solos** con cada actualización del sitio. Se pueden ver sin salir de la página.
- **Archivo de videos por partes:** antes la página cargaba más de 260 videos de una vez. Ahora cada sección muestra 4 videos y un botón «Ver más videos de…».

### 7. Producción Académica

- **El 2 de diciembre se retiró la pestaña «Cátedras y ponencias».** Queda pendiente definir con la red cómo presentarla, probablemente con los videos de YouTube de cada cátedra.
- La sección sigue mostrando **Libros** y **Artículos y memorias**, con buscador por título, autor o publicación.

### 8. Guías para el equipo

Hay cuatro guías paso a paso, escritas para personas sin conocimientos técnicos. Están en Notion, dentro de la página *REDIPAZ — Contenido del sitio*, y tienen copia en el repositorio del sitio:

| Para… | Guía |
| --- | --- |
| Publicar un evento o una noticia | Cómo publicar un evento |
| Subir un informe, convenio o acta al Repositorio | Cómo subir un documento al Repositorio |
| Subir un libro o una revista | Cómo subir un libro a Producción Académica |
| Agregar una universidad u organización aliada | Cómo agregar una institución aliada |

Todas siguen el mismo esquema: se suben los archivos (imágenes y PDF) a Cloudflare, se llena la fila en Notion, se marca «Publicado» y se espera la siguiente actualización. Las guías indican el tamaño recomendado de las imágenes para que el sitio cargue rápido.

### 9. Revisión completa del sitio y mejoras aplicadas

El 3 de diciembre se revisó el sitio desde el punto de vista de una persona que llega por primera vez, en computador y en celular. Esta fue la calificación inicial (de 0 a 100):

| Aspecto | Calificación inicial | Comentario |
| --- | --- | --- |
| Diseño visual | 80 | Sobrio, elegante y coherente. Se recomienda **conservar** los colores y las tipografías actuales. |
| Velocidad | 72 | La página principal cargaba muy rápido; algunas imágenes de noticias y libros eran muy pesadas. |
| Facilidad de uso | 68 | La estructura es clara; había detalles por corregir en Noticias y Multimedia. |
| Contenido | 64 | Buen tono institucional; falta explicar qué gana una universidad al vincularse. |
| Accesibilidad | 60 | Algunos textos dorados se leían con dificultad y había detalles para quienes navegan con teclado. |
| Invitación a vincularse | 50 | El sitio informa bien, pero casi no invita a las universidades a vincularse a la red. |

**Mejoras ya aplicadas** (todas las que no dependían de una decisión de la red):

- **Accesibilidad:** los textos dorados se oscurecieron lo justo para leerse bien sin cambiar la identidad; se ve con claridad dónde está el cursor al navegar con teclado; el menú del celular funciona bien con teclado; hay un enlace para saltar directo al contenido; y las secciones y pestañas se anuncian correctamente en lectores de pantalla. Quien pide menos movimiento en su dispositivo ya no ve animaciones.
- **Velocidad:** las imágenes del sitio pasaron de 82 MB a 33 MB (−60 %) sin perder calidad visible, y los logos se cargan solo al llegar a ellos.
- **Orden y legibilidad:** el nombre «REDIPAZ» aparece junto al logo, la página de inicio es más corta en el celular, los enlaces a otros sitios avisan que se abren en otra pestaña y los botones y encabezados son iguales en todas las páginas.
- **Buscadores y redes sociales:** el sitio tiene un mapa de páginas para Google y similares (`sitemap.xml`), y al compartir un enlace se ven su imagen y su título.

**Estado de los hallazgos principales:**

| Hallazgo | Estado |
| --- | --- |
| Noticias recientes sin imagen (39 en total) | **Atenuado:** ya no se ven recuadros grises. Falta que el equipo suba las imágenes en Notion. |
| Eventos «próximos» que ya habían pasado | **Resuelto:** cambian solos a «Evento pasado». |
| Falta una invitación clara a vincularse | **Pendiente:** necesita las respuestas de la red (ver abajo). |
| Formulario sin motivo del mensaje ni aviso de datos personales (Ley 1581) | **Pendiente:** el texto del aviso debe validarlo la red. |
| Accesibilidad y velocidad | **Resuelto.** |

---

## Lo que necesitamos de la red

Para terminar las mejoras pendientes, necesitamos estas respuestas e insumos:

| # | Tema | Qué necesitamos | Para qué |
| --- | --- | --- | --- |
| 1 | **Costo de vinculación** | Confirmar si vincularse a la red tiene algún costo | Responderlo en el sitio. Es la primera duda de una universidad interesada. |
| 2 | **Imágenes de noticias** | Fotos o invitaciones de las noticias recientes que no tienen imagen | Que cada noticia se vea y se comparta con su propia imagen. |
| 3 | **Textos nuevos** | Revisar y aprobar los textos propuestos para el inicio, Quiénes Somos y Contacto, y la descripción de la alianza con Kavilando | Explicar mejor qué es la red, que nació en Colombia y está abierta a toda América Latina, y cómo vincularse. |
| 4 | **Testimonios** | 2 o 3 frases cortas de docentes, estudiantes o directivos, con nombre, cargo, institución y permiso para publicarlas | Mostrar la experiencia de quienes ya participan en la red. |
| 5 | **Cátedras y ponencias** | Definir cómo presentarlas (¿videos de YouTube por cátedra?) y qué material hay | Volver a publicar la pestaña en Producción Académica. |
| 6 | **Nombres del menú** | Decidir si «Producción Académica» y «Repositorio» se renombran, por ejemplo «Publicaciones» y «Documentos institucionales» | Que un visitante sepa dónde buscar los libros y dónde los informes. |
| 7 | **Responsable de aliados** | Quién del equipo mantendrá la base de Aliados en Notion | Que las nuevas instituciones aparezcan sin depender del desarrollador. |
| 8 | **Instagram** | El enlace de la cuenta cuando esté lista | El ícono está oculto hasta tenerla. |
| 9 | **Foto del inicio** | Si existe, la foto del congreso CLAIP en mayor resolución | Que la imagen principal se vea nítida en pantallas grandes. |

**Ya definido por la red:** el alcance es **América Latina** (por ahora todas las instituciones son colombianas), hay **17 instituciones aliadas** y el formulario de contacto indica que se responde **en el menor tiempo posible, como máximo en 5 días hábiles**.

---

## Próximos pasos

**Hecho:** las correcciones urgentes, la velocidad y el pulido de accesibilidad y diseño (ver la sección 9).

**Siguiente, cuando la red responda (1 a 2 semanas de trabajo):** invitar a las universidades a vincularse. Esto incluye un botón principal «Vincular mi universidad»; las secciones «Qué hace la red», «Cómo vincularse» y preguntas frecuentes; el formulario con el motivo del mensaje y el aviso de datos personales; los textos aprobados y los testimonios.

**Después:** volver a publicar «Cátedras y ponencias» con el formato que defina la red, ajustar los nombres del menú si se decide cambiarlos, y hacer una prueba con tres docentes de la tarea «averiguar cómo vincular su universidad y escribirle a la red».

---

*El detalle técnico de la revisión está en el documento «Auditoría UI/UX» y el de los cambios en el «CHANGELOG», ambos en el repositorio del sitio.*
