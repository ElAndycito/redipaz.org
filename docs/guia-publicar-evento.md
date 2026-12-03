# Guía: cómo publicar un evento en redipaz.org

> Necesitas: acceso a este Notion, acceso a Cloudflare con el correo de REDIPAZ, la imagen del evento y el texto.

## 1. Preparar la imagen

- Cambia el nombre del archivo **sin espacios, sin tildes y sin ñ**, con guiones entre palabras. Ejemplo: `foro-paz-diciembre-2026.jpg` (bien), `Foro de Paz (final).jpg` (mal).
- Mejor una imagen horizontal: en el listado se recorta al centro. En la página del evento se ve completa.
- Que no pase de **1400 px de ancho** ni de **500 KB**: así carga rápido en el celular y el texto del cartel se sigue leyendo. Para reducirla puedes usar https://squoosh.app (ancho 1400, formato JPG o WebP).
- Esta imagen también es la que se ve al compartir la noticia por WhatsApp o Facebook. Si no tiene imagen, se muestra una foto general de la red.

## 2. Subir la imagen a Cloudflare

1. Entra a Cloudflare con el correo de REDIPAZ → **R2** → bucket **redipaz-archivos** → carpeta **imagenes/eventos**.
2. Pulsa **Upload** y sube el archivo.
3. Arma el enlace así: `https://archivos.redipaz.org/imagenes/eventos/NOMBRE-DEL-ARCHIVO.jpg`
4. **Abre ese enlace en el navegador.** Si ves la imagen, está bien. Si no, revisa el nombre: mayúsculas y extensión cuentan (`.jpg` no es lo mismo que `.jpeg`).

## 3. Crear el evento en Notion

Abre la base **Noticias y Eventos** (aquí mismo) → **Nuevo**, y llena:

| Columna | Qué poner |
| --- | --- |
| Name | El título del evento |
| Fecha | La fecha **en que se realiza el evento**, no la de hoy |
| Tipo | `Próximo evento` |
| Categoría | Una de la lista (Foro, Seminario, Congreso, Taller, Encuentro, Convocatoria…). No crear categorías nuevas |
| Resumen | Toda la información. Para separar párrafos usa **Shift + Enter**. Los enlaces no van aquí: van en **Enlace** |
| Imagen | El enlace del paso 2 |
| Enlace | Opcional. El enlace a la nota completa, la inscripción, la transmisión o un PDF. En la página sale como un botón **Ver más** |
| Publicado | Marcar **solo al final**, cuando todo esté revisado |

## 4. Esperar a que salga en la página

El sitio se actualiza solo cuatro veces al día: **12 a. m., 6 a. m., 12 p. m. y 6 p. m.** No hay que hacer nada más. Después de esa hora, revisa en redipaz.org → Noticias y Eventos.

## 5. Cuando el evento ya pasó

No hay que hacer nada: cuando la fecha del evento pasa, la página lo muestra sola como **Evento pasado** en la siguiente actualización. En Notion la columna **Tipo** sigue diciendo `Próximo evento`. Si quieres que Notion también quede al día, cámbiala a mano a `Evento pasado`; para la página no hace falta.

## Reglas importantes

- No borres ni renombres en Cloudflare imágenes ya publicadas: desaparecen de la página.
- Para cambiar una imagen, súbela con **otro nombre** y actualiza el enlace en Notion.
- No cambies los nombres de las columnas ni las opciones de Tipo o Categoría: la página deja de reconocerlos.
- Para quitar algo de la página, desmarca **Publicado**. No hace falta borrar la fila.
- No arrastres imágenes directamente a Notion: esos enlaces caducan y la imagen deja de verse.
- Si el evento tiene un PDF (programa, convocatoria), súbelo a Cloudflare en la carpeta **documentos/eventos** y pon su enlace en **Enlace**.
- Cada noticia o evento lleva un solo botón. Si hay más enlaces, el principal va en **Enlace** y los demás pueden ir escritos en el Resumen: también se pueden abrir.

## Para noticias (no eventos)

Es igual, con dos diferencias: en **Tipo** va `Noticia` y en **Fecha** va el día en que ocurrió o se publicó lo que se cuenta.
