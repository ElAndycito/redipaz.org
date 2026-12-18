# Guía: cómo subir un documento al Repositorio de redipaz.org

> Sirve para informes de gestión, convenios, actas y demás documentos en PDF. Necesitas: acceso a este Notion, acceso a Cloudflare con el correo de REDIPAZ y el PDF.

## 1. Preparar el PDF

- Cambia el nombre del archivo **sin espacios, sin tildes y sin ñ**, con guiones entre palabras. Ejemplo: `informe-de-gestion-redipaz-2026.pdf` (bien), `Informe de gestión 2026 FINAL.pdf` (mal).
- Anota cuánto pesa: clic derecho sobre el archivo → **Propiedades** → Tamaño. Lo necesitarás en el paso 3.
- Si pesa más de 20 MB, conviene comprimirlo antes para que se descargue rápido.

## 2. Subir el PDF a Cloudflare

1. Entra a Cloudflare con el correo de REDIPAZ → **R2** → bucket **redipaz-archivos** → carpeta **documentos/repositorio**.
2. Pulsa **Upload** y sube el archivo.
3. Arma el enlace así: `https://archivos.redipaz.org/documentos/repositorio/NOMBRE-DEL-ARCHIVO.pdf`
4. **Abre ese enlace en el navegador.** Si se abre el PDF, está bien. Si no, revisa el nombre: mayúsculas y extensión cuentan.

## 3. Crear el documento en Notion

Abre la base **Repositorio** (aquí mismo) → **Nuevo**, y llena:

| Columna | Qué poner |
| --- | --- |
| Name | El nombre que verá el público, bien escrito. Ejemplo: Informe de gestión REDIPAZ 2026 |
| Tipo | Una de las cuatro categorías del punto 4 |
| Año | El año del documento, solo el número. Ejemplo: 2026 |
| Tamaño | Lo que pesa, con su unidad. Ejemplo: 2,4 MB |
| Enlace de descarga | El enlace del paso 2 |
| Publicado | Marcar **solo al final**, cuando todo esté revisado |

## 4. Qué Tipo elegir y dónde aparece

| Tipo | Qué va ahí | Sección en la página |
| --- | --- | --- |
| `Informe anual` | Los informes de gestión de la red | Informes de gestión |
| `Convenio marco` | Los convenios que dan existencia y soporte institucional a REDIPAZ, y sus adendas de adhesión | Convenios marco |
| `Convenio específico` | Los acuerdos derivados de un convenio marco y las demás alianzas particulares | Convenios específicos |
| `Otros documentos de interés` | Acuerdos, cartas de intención y documentos de articulación con grupos de investigación, instituciones del Estado, organizaciones sociales y otros actores | Otros documentos de interés |

- Para cambiar un documento de sección, basta con cambiarle el **Tipo** en Notion.
- Una sección sin documentos no se muestra en la página. Aparece sola cuando tenga el primero.
- Si un documento queda con el Tipo antiguo `Documento base`, sale en **Otros documentos de interés**.

Los documentos se ordenan por año, del más reciente al más antiguo. Si dejas Año o Tamaño vacíos, simplemente no se muestran.

## 5. Esperar a que salga en la página

El sitio se actualiza solo cuatro veces al día: **12 a. m., 6 a. m., 12 p. m. y 6 p. m.** No hay que hacer nada más. Después de esa hora, revisa en redipaz.org → Repositorio y prueba el botón de descarga.

## Reglas importantes

- No borres ni renombres en Cloudflare documentos ya publicados: el botón de descarga deja de funcionar.
- Para reemplazar un documento, súbelo con **otro nombre** y actualiza el enlace en Notion.
- No cambies los nombres de las columnas ni las opciones de Tipo: la página deja de reconocerlos.
- Para quitar un documento de la página, desmarca **Publicado**. No hace falta borrar la fila.
- No adjuntes el PDF directamente en Notion: esos enlaces caducan y la descarga deja de funcionar.
