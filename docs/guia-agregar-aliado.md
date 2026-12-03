# Guía: cómo agregar una institución aliada a redipaz.org

> Sirve para universidades, grupos de investigación y organizaciones que se vinculan a la red, de Colombia o de cualquier país de América Latina. Necesitas: acceso a este Notion, acceso a Cloudflare con el correo de REDIPAZ y el logo de la institución.

La institución aparece en **Inicio** y en **Quiénes Somos → Instituciones aliadas**, y la cifra «Instituciones aliadas» del inicio se actualiza sola.

## 1. Preparar el logo

- Pide el logo a la institución o descárgalo de su sitio oficial. Mejor en **PNG con fondo transparente**; si no hay, un JPG con fondo blanco también sirve.
- Que sea **horizontal o cuadrado**, de unos **300 px de ancho** y que pese **menos de 50 KB**. En la página se muestra pequeño (56 px de alto): un logo enorme no se ve mejor y hace más lenta la página. Para reducirlo puedes usar https://squoosh.app (elige WebP o PNG y ancho 300).
- Cambia el nombre del archivo **sin espacios, sin tildes y sin ñ**, con guiones. Usa la sigla de la institución. Ejemplo: `udea.png` (bien), `Logo Universidad de Antioquia FINAL.png` (mal).

## 2. Subir el logo a Cloudflare

1. Entra a Cloudflare con el correo de REDIPAZ → **R2** → bucket **redipaz-archivos** → carpeta **imagenes/aliados**.
2. Pulsa **Upload** y sube el archivo.
3. Arma el enlace así: `https://archivos.redipaz.org/imagenes/aliados/NOMBRE.png`
4. **Abre ese enlace en el navegador.** Si se ve el logo, está bien. Si no, revisa el nombre: mayúsculas y extensión cuentan.

## 3. Crear la institución en Notion

Abre la base **Aliados** (aquí mismo) → **Nuevo**, y llena:

| Columna | Qué poner |
| --- | --- |
| Name | El nombre oficial completo, bien escrito. Ejemplo: Universidad de Antioquia |
| Sigla | La sigla o el nombre corto. Ejemplo: UdeA. Si no hay logo, se muestran sus primeras letras en un círculo |
| País | El país de la institución. Si no está en la lista, escríbelo y Notion lo crea |
| Sitio web | La dirección del sitio oficial, completa. Ejemplo: https://www.udea.edu.co. Si la dejas vacía, la tarjeta no lleva enlace |
| Logo | El enlace del paso 2. Si lo dejas vacío, se muestra la sigla |
| Orden | Un número que dice en qué lugar aparece: primero los números más bajos. Las actuales van de 10 en 10 (10, 20, 30…), así que para poner una entre la 2.ª y la 3.ª usa 25. Si lo dejas vacío, va al final, en orden alfabético |
| Publicado | Marcar **solo al final**, cuando todo esté revisado |

## 4. Esperar a que salga en la página

El sitio se actualiza solo cuatro veces al día: **12 a. m., 6 a. m., 12 p. m. y 6 p. m.** No hay que hacer nada más. Después de esa hora, revisa en redipaz.org → Quiénes Somos → Instituciones aliadas que se vea el logo y que el enlace lleve al sitio correcto, y en el inicio que la cifra haya subido.

## Reglas importantes

- Para quitar una institución de la página, desmarca **Publicado**. No hace falta borrar la fila.
- No borres ni renombres en Cloudflare logos ya publicados: la tarjeta queda sin imagen. Para cambiar un logo, súbelo con **otro nombre** y actualiza el enlace en Notion.
- No cambies los nombres de las columnas: la página deja de reconocerlos.
- No adjuntes el logo directamente en Notion: esos enlaces caducan.
- Los logos de las 17 primeras instituciones están guardados en el propio sitio (`/images/aliados/…`). Es normal que su enlace en Notion empiece así y no por `archivos.redipaz.org`.
