# Guía: cómo subir un libro a Producción Académica de redipaz.org

> Sirve para libros y revistas. Necesitas: acceso a este Notion, acceso a Cloudflare con el correo de REDIPAZ, la portada del libro y el PDF (o el enlace donde ya está publicado).

## 1. Preparar los archivos

- Cambia el nombre de los archivos **sin espacios, sin tildes y sin ñ**, con guiones entre palabras. Ejemplo: `colombia-entre-la-rebeldia-y-la-esperanza.jpg` y `colombia-entre-la-rebeldia-y-la-esperanza.pdf`.
- La portada debe ser **vertical**, como la de un libro. En la página se muestra en formato vertical y, si la imagen no tiene esa forma, se recorta.
- Que la portada no pase de **1000 px de ancho** ni de **300 KB**: se muestra pequeña y así carga rápido. Para reducirla puedes usar https://squoosh.app.
- Si el PDF pesa más de 20 MB, conviene comprimirlo antes para que se descargue rápido.

## 2. Subir la portada y el PDF a Cloudflare

1. Entra a Cloudflare con el correo de REDIPAZ → **R2** → bucket **redipaz-archivos**.
2. Sube la portada a la carpeta **imagenes/portadas**.
3. Sube el PDF a la carpeta **documentos/libros**.
4. Arma los dos enlaces así:
   - Portada: `https://archivos.redipaz.org/imagenes/portadas/NOMBRE.jpg`
   - PDF: `https://archivos.redipaz.org/documentos/libros/NOMBRE.pdf`
5. **Abre los dos enlaces en el navegador.** Si se ven la portada y el PDF, están bien. Si no, revisa el nombre: mayúsculas y extensión cuentan.

Si el libro ya está publicado en otro sitio (por ejemplo, la página de una editorial), no hace falta subir el PDF: usa ese enlace en el paso 3.

## 3. Crear el libro en Notion

Abre la base **Producción Académica** (aquí mismo) → **Nuevo**, y llena:

| Columna | Qué poner |
| --- | --- |
| Name | El título del libro, bien escrito |
| Tipo | `Libro` (o `Revista` si es una revista) |
| Autor(es) | Los autores o editores. Ejemplo: Ana Pérez y Juan Gómez (eds.) |
| Año | El año de publicación, solo el número. Ejemplo: 2026 |
| Portada | El enlace de la portada del paso 2 |
| Enlace | El enlace del PDF del paso 2, o el enlace donde ya está publicado |
| Publicado | Marcar **solo al final**, cuando todo esté revisado |

La columna **Publicado en** no se muestra para libros; puedes dejarla vacía.

## 4. Cómo se ve en la página

El libro aparece en **Producción Académica → Libros**, ordenado por año (del más reciente al más antiguo), con su portada, autores y un botón **Descargar**. Si no tiene enlace, en lugar del botón dice "Descarga disponible pronto". Si no tiene portada, se muestra un recuadro gris.

## 5. Esperar a que salga en la página

El sitio se actualiza solo cuatro veces al día: **12 a. m., 6 a. m., 12 p. m. y 6 p. m.** No hay que hacer nada más. Después de esa hora, revisa en redipaz.org → Producción Académica → Libros y prueba el botón de descarga.

## Reglas importantes

- No borres ni renombres en Cloudflare archivos ya publicados: la portada o la descarga dejan de funcionar.
- Para reemplazar un archivo, súbelo con **otro nombre** y actualiza el enlace en Notion.
- No cambies los nombres de las columnas ni las opciones de Tipo: la página deja de reconocerlos.
- Para quitar un libro de la página, desmarca **Publicado**. No hace falta borrar la fila.
- No adjuntes la portada ni el PDF directamente en Notion: esos enlaces caducan.
