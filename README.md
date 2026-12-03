# REDIPAZ — Sitio web institucional

Sitio oficial de la **Red Interuniversitaria por la Paz (REDIPAZ-Colombia)**: red académica que
articula docentes, investigadores y universidades para la construcción de paz con justicia
social en Colombia.

🌐 **https://redipaz.org**

## Sobre el proyecto

Este sitio reemplaza al anterior, construido en Weebly. La migración incluyó todo el contenido
histórico de la red: cerca de 700 registros entre noticias, eventos, publicaciones, videos y
documentos, junto con sus imágenes y PDF. Se extrajeron del sitio viejo, se limpiaron y se
cargaron en Notion, desde donde ahora los administra el propio equipo.

Para el nuevo sitio se eligió un diseño **sobrio, elegante y minimalista**, que pone el foco en
el contenido académico y se lee bien en celular. La propuesta fue bien recibida por los
docentes de la red.

## Secciones

- **Noticias y Eventos**: noticias, comunicados y eventos, con filtro por tipo y año.
- **Producción Académica**: libros, artículos y memorias (con buscador).
- **Multimedia**: videos y pódcast organizados por categoría, con buscador.
- **Repositorio**: informes de gestión y documentos base descargables, con buscador.
- **Quiénes Somos**: misión, visión, historia e instituciones aliadas.
- **Contáctenos**: formulario que envía los mensajes al correo de la red.

## Cómo funciona

```
Notion (contenido) ──┐
                     ├──► build estático (Next.js) ──► Cloudflare Workers ──► redipaz.org
R2 (imágenes, PDF) ──┘          ▲
                                │ cada push a main y 4 veces al día (cron)
```

- **Contenido en Notion.** El equipo de la red publica en cuatro bases de datos (Noticias,
  Producción, Multimedia y Repositorio). Solo aparecen los registros con la casilla
  `Publicado`. No hace falta tocar código para publicar.
- **Archivos en Cloudflare R2.** Las imágenes y PDF nuevos se suben al bucket
  `redipaz-archivos`, servido en `archivos.redipaz.org`. Los archivos históricos están en
  `public/`.
- **Sitio estático.** `next build` genera todas las páginas en `out/`. Si Notion falla durante
  un build en CI, el build falla y sigue publicada la última versión buena. En local se usa el
  contenido de muestra de `lib/site-data.ts`.
- **Actualización automática.** El Worker `workers/rebuild-cron` llama a un deploy hook de
  Cloudflare a las 12 a. m., 6 a. m., 12 p. m. y 6 p. m. (hora de Colombia).
- **Formulario de contacto.** `workers/site` atiende `POST /api/contacto` y envía el mensaje
  con Cloudflare Email Routing. El resto de rutas son archivos estáticos.

## Guías para el equipo

Las guías para publicar están en Notion, dentro de la página *REDIPAZ — Contenido del sitio*,
y tienen copia en este repositorio:

- [Cómo publicar un evento](docs/guia-publicar-evento.md)
- [Cómo subir un documento al Repositorio](docs/guia-subir-documento.md)
- [Cómo subir un libro a Producción Académica](docs/guia-subir-libro.md)
- [Cómo agregar una institución aliada](docs/guia-agregar-aliado.md)

## Stack técnico

- Next.js 16 (App Router, exportación estática) + React 19
- TypeScript + Tailwind CSS 4 + shadcn/ui
- Notion API (`@notionhq/client`)
- Cloudflare Workers (assets estáticos, Email Routing, rate limiting), R2 y Workers Builds

## Desarrollo local

Requisitos: Node.js 20.9 o superior y pnpm.

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm build      # genera out/
```

Crea un archivo `.env.local` (no se sube al repositorio) con:

```
NOTION_TOKEN=
NOTION_DB_NOTICIAS=
NOTION_DB_PRODUCCION=
NOTION_DB_MULTIMEDIA=
NOTION_DB_REPOSITORIO=
NOTION_DB_ALIADOS=
```

Sin estas variables el sitio funciona con el contenido de muestra.

## Despliegue

El sitio se despliega con **Cloudflare Workers Builds** conectado a este repositorio:

- Build: `pnpm run build`. Deploy: `npx wrangler deploy`, que usa `wrangler.jsonc`.
- Variables de build en Cloudflare: las seis de Notion, más `NODE_VERSION` y `PNPM_VERSION`.
- El Worker del cron se despliega aparte desde `workers/rebuild-cron`, con el secreto
  `DEPLOY_HOOK_URL`.

### Base de instituciones aliadas

Las instituciones aliadas (Inicio y Quiénes Somos) y la cifra «Instituciones aliadas» salen de
la base **Aliados** de Notion. Mientras `NOTION_DB_ALIADOS` no esté definida, el sitio usa la
lista `partners` de `lib/site-data.ts` (también en Cloudflare: esta base no hace fallar el
build si falta su variable). Para activarla, una sola vez:

1. En Notion, dentro de *REDIPAZ — Contenido del sitio*, crea una base vacía llamada
   **Aliados** y conéctala a la integración (⋯ → *Conexiones*).
2. Copia su ID en `NOTION_DB_ALIADOS` de `.env.local`.
3. Corre `node scripts/importar-aliados.mjs --simular` para ver qué hará, y luego sin
   `--simular`: crea las columnas que falten y carga las 17 instituciones actuales con su orden.
4. Comprueba con `node scripts/verificar-notion.mjs`.
5. Agrega `NOTION_DB_ALIADOS` a las variables de build en Cloudflare. Desde el siguiente
   build, el sitio lee la base.

## Estructura

```
app/                 páginas (App Router)
components/          componentes de la interfaz
lib/notion.ts        lectura de Notion con contenido de respaldo
lib/site-data.ts     datos fijos del sitio y contenido de muestra
workers/site/        Worker del sitio (formulario de contacto + assets)
workers/rebuild-cron Worker que reconstruye el sitio periódicamente
docs/                guías para el equipo de la red
scripts/             scripts de la migración del sitio anterior (uso único)
public/              imágenes, logos y documentos históricos
```

## Autor

Diseño, desarrollo y migración del contenido histórico:

**Andrés Díaz**

- LinkedIn: https://www.linkedin.com/in/andr%C3%A9s-d%C3%ADaz-ab509423a
- GitHub: https://github.com/ElAndycito
- Correo: afdiazs.dev@gmail.com
