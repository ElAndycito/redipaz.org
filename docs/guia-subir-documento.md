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
| Tipo | `Informe anual` para los informes de gestión. `Documento base` para convenios, estatutos, actas y demás |
| Año | El año del documento, solo el número. Ejemplo: 2026 |
| Tamaño | Lo que pesa, con su unidad. Ejemplo: 2,4 MB |
| Enlace de descarga | El enlace del paso 2 |
| Publicado | Marcar **solo al final**, cuando todo esté revisado |

## 4. Dónde aparece

- **Informe anual** → sección **Informes de gestión** de la página Repositorio.
- **Documento base** → sección **Documentos base y convenios**.

Los documentos se ordenan por año, del más reciente al más antiguo. Si dejas Año o Tamaño vacíos, simplemente no se muestran.

## 5. Esperar a que salga en la página

El sitio se actualiza solo cuatro veces al día: **12 a. m., 6 a. m., 12 p. m. y 6 p. m.** No hay que hacer nada más. Después de esa hora, revisa en redipaz.org → Repositorio y prueba el botón de descarga.

## Reglas importantes

- No borres ni renombres en Cloudflare documentos ya publicados: el botón de descarga deja de funcionar.
- Para reemplazar un documento, súbelo con **otro nombre** y actualiza el enlace en Notion.
- No cambies los nombres de las columnas ni las opciones de Tipo: la página deja de reconocerlos.
- Para quitar un documento de la página, desmarca **Publicado**. No hace falta borrar la fila.
- No adjuntes el PDF directamente en Notion: esos enlaces caducan y la descarga deja de funcionar.
