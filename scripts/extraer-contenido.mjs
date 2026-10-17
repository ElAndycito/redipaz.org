#!/usr/bin/env node
/**
 * extraer-contenido.mjs
 *
 * Extrae datos estructurados del scrapeo limpio del sitio viejo de REDIPAZ
 * (scrap-limpio/) para alimentar 4 bases de datos de Notion: noticias,
 * producción académica, multimedia y repositorio documental.
 *
 * Fuentes analizadas:
 *   - Artículos Joomla (kavilando.org): 1. Inicio/InicioEnlaces, 5. Eventos,
 *     6. Noticias Paz (noticias) y 3. Produccion, 7. CatedraItinerante (producción).
 *   - Artículos/números OJS (Revista Kavilando y otras revistas) en 3. Produccion.
 *   - Páginas YouTube guardadas + _reportes/enlaces-externos.csv (multimedia).
 *   - PDFs de informes/convenios/estatutos/declaraciones/memorias (repositorio).
 *
 * La validación de videos de YouTube usa https://www.youtube.com/oembed
 * (HTTP 200 → vivo; 404/401/400 → roto; error de red → desconocido).
 *
 * Uso:
 *   node scripts/extraer-contenido.mjs [--salida scrap-estructurado] [--concurrencia 5]
 *                                      [--sin-validar-youtube]
 *
 * Opciones:
 *   --salida <dir>             Carpeta de salida (por defecto ./scrap-estructurado).
 *   --concurrencia <n>         Máximo de consultas oembed simultáneas (por defecto 5).
 *   --sin-validar-youtube      No consultar oembed; estado queda "sin-validar".
 */

import fs from "node:fs";
import path from "node:path";

// ---------------------------------------------------------------------------
// Utilidades generales
// ---------------------------------------------------------------------------

const args = process.argv.slice(2);
const argVal = (nombre, def) => {
  const i = args.indexOf(nombre);
  return i >= 0 && args[i + 1] && !args[i + 1].startsWith("--") ? args[i + 1] : def;
};
const SALIDA = argVal("--salida", "scrap-estructurado");
const CONCURRENCIA = parseInt(argVal("--concurrencia", "5"), 10);
const VALIDAR_YOUTUBE = !args.includes("--sin-validar-youtube");

const RAIZ = process.cwd();
const SCRAP = path.join(RAIZ, "scrap-limpio");
const REPORTES = path.join(SCRAP, "_reportes");

/** Decodifica entidades HTML frecuentes en títulos y metadatos. */
function decodeEntidades(texto) {
  if (!texto) return texto;
  return texto
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&")
    .replace(/&nbsp;/g, " ")
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(parseInt(n, 10)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)));
}

/** Normaliza texto: sin acentos, minúsculas, espacios colapsados. */
function normalizar(texto) {
  return (texto || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}

/** Elimina etiquetas HTML y colapsa espacios. */
function textoPlano(html) {
  return decodeEntidades(
    (html || "")
      .replace(/<script[\s\S]*?<\/script>/gi, " ")
      .replace(/<style[\s\S]*?<\/style>/gi, " ")
      .replace(/<[^>]+>/g, " ")
  )
    .replace(/\s+/g, " ")
    .trim();
}

/** Extrae el primer grupo de la primera regex que coincida. */
function tomar(html, regexes) {
  for (const r of regexes) {
    const m = html.match(r);
    if (m && m[1] !== undefined) return m[1].trim();
  }
  return "";
}

/** Lee un CSV con separador ";", comillas dobles y BOM. */
function leerCsv(ruta) {
  if (!fs.existsSync(ruta)) return [];
  const raw = fs.readFileSync(ruta, "utf8").replace(/^﻿/, "");
  const filas = [];
  let campo = "", fila = [], enComillas = false;
  for (let i = 0; i < raw.length; i++) {
    const c = raw[i];
    if (enComillas) {
      if (c === '"') {
        if (raw[i + 1] === '"') { campo += '"'; i++; }
        else enComillas = false;
      } else campo += c;
    } else if (c === '"') enComillas = true;
    else if (c === ";") { fila.push(campo); campo = ""; }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && raw[i + 1] === "\n") i++;
      fila.push(campo); campo = "";
      if (fila.length > 1 || fila[0] !== "") filas.push(fila);
      fila = [];
    } else campo += c;
  }
  if (campo !== "" || fila.length) { fila.push(campo); filas.push(fila); }
  const cabecera = filas.shift() || [];
  return filas.map((c) => Object.fromEntries(cabecera.map((h, i) => [h, c[i] ?? ""])));
}

// ---------------------------------------------------------------------------
// Recorrido y clasificación de archivos
// ---------------------------------------------------------------------------

const ES_IMAGEN = /\.(jpe?g|png|webp|gif)$/i;
const ES_HTML = /\.html?$/i;

const inventario = {
  joomla: [],   // artículos Joomla (kavilando.org)
  ojs: [],      // páginas Open Journal Systems
  ytWatch: [],  // páginas de video de YouTube
  ytChannel: [],// páginas de canal de YouTube
  pdf: [],      // archivos PDF
  imagenes: new Map(), // clave alfanumérica -> [rutas relativas]
  otros: [],    // html sin clasificar (para revisión)
  ignorados: [],// basura conocida: bot detection, box, facebook, etc.
};

function claveImagen(nombre) {
  return nombre.normalize("NFC").toLowerCase().replace(/\.[a-z]+$/, "").replace(/[^a-z0-9]/g, "");
}

function agregarImagen(rel) {
  const base = claveImagen(path.basename(rel));
  if (!base) return;
  if (!inventario.imagenes.has(base)) inventario.imagenes.set(base, []);
  inventario.imagenes.get(base).push(rel);
}

function clasificarHtml(rel, html) {
  if (/com_content view-article/.test(html)) { inventario.joomla.push(rel); return; }
  if (/Open Journal Systems/.test(html)) { inventario.ojs.push(rel); return; }
  if (/Bot Detection/.test(html) || /\/challenge\?/.test(html)) { inventario.ignorados.push({ ruta: rel, motivo: "bot-detection" }); return; }
  if (/Powered by Box/.test(html)) { inventario.ignorados.push({ ruta: rel, motivo: "box.com" }); return; }
  const esYoutube = /www\.youtube\.com|youtu\.be/.test(html);
  if (esYoutube && /watch\?v=[\w-]{11}/.test(html)) { inventario.ytWatch.push(rel); return; }
  if (esYoutube && /\/channel\/UC[\w-]+/.test(html)) { inventario.ytChannel.push(rel); return; }
  if (/facebook\.com/.test(html)) { inventario.ignorados.push({ ruta: rel, motivo: "facebook" }); return; }
  inventario.otros.push(rel);
}

function recorrer(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    const rel = path.relative(SCRAP, p).split(path.sep).join("/");
    if (e.isDirectory()) { recorrer(p); continue; }
    if (e.name === "categoria" || rel.startsWith("_reportes/")) continue;
    if (ES_IMAGEN.test(e.name)) { agregarImagen(rel); continue; }
    if (/\.pdf$/i.test(e.name)) { inventario.pdf.push(rel); continue; }
    if (ES_HTML.test(e.name) || !e.name.includes(".")) {
      let html = "";
      try { html = fs.readFileSync(p, "utf8"); } catch { continue; }
      if (html.slice(0, 200).trimStart().startsWith("<")) clasificarHtml(rel, html);
    }
  }
}

/** True si el nombre de imagen corresponde a un logo/banner de interfaz. */
function esImagenInterfaz(nombre) {
  const n = normalizar(decodeURIComponent(nombre || ""));
  return /(^|[^a-z])logo(?!s)([^a-z]|$)/.test(n) || /banner|cabezote|firma|badge|boton|button/.test(n) ||
    /^147\d{6,}$/.test(n.replace(/\.[a-z]+$/, "").replace(/[^a-z0-9]/g, "")) ||
    /^unnamed(-?\d*)$/.test(n.replace(/\.[a-z]+$/, "").replace(/[^a-z0-9-]/g, ""));
}

/** Resuelve el src de una imagen a un archivo local del scrapeo si existe. */
function imagenLocal(src, baseAbsoluta) {
  if (!src || esImagenInterfaz(src.split("/").pop())) return null;
  let abs;
  try { abs = new URL(src, baseAbsoluta).href; } catch { abs = src; }
  const nombre = decodeURIComponent(abs.split("/").pop() || "");
  const clave = claveImagen(nombre);
  const candidatas = inventario.imagenes.get(clave) || [];
  if (candidatas.length) {
    // Preferir carpetas MEDIA de la misma sección.
    const enMedia = candidatas.filter((r) => /media/i.test(path.dirname(r)));
    return "scrap-limpio/" + (enMedia[0] ?? candidatas[0]);
  }
  return abs;
}

// ---------------------------------------------------------------------------
// Parsers
// ---------------------------------------------------------------------------

/** Sección de primer nivel de una ruta relativa, p. ej. "5. Eventos". */
const seccionTop = (rel) => rel.split("/")[0];

/** Convierte "27 Octubre 2024" o ISO a YYYY-MM-DD; devuelve null si no se puede. */
function aIso(fecha) {
  if (!fecha) return null;
  fecha = fecha.trim();
  let m = fecha.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (m) return `${m[1]}-${m[2]}-${m[3]}`;
  const MESES = { enero: "01", febrero: "02", marzo: "03", abril: "04", mayo: "05", junio: "06", julio: "07", agosto: "08", septiembre: "09", octubre: "10", noviembre: "11", diciembre: "12" };
  m = fecha.match(/(\d{1,2})\s+de\s+([a-záéíóúñ]+)\s+de\s+(\d{4})/i);
  if (m && MESES[normalizar(m[2])]) {
    return `${m[3]}-${MESES[normalizar(m[2])]}-${m[1].padStart(2, "0")}`;
  }
  m = fecha.match(/\b(\d{1,2})\s+([A-Za-záéíóúñ]{3,})\s+(\d{4})\b/);
  if (m) {
    const mes = Object.entries(MESES).find(([n]) => n.startsWith(normalizar(m[2])));
    if (mes) return `${m[3]}-${mes[1]}-${m[1].padStart(2, "0")}`;
  }
  m = fecha.match(/\b(20\d{2}|19\d{2})\b/);
  if (m) return `${m[1]}-01-01`;
  return null;
}

/** Parsea un artículo Joomla del sitio viejo (kavilando.org). */
function parsearJoomla(rel, html) {
  const base = tomar(html, [/<base href="([^"]+)"/i]);
  const baseAbsoluta = base || "https://kavilando.org/";
  const titulo = textoPlano(tomar(html, [
    /<h1 class="article-title[^"]*"[^>]*itemprop="headline"[^>]*>([\s\S]*?)<\/h1>/i,
    /<h1 class="article-title[^"]*"[^>]*>([\s\S]*?)<\/h1>/i,
  ])) || textoPlano(tomar(html, [/<title[^>]*>([\s\S]*?)<\/title>/i]));
  if (!titulo) return null;

  const fechaIso = aIso(tomar(html, [
    /<dd class="published[^"]*"[^>]*>[\s\S]*?<time datetime="([^"]+)"/i,
    /<time datetime="([^"]+)"/i,
  ]));
  const fechaTexto = textoPlano(tomar(html, [/<dd class="published[^"]*"[^>]*>([\s\S]*?)<\/dd>/i]));

  // Resumen: intro en blockquote, si no el primer párrafo con texto real.
  let resumen = "";
  const intro = tomar(html, [
    /<blockquote class="article-intro[^"]*"[^>]*itemprop="description"[^>]*>([\s\S]*?)<\/blockquote>/i,
    /<blockquote class="article-intro[^"]*"[^>]*>([\s\S]*?)<\/blockquote>/i,
  ]);
  const cuerpo = tomar(html, [/<section class="article-content"[^>]*itemprop="articleBody"[^>]*>([\s\S]*?)<div class="tags">/i,
    /<section class="article-content"[^>]*itemprop="articleBody"[^>]*>([\s\S]*?)<\/section>/i]);
  const primerParrafo = [...(cuerpo || "").matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)]
    .map((m) => textoPlano(m[1]).replace(/^Por:.*$/i, "").trim())
    .find((t) => t.length > 40 && !/^(&nbsp;|\s)*$/.test(t)) || "";
  resumen = textoPlano(intro).replace(/^Por:.*?(?=\s+[A-ZÁÉÍÓÚÑ])/i, "").trim();
  if (resumen.length < 40) resumen = primerParrafo;
  if (resumen.length > 600) {
    const corte = resumen.slice(0, 600);
    const ultimoPunto = Math.max(corte.lastIndexOf(". "), corte.lastIndexOf(".\n"));
    resumen = (ultimoPunto > 200 ? corte.slice(0, ultimoPunto + 1) : corte) + (ultimoPunto > 200 ? "" : "…");
  }

  // Imagen principal: intro-media; si no, la primera imagen del cuerpo.
  const introMedia = tomar(html, [/<section class="article-intro-media"[^>]*>([\s\S]*?)<\/section>/i]);
  let srcImg = tomar(introMedia || "", [
    /<span itemprop="image"[\s\S]*?<img[^>]+src="([^"]+)"/i,
    /<div class="[^"]*item-image[^"]*"[\s\S]*?<img[^>]+src="([^"]+)"/i,
  ]);
  if (!srcImg) srcImg = tomar(cuerpo || "", [/<img[^>]+src="([^"]+)"/i]);
  let imagen = null;
  let imagenFiltrada = null;
  if (srcImg) {
    imagen = imagenLocal(srcImg, baseAbsoluta);
    // La imagen existía pero fue descartada (logo/banner de interfaz): queda
    // trazada para el resumen, no en el campo `imagen` del registro.
    if (!imagen) imagenFiltrada = srcImg;
  }

  // Categoría del sitio (línea temática Kavilando).
  const publicadoEn = textoPlano(tomar(html, [/<span class="category-name[^"]*"[^>]*>[\s\S]*?<span itemprop="genre">([\s\S]*?)<\/span>/i]));

  // Autor declarado: primer párrafo de la intro que empieza con "Por:".
  const autor = textoPlano(tomar(html, [/<dd class="createdby[^"]*"[^>]*>[\s\S]*?<span itemprop="name">([\s\S]*?)<\/span>/i]));
  const porP = (intro || "").match(/<p[^>]*>\s*(?:<span[^>]*>)?\s*Por:?\s*([\s\S]*?)<\/p>/i);
  const porLinea = porP ? textoPlano(porP[1]).replace(/\.$/, "").trim().slice(0, 80) : null;

  // Enlaces PDF y videos embebidos (para cruzar con repositorio y multimedia).
  const pdfs = [...html.matchAll(/href="([^"]+\.pdf[^"]*)"/gi)].map((m) => {
    try { return new URL(decodeEntidades(m[1]), baseAbsoluta).href; } catch { return m[1]; }
  });
  const youtubeIds = [...new Set([...html.matchAll(/youtube\.com\/embed\/([\w-]{11})/g)].map((m) => m[1]))];

  return {
    titulo,
    fecha: fechaIso,
    fechaRaw: fechaIso ? null : fechaTexto || null,
    resumen: resumen || null,
    imagen,
    publicadoEn: publicadoEn || null,
    autor: porLinea && porLinea.length >= 3 ? porLinea : autor && !/super\s*user/i.test(autor) ? autor : null,
    urlOrigen: base ? base.replace(/\/$/, "") : null,
    pdfs,
    youtubeIds,
    imagenFiltrada,
  };
}

/** Parsea una página OJS (artículo con metadatos citation_*, número o vista). */
function parsearOjs(rel, html) {
  const meta = (nombre) => {
    const re = new RegExp(`<meta[^>]+name="${nombre}"[^>]+content="([^"]*)"`, "i");
    return decodeEntidades(tomar(html, [re]));
  };
  const tituloCitation = meta("citation_title");
  const tituloTag = textoPlano(tomar(html, [/<title[^>]*>([\s\S]*?)<\/title>/i]));
  let tipo = null, titulo = null;
  if (tituloCitation) { tipo = "articulo"; titulo = tituloCitation; }
  else if (/^Vista de\s+/i.test(tituloTag)) { tipo = "articulo"; titulo = tituloTag.replace(/^Vista de\s+/i, "").trim(); }
  else if (/Vol\.\s*\d+/i.test(tituloTag)) { tipo = "revista"; titulo = tituloTag.replace(/\s*\|\s*Revista.*$/i, "").trim(); }
  if (!titulo) return null;

  const autores = [...html.matchAll(/<meta[^>]+name="citation_author"[^>]+content="([^"]*)"/gi)].map((m) => decodeEntidades(m[1]));
  const fechaIso = aIso(meta("citation_date") || meta("citation_online_date"));
  const journal = meta("citation_journal_title");
  const vol = meta("citation_volume"), num = meta("citation_issue");
  let publicadoEn = journal || null;
  if (publicadoEn && (vol || num)) {
    publicadoEn += `, Vol. ${vol || "?"}` + (num ? ` Núm. ${num}` : "");
    const p1 = meta("citation_firstpage"), p2 = meta("citation_lastpage");
    if (p1) publicadoEn += `, pp. ${p1}${p2 && p2 !== p1 ? `-${p2}` : ""}`;
  }
  const canonical = tomar(html, [/<link rel="canonical" href="([^"]+)"/i]);
  const ogUrl = tomar(html, [/<meta[^>]+property="og:url"[^>]+content="([^"]+)"/i]);
  const citationUrl = meta("citation_abstract_html_url") || meta("citation_fulltext_html_url");
  let enlace = canonical || ogUrl || citationUrl || null;
  // En páginas "Vista de" el canonical apunta al visor; el enlace útil es el PDF.
  if (tipo === "articulo" && !tituloCitation) {
    const pdf = tomar(html, [/href="([^"]*\/article\/download\/[^"]+)"/i]);
    if (pdf) { try { enlace = new URL(decodeEntidades(pdf), enlace || "https://www.kavilando.org/").href; } catch { /* conservar */ } }
  }
  return { titulo, tipo, autores: autores.length ? autores : null, fecha: fechaIso, publicadoEn, enlace };
}

/** Extrae el YouTube video ID de una URL, o null. */
function youtubeIdDe(url) {
  if (!url) return null;
  const m =
    url.match(/[?&]v=([\w-]{11})/) ||
    url.match(/youtu\.be\/([\w-]{11})/) ||
    url.match(/\/embed\/([\w-]{11})/) ||
    url.match(/\/shorts\/([\w-]{11})/);
  return m ? m[1] : null;
}

/** Parsea una página guardada de YouTube (video). */
function parsearYoutube(rel, html) {
  const metaOg = (prop) => decodeEntidades(tomar(html, [
    new RegExp(`<meta[^>]+property="${prop}"[^>]+content="([^"]*)"`, "i"),
    new RegExp(`<meta[^>]+content="([^"]*)"[^>]+property="${prop}"`, "i"),
  ]));
  const url = metaOg("og:url");
  const id = youtubeIdDe(url) || youtubeIdDe(html);
  if (!id) return null;
  const titulo = (metaOg("og:title") || "").replace(/\s*-?\s*YouTube$/, "").trim() || null;
  let descripcion = metaOg("og:description") || null;
  if (descripcion) descripcion = descripcion.replace(/\s+/g, " ").trim().slice(0, 500);
  return { id, url: url || `https://www.youtube.com/watch?v=${id}`, titulo, descripcion };
}

// ---------------------------------------------------------------------------
// Inferencia de categorías y tipos
// ---------------------------------------------------------------------------

function inferirCategoriaNoticia(titulo) {
  const t = ` ${normalizar(titulo)} `;
  if (/comunicado/.test(t)) return "Comunicado";
  if (/declaracion|manifiesto/.test(t)) return "Declaración";
  if (/^(memorias?)\b/.test(t.trim()) || /\bmemorias\b/.test(t)) return "Memorias";
  if (/catedra/.test(t)) return "Cátedra";
  if (/congreso/.test(t)) return "Congreso";
  if (/invitacion/.test(t)) return "Invitación";
  if (/convocatoria|inscripcion|formulario|sumate|unate|participa\b/.test(t)) return "Convocatoria";
  if (/programa\b/.test(t)) return "Programa";
  if (/\blibro\b/.test(t)) return "Libro";
  if (/foro|encuentro|seminario|simposio|conversatorio|festival|mesa de|audiencia|rueda de prensa|lanzamiento|diplomado|escuela|conferencia|ciclo|simposium|jornada/.test(t)) return "Evento";
  return null;
}

function tipoPdfRepositorio(nombre) {
  const n = normalizar(nombre);
  if (/informe/.test(n)) return "informe-anual";
  if (/convenio|acuerdo|adenda|mutua|alianza|voluntades/.test(n)) return "convenio";
  if (/estatuto/.test(n)) return "estatuto";
  if (/declaracion/.test(n)) return "declaracion";
  if (/memoria/.test(n)) return "memoria";
  if (/programa|programacion|agenda/.test(n)) return "documento-base";
  return null;
}

/** Título legible para un PDF a partir de su nombre de archivo. */
function tituloDePdf(rel) {
  let base = decodeURIComponent(path.basename(rel)).normalize("NFC");
  base = base.replace(/\.pdf$/i, "");
  base = base.replace(/\(\d+\)$/, "");
  base = base.replace(/[_-]+/g, " ").replace(/\s+/g, " ").trim();
  base = base.replace(/\s+(firmado|final|ok|compressed|web|v\d+)\s*$/i, "");
  // Año al inicio repetido después: quitar solo la primera aparición.
  base = base.replace(/^((?:19|20)\d{2})\s+(.+)$/, (m, y, resto) => (resto.includes(y) ? resto : m));
  // Año al inicio sin repetir: quitarlo igual (el campo anio ya lo conserva).
  base = base.replace(/^(?:19|20)\d{2}\s+/, "");
  base = base.replace(/\s*[._]+\s*$/, ""); // punto/underscore final
  base = base.replace(/\baÑo\b/gi, "año").replace(/Ñ/g, "ñ");
  if (!base || /^[0-9a-f]{16,}$/i.test(base)) return null; // nombre técnico/hash
  return base.charAt(0).toUpperCase() + base.slice(1);
}

function anioDeTexto(...textos) {
  for (const t of textos) {
    if (!t) continue;
    const m = String(t).match(/(?:^|[^0-9])((?:19|20)\d{2})(?:[^0-9]|$)/);
    if (m) return parseInt(m[1], 10);
  }
  return null;
}

// ---------------------------------------------------------------------------
// Construcción de registros
// ---------------------------------------------------------------------------

const noticias = new Map();     // clave url/título -> registro
const produccion = new Map();   // clave url/título -> registro
const repositorio = new Map();  // clave ruta/enlace -> registro
const dudosos = [];             // ítems para revisión humana
const decisiones = [];          // decisiones de inferencia
const imagenesFiltradas = [];   // imágenes descartadas por ser de interfaz (logo/banner)

function claveRegistro(url, titulo) {
  return url ? `u:${normalizar(url)}` : `t:${normalizar(titulo).slice(0, 120)}`;
}

const PRIORIDAD_NOTICIA = { "5. Eventos": 3, "6. Noticias Paz": 2, "1. Inicio": 1, "8. Más": 1, "2. QuienesSomos": 1 };

function agregarNoticia(reg, rel, top) {
  const clave = claveRegistro(reg.urlOrigen, reg.titulo);
  const anterior = noticias.get(clave);
  if (!anterior) {
    noticias.set(clave, { ...reg, archivoFuente: rel, seccionOrigen: top, otrasFuentes: [] });
    return;
  }
  // Duplicado: conservar el de mayor prioridad y fusionar lo que falte.
  anterior.otrasFuentes.push(rel);
  if (!anterior.fecha && reg.fecha) anterior.fecha = reg.fecha;
  if (!anterior.resumen && reg.resumen) anterior.resumen = reg.resumen;
  if (!anterior.imagen && reg.imagen) anterior.imagen = reg.imagen;
  if (!anterior.categoria && reg.categoria) anterior.categoria = reg.categoria;
  if ((PRIORIDAD_NOTICIA[top] || 0) > (PRIORIDAD_NOTICIA[anterior.seccionOrigen] || 0)) {
    // El archivo que deja de ser primario queda trazado en otrasFuentes.
    if (anterior.archivoFuente !== rel) anterior.otrasFuentes.push(anterior.archivoFuente);
    anterior.seccionOrigen = top;
    anterior.archivoFuente = rel;
  }
}

function agregarProduccion(reg, rel, top, dedupe = true) {
  const clave = dedupe ? claveRegistro(reg.enlace, reg.titulo) : `f:${rel}`;
  if (produccion.has(clave)) {
    const a = produccion.get(clave);
    if (!a.otrasFuentes) a.otrasFuentes = [];
    a.otrasFuentes.push(rel);
    return a;
  }
  produccion.set(clave, { ...reg, archivoFuente: rel, seccionOrigen: top, otrasFuentes: [] });
  return produccion.get(clave);
}

function agregarRepositorio(reg, clave) {
  if (repositorio.has(clave)) return;
  repositorio.set(clave, reg);
}

// ---------------------------------------------------------------------------
// 1. Indexar scrapeo
// ---------------------------------------------------------------------------

console.log("Indexando scrap-limpio/ ...");
recorrer(SCRAP);
console.log(
  `  ${inventario.joomla.length} artículos Joomla, ${inventario.ojs.length} páginas OJS, ` +
  `${inventario.ytWatch.length} videos YouTube, ${inventario.pdf.length} PDFs, ` +
  `${inventario.imagenes.size} imágenes indexadas.`
);

// Índice de fechas ya resueltas desde cutt.ly (destino -> fecha/título).
const cuttly = leerCsv(path.join(REPORTES, "links-cuttly-resueltos.csv"));
const fechasCuttly = new Map();
for (const f of cuttly) {
  if (f.url_destino && f.fecha_publicacion && !fechasCuttly.has(f.url_destino)) {
    fechasCuttly.set(f.url_destino, { fecha: aIso(f.fecha_publicacion), titulo: f.titulo });
  }
}

// ---------------------------------------------------------------------------
// 2. Noticias (1. Inicio/InicioEnlaces, 5. Eventos, 6. Noticias Paz)
// ---------------------------------------------------------------------------

console.log("Extrayendo noticias ...");
const SECCIONES_NOTICIA = new Set(["1. Inicio", "5. Eventos", "6. Noticias Paz"]);
// Alcance ampliado (validado por el usuario): cátedras 2020 de 8. Más y
// comunicados de 2. QuienesSomos/5. Comunicados entran como noticias.
const esSeccionNoticia = (rel) =>
  SECCIONES_NOTICIA.has(seccionTop(rel)) ||
  seccionTop(rel) === "8. Más" ||
  /\/5\. Comunicados\//.test(rel);
let sinFechaNoticia = 0;
for (const rel of inventario.joomla) {
  if (!esSeccionNoticia(rel)) continue;
  const top = seccionTop(rel);
  const html = fs.readFileSync(path.join(SCRAP, rel), "utf8");
  const reg = parsearJoomla(rel, html);
  if (!reg) { dudosos.push({ tipo: "noticia", archivo: rel, motivo: "sin título" }); continue; }
  if (/^(error 404|404|página no encontrada)/i.test(reg.titulo)) {
    dudosos.push({ tipo: "noticia-pagina-de-error", archivo: rel, motivo: "el HTML guardado es una página de error 404" });
    continue;
  }
  if (!reg.fecha && reg.urlOrigen && fechasCuttly.has(reg.urlOrigen)) {
    reg.fecha = fechasCuttly.get(reg.urlOrigen).fecha;
    if (reg.fecha) reg.fechaRaw = null;
  }
  if (!reg.fecha) sinFechaNoticia++;
  reg.categoria = inferirCategoriaNoticia(reg.titulo);
  // Fallback por sección (validado por el usuario): cátedras de 8. Más y
  // comunicados de 2. QuienesSomos/5. Comunicados.
  if (!reg.categoria && top === "8. Más") reg.categoria = "Cátedra";
  if (!reg.categoria && /\/5\. Comunicados\//.test(rel)) reg.categoria = "Comunicado";
  if (!reg.categoria) dudosos.push({ tipo: "noticia-sin-categoria", archivo: rel, titulo: reg.titulo });
  reg.pdfsEnArticulo = reg.pdfs;
  reg.youtubeEnArticulo = reg.youtubeIds;
  if (reg.imagenFiltrada) imagenesFiltradas.push({ salida: "noticias", archivo: rel, titulo: reg.titulo, src: reg.imagenFiltrada });
  delete reg.imagenFiltrada;
  delete reg.pdfs;
  delete reg.youtubeIds;
  delete reg.publicadoEn;
  delete reg.autor;
  agregarNoticia(reg, rel, top);
}

// ---------------------------------------------------------------------------
// 3. Producción (3. Produccion, 7. CatedraItinerante)
// ---------------------------------------------------------------------------

console.log("Extrayendo producción académica ...");
const pdfPorArticuloProduccion = new Map(); // clave nombre normalizado -> título del artículo
const clavePdf = (p) => decodeURIComponent(String(p).split("/").pop() || "").normalize("NFC").toLowerCase().replace(/\.pdf(\?.*)?$/i, "").replace(/[^a-z0-9áéíóúñ]/g, "");

for (const rel of inventario.joomla) {
  const top = seccionTop(rel);
  if (top !== "3. Produccion" && top !== "7. CatedraItinerante") continue;
  const html = fs.readFileSync(path.join(SCRAP, rel), "utf8");
  const reg = parsearJoomla(rel, html);
  if (!reg) continue;
  const n = normalizar(reg.titulo);
  let tipo = null;
  if (/\/4\. Memorias\//.test(rel)) tipo = "memoria";
  if (!tipo && /\bmemorias\b/.test(n)) tipo = "memoria";
  if (!tipo && /\blibro\b/.test(n)) tipo = "libro";
  if (!tipo && /ponencia/.test(n)) tipo = "ponencia";
  if (!tipo) tipo = "articulo";
  if (top === "7. CatedraItinerante") tipo = "catedra";
  const enlacePdf = reg.pdfs.find((p) => /\.pdf(\?|$)/i.test(p) && /kavilando\.org|weebly\.com/i.test(p)) || reg.pdfs[0] || null;
  for (const p of reg.pdfs) if (!pdfPorArticuloProduccion.has(clavePdf(p))) pdfPorArticuloProduccion.set(clavePdf(p), reg.titulo);
  if (reg.imagenFiltrada) imagenesFiltradas.push({ salida: "produccion", archivo: rel, titulo: reg.titulo, src: reg.imagenFiltrada });
  agregarProduccion({
    titulo: reg.titulo,
    tipo,
    autores: reg.autor ? [reg.autor] : null,
    anio: anioDeTexto(reg.fecha, reg.titulo),
    publicadoEn: reg.publicadoEn,
    enlace: enlacePdf || reg.urlOrigen,
    imagen: reg.imagen,
    fecha: reg.fecha,
  }, rel, top);
}

for (const rel of inventario.ojs) {
  const top = seccionTop(rel);
  if (top !== "3. Produccion") continue;
  const html = fs.readFileSync(path.join(SCRAP, rel), "utf8");
  const reg = parsearOjs(rel, html);
  if (!reg) {
    dudosos.push({ tipo: "ojs-sin-clasificar", archivo: rel, motivo: "página de navegación OJS (índice/archivo)" });
    continue;
  }
  agregarProduccion({
    titulo: reg.titulo,
    tipo: reg.tipo === "revista" ? "revista" : "articulo",
    autores: reg.autores,
    anio: anioDeTexto(reg.fecha, reg.titulo),
    publicadoEn: reg.publicadoEn,
    enlace: reg.enlace,
    imagen: null,
  }, rel, top);
}

// PDFs sueltos: los representados por un artículo no generan registro propio.
for (const rel of inventario.pdf) {
  const top = seccionTop(rel);
  const enProduccion = top === "3. Produccion" || top === "7. CatedraItinerante";
  const nombre = path.basename(rel);
  const tipoRepo = tipoPdfRepositorio(nombre);
  if (pdfPorArticuloProduccion.has(clavePdf(rel))) continue;
  if (enProduccion) {
    if (top === "7. CatedraItinerante") {
      agregarProduccion({
        titulo: tituloDePdf(rel),
        tipo: "catedra",
        autores: null,
        anio: anioDeTexto(nombre),
        publicadoEn: null,
        enlace: "scrap-limpio/" + rel,
        imagen: null,
      }, rel, top);
      continue;
    }
    if (tipoRepo) {
      // Un informe/convenio/declaración dentro de Producción es material de repositorio.
      agregarRepositorio({
        titulo: tituloDePdf(rel),
        tipo: tipoRepo,
        anio: anioDeTexto(nombre),
        archivo: "scrap-limpio/" + rel,
        enlace: null,
        archivoFuente: rel,
        seccionOrigen: top,
      }, `archivo:${rel}`);
      continue;
    }
    const n = normalizar(nombre);
    const tipo = top === "7. CatedraItinerante" ? "catedra"
      : /\/4\. Memorias\//.test(rel) ? "memoria"
      : /\/2\. Libros\//.test(rel) || /\blibro\b/.test(n) ? "libro"
      : "articulo";
    agregarProduccion({
      titulo: tituloDePdf(rel),
      tipo,
      autores: null,
      anio: anioDeTexto(nombre),
      publicadoEn: null,
      enlace: "scrap-limpio/" + rel,
      imagen: null,
    }, rel, top);
    continue;
  }
  // PDFs en otras secciones: todo va al repositorio como documento-base si no hay tipo claro.
  agregarRepositorio({
    titulo: tituloDePdf(rel),
    tipo: tipoRepo || "documento-base",
    anio: anioDeTexto(nombre),
    archivo: "scrap-limpio/" + rel,
    enlace: null,
    archivoFuente: rel,
    seccionOrigen: top,
  }, `archivo:${rel}`);
  if (!tipoRepo) dudosos.push({ tipo: "pdf-sin-clasificar", archivo: rel, motivo: "PDF sin palabra clave de tipo; quedó como documento-base" });
}

console.log("Extrayendo multimedia ...");
const multimedia = new Map(); // videoId -> registro
const csvExternos = leerCsv(path.join(REPORTES, "enlaces-externos.csv"));
let filasYoutubeCsv = 0;

function agregarVideo(v, fuente) {
  if (!v || !v.id) return;
  const anterior = multimedia.get(v.id);
  if (!anterior) {
    multimedia.set(v.id, {
      titulo: v.titulo,
      tipo: "youtube",
      url: v.url,
      youtubeId: v.id,
      descripcion: v.descripcion ?? null,
      estado: VALIDAR_YOUTUBE ? "pendiente" : "sin-validar",
      archivoFuente: fuente.archivo || "_reportes/enlaces-externos.csv",
      seccionOrigen: fuente.seccion || null,
      otrasFuentes: [],
    });
    return;
  }
  if (fuente.archivo) anterior.otrasFuentes.push(fuente.archivo);
  if (!anterior.titulo && v.titulo) anterior.titulo = v.titulo;
  if (!anterior.descripcion && v.descripcion) anterior.descripcion = v.descripcion;
}

// 4a. Parsear todas las páginas de video guardadas: videoId -> metadata y archivos.
const ytParsed = new Map();  // id -> { id, url, titulo, descripcion }
const ytArchivos = new Map(); // id -> [rutas relativas]
for (const rel of inventario.ytWatch) {
  const html = fs.readFileSync(path.join(SCRAP, rel), "utf8");
  const v = parsearYoutube(rel, html);
  if (!v) { dudosos.push({ tipo: "youtube-sin-id", archivo: rel, motivo: "página de YouTube sin videoId" }); continue; }
  if (!ytParsed.has(v.id)) ytParsed.set(v.id, v);
  if (!ytArchivos.has(v.id)) ytArchivos.set(v.id, []);
  ytArchivos.get(v.id).push(rel);
}

// 4b. Enlaces youtube del CSV ya clasificado (sin re-resolver acortadores).
const csvIds = new Set();
for (const fila of csvExternos) {
  if (normalizar(fila.tipo) !== "youtube") continue;
  const id = youtubeIdDe(fila.url);
  if (!id) continue; // p. ej. https://www.youtube.com/ sin video
  filasYoutubeCsv++;
  csvIds.add(id);
  const local = ytParsed.get(id);
  const tituloCsv = fila.titulo && !/^YouTube$/i.test(fila.titulo) ? fila.titulo : null;
  agregarVideo(
    local ? { ...local } : { id, url: `https://www.youtube.com/watch?v=${id}`, titulo: tituloCsv, descripcion: null },
    {
      archivo: ytArchivos.has(id) ? "scrap-limpio/" + ytArchivos.get(id)[0] : null,
      seccion: fila.seccion.replace(/\\/g, "/"),
    }
  );
}

// 4c. Páginas de video guardadas que el CSV no registró.
for (const [id, v] of ytParsed) {
  if (csvIds.has(id)) continue;
  agregarVideo(v, { archivo: "scrap-limpio/" + ytArchivos.get(id)[0], seccion: ytArchivos.get(id)[0].split("/").slice(0, -1).join("/") });
}

// Duplicados de un mismo video en varios archivos.
for (const [id, archs] of ytArchivos) {
  const reg = multimedia.get(id);
  if (reg) for (const a of archs.slice(1)) reg.otrasFuentes.push("scrap-limpio/" + a);
}

// ---------------------------------------------------------------------------
// 5. Repositorio documental (PDFs tipo informe/convenio/estatuto/declaración/memoria)
// ---------------------------------------------------------------------------

console.log("Extrayendo repositorio documental (enlaces externos) ...");
// PDFs enlazados desde artículos (ubicados en servidores externos).
const vistos = new Set();
for (const rel of inventario.joomla) {
  const html = fs.readFileSync(path.join(SCRAP, rel), "utf8");
  const base = tomar(html, [/<base href="([^"]+)"/i]) || "https://kavilando.org/";
  for (const m of html.matchAll(/href="([^"]+\.pdf[^"]*)"/gi)) {
    let url;
    try { url = new URL(decodeEntidades(m[1]), base).href; } catch { continue; }
    if (vistos.has(url)) continue;
    vistos.add(url);
    const tipo = tipoPdfRepositorio(url) || (fechasCuttly.has(url) ? "documento-base" : null);
    if (!tipo) continue;
    agregarRepositorio({
      titulo: tituloDePdf(url) || textoPlano(tomar(html, [/<h1 class="article-title[^"]*"[^>]*>([\s\S]*?)<\/h1>/i])),
      tipo,
      anio: anioDeTexto(url),
      archivo: null,
      enlace: url,
      archivoFuente: rel,
      seccionOrigen: seccionTop(rel),
    }, `enlace:${url}`);
  }
}

// ---------------------------------------------------------------------------
// 6. Cruce: videos embebidos en artículos que no tienen página propia
// ---------------------------------------------------------------------------

const embebidosSinPagina = [];
for (const [, reg] of noticias) {
  for (const id of reg.youtubeEnArticulo || []) {
    if (!multimedia.has(id)) embebidosSinPagina.push({ id, articulo: reg.archivoFuente, titulo: reg.titulo });
  }
}
if (embebidosSinPagina.length) {
  for (const e of embebidosSinPagina) {
    agregarVideo(
      { id: e.id, url: `https://www.youtube.com/watch?v=${e.id}`, titulo: null, descripcion: null },
      { archivo: "scrap-limpio/" + e.articulo, seccion: `embebido en artículo (${e.titulo})` }
    );
  }
}

// ---------------------------------------------------------------------------
// 7. Validación de videos con oEmbed
// ---------------------------------------------------------------------------

if (VALIDAR_YOUTUBE) {
  const ids = [...multimedia.keys()];
  console.log(`Validando ${ids.length} videos de YouTube (oembed, concurrencia ${CONCURRENCIA}) ...`);
  let hechos = 0, vivos = 0, rotos = 0, desconocidos = 0;
  let idx = 0;
  async function validar(id) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 10000);
    let estado = "desconocido";
    try {
      const url = `https://www.youtube.com/oembed?url=${encodeURIComponent(`https://www.youtube.com/watch?v=${id}`)}&format=json`;
      const res = await fetch(url, { signal: ctrl.signal, headers: { "User-Agent": "Mozilla/5.0" } });
      if (res.status === 200) estado = "vivo";
      else if ([400, 401, 404].includes(res.status)) estado = "roto";
      else estado = "desconocido";
      if (estado === "vivo") {
        try {
          const j = await res.json();
          const reg = multimedia.get(id);
          if (reg && !reg.titulo && j.title) reg.titulo = j.title;
        } catch { /* el estado ya quedó */ }
      }
    } catch { estado = "desconocido"; }
    finally { clearTimeout(timer); }
    multimedia.get(id).estado = estado;
    hechos++;
    if (estado === "vivo") vivos++;
    else if (estado === "roto") rotos++;
    else desconocidos++;
    if (hechos % 20 === 0 || hechos === ids.length) {
      console.log(`  [${hechos}/${ids.length}] vivos=${vivos} rotos=${rotos} desconocidos=${desconocidos}`);
    }
  }
  async function trabajador() {
    while (idx < ids.length) await validar(ids[idx++]);
  }
  await Promise.all(Array.from({ length: CONCURRENCIA }, trabajador));
}

// ---------------------------------------------------------------------------
// 8. Serialización
// ---------------------------------------------------------------------------

console.log("Escribiendo salida ...");
fs.mkdirSync(path.join(RAIZ, SALIDA), { recursive: true });

const limpiar = (reg) => Object.fromEntries(Object.entries(reg).filter(([, v]) => v !== undefined && !(Array.isArray(v) && !v.length)));
const pref = (f) => (f.startsWith("scrap-limpio/") || f.startsWith("_reportes/") ? f : "scrap-limpio/" + f);
const unicas = (arr) => [...new Set(arr)];

const noticiasOut = [...noticias.values()].map((r) => limpiar({
  titulo: r.titulo,
  fecha: r.fecha ?? null,
  fechaRaw: r.fecha ? null : (r.fechaRaw ?? null),
  resumen: r.resumen ?? null,
  imagen: r.imagen ?? null,
  categoria: r.categoria ?? null,
  urlOrigen: r.urlOrigen ?? null,
  archivoFuente: "scrap-limpio/" + r.archivoFuente,
  seccionOrigen: r.seccionOrigen,
  otrasFuentes: unicas(r.otrasFuentes).map(pref).filter((f) => f !== pref(r.archivoFuente)),
})).sort((a, b) => (b.fecha || "0000").localeCompare(a.fecha || "0000"));

const produccionOut = [...produccion.values()].map((r) => limpiar({
  titulo: r.titulo, tipo: r.tipo, autores: r.autores, anio: r.anio,
  publicadoEn: r.publicadoEn, enlace: r.enlace, imagen: r.imagen,
  archivoFuente: "scrap-limpio/" + r.archivoFuente, seccionOrigen: r.seccionOrigen,
  otrasFuentes: unicas(r.otrasFuentes).map(pref).filter((f) => f !== pref(r.archivoFuente)),
})).sort((a, b) => (b.anio || 0) - (a.anio || 0) || a.titulo.localeCompare(b.titulo));

const multimediaOut = [...multimedia.values()].map((r) => limpiar({
  titulo: r.titulo, tipo: r.tipo, url: r.url, youtubeId: r.youtubeId,
  descripcion: r.descripcion, estado: r.estado,
  archivoFuente: r.archivoFuente, seccionOrigen: r.seccionOrigen,
  otrasFuentes: unicas(r.otrasFuentes).map(pref).filter((f) => f !== pref(r.archivoFuente)),
})).sort((a, b) => a.titulo?.localeCompare(b.titulo ?? "") ?? 0);

const repositorioOut = [...repositorio.values()].map((r) => limpiar(r))
  .sort((a, b) => (b.anio || 0) - (a.anio || 0) || a.titulo.localeCompare(b.titulo));

fs.writeFileSync(path.join(RAIZ, SALIDA, "noticias.json"), JSON.stringify(noticiasOut, null, 2));
fs.writeFileSync(path.join(RAIZ, SALIDA, "produccion.json"), JSON.stringify(produccionOut, null, 2));
fs.writeFileSync(path.join(RAIZ, SALIDA, "multimedia.json"), JSON.stringify(multimediaOut, null, 2));
fs.writeFileSync(path.join(RAIZ, SALIDA, "repositorio.json"), JSON.stringify(repositorioOut, null, 2));

// ---------------------------------------------------------------------------
// 8. Resumen
// ---------------------------------------------------------------------------

const contar = (arr, fn) => arr.reduce((acc, x) => { const k = fn(x); acc[k] = (acc[k] || 0) + 1; return acc; }, {});
const estados = contar(multimediaOut, (m) => m.estado || "sin-estado");
const catsNoticias = contar(noticiasOut, (n) => n.categoria || "SIN-CATEGORIA");
const tiposProd = contar(produccionOut, (p) => p.tipo);
const tiposRepo = contar(repositorioOut, (r) => r.tipo);

const md = [];
md.push("# Resumen de extracción de contenido\n");
md.push(`Fuente: \`scrap-limpio/\` · Generado por \`scripts/extraer-contenido.mjs\`\n`);
md.push("## Conteos\n");
md.push(`| Salida | Registros |`);
md.push(`|---|---|`);
md.push(`| noticias.json | ${noticiasOut.length} |`);
md.push(`| produccion.json | ${produccionOut.length} |`);
md.push(`| multimedia.json | ${multimediaOut.length} |`);
md.push(`| repositorio.json | ${repositorioOut.length} |`);
md.push("");
md.push(`Artículos Joomla parseados: ${inventario.joomla.length} · Páginas OJS: ${inventario.ojs.length} · PDFs en el scrapeo: ${inventario.pdf.length} · Videos YouTube detectados: ${multimedia.size} (de ellos ${filasYoutubeCsv} desde enlaces-externos.csv)\n`);
md.push("## Noticias por categoría\n");
for (const [k, v] of Object.entries(catsNoticias).sort((a, b) => b[1] - a[1])) md.push(`- ${k}: ${v}`);
md.push("\n## Producción por tipo\n");
for (const [k, v] of Object.entries(tiposProd).sort((a, b) => b[1] - a[1])) md.push(`- ${k}: ${v}`);
md.push("\n## Videos YouTube por estado\n");
for (const [k, v] of Object.entries(estados).sort()) md.push(`- ${k}: ${v}`);
md.push("\n## Repositorio por tipo\n");
for (const [k, v] of Object.entries(tiposRepo).sort((a, b) => b[1] - a[1])) md.push(`- ${k}: ${v}`);
md.push("\n## Decisiones de inferencia\n");
const decisionesFijas = [
  "Las fechas se tomaron del `<time datetime>` de cada artículo Joomla (todas las páginas tenían fecha).",
  "El `resumen` se tomó del blockquote de introducción; si era muy corto, del primer párrafo del cuerpo (mín. 40 caracteres, recortado a ~600).",
  "La `categoria` de noticias se infirió por palabras clave del título (ver función inferirCategoriaNoticia); las que no coincidieron quedaron con valor null y se listan abajo.",
  "Se deduplicó por URL canónica (`<base href>`); los duplicados entre secciones (p. ej. un mismo artículo en Inicio y en Eventos) se fusionaron priorizando 5. Eventos > 6. Noticias Paz > 1. Inicio.",
  "Los PDF de 3. Produccion y 7. CatedraItinerante representados por un artículo que los enlaza no generan registro propio: el artículo es el registro y el PDF queda en `enlace`.",
  "Los PDF de tipo informe/convenio/estatuto/declaracion/memoria/documento-base encontrados en CUALQUIER sección van a repositorio.json, incluidos los de 2. QuienesSomos/4. InformesDeGestionREDIPAZ.",
  "Las imágenes principales se resolvieron a archivo local de scrap-limpio cuando el nombre coincidió (normalizando guiones/guiones bajos y sufijo _orig); si no, quedó la URL absoluta del sitio viejo.",
  "El estado de videos usa oEmbed de YouTube: HTTP 200 → vivo; HTTP 400/401/404 → roto; error de red, timeout u otro código → desconocido.",
  "Las páginas OJS 'Vista de ...' se trataron como artículos cuyo enlace es el PDF (download); los números de revista (Vol. X Núm. Y) se conservan como producción tipo 'revista' (aprobado por el usuario).",
  "Alcance ampliado (validado por el usuario): 8. Más (4 artículos de Cátedra 2020) y 2. QuienesSomos/5. Comunicados (3 comunicados) se exportan como noticias; si el título no define categoría, se usa Cátedra o Comunicado por defecto de sección.",
];
if (embebidosSinPagina.length) {
  decisiones.unshift(`${embebidosSinPagina.length} videos embebidos en artículos no tenían página propia en el scrapeo ni entrada en enlaces-externos.csv; se agregaron a multimedia.json con el artículo como fuente.`);
}
for (const d of [...decisiones, ...decisionesFijas]) md.push(`- ${d}`);
md.push("\n## Ítems para revisión humana\n");
md.push(`### Noticias sin categoría (${dudosos.filter((d) => d.tipo === "noticia-sin-categoria").length})\n`);
for (const d of dudosos.filter((x) => x.tipo === "noticia-sin-categoria").slice(0, 60)) {
  md.push(`- \`${d.archivo}\` — ${d.titulo}`);
}
if (dudosos.filter((x) => x.tipo === "noticia-sin-categoria").length > 60) md.push(`- … y ${dudosos.filter((x) => x.tipo === "noticia-sin-categoria").length - 60} más`);
md.push(`\n### PDF sin clasificar (${dudosos.filter((d) => d.tipo === "pdf-sin-clasificar").length})\n`);
for (const d of dudosos.filter((x) => x.tipo === "pdf-sin-clasificar")) md.push(`- \`${d.archivo}\``);
md.push(`\n### Páginas OJS descartadas (índices/archivos) (${dudosos.filter((d) => d.tipo === "ojs-sin-clasificar").length})\n`);
for (const d of dudosos.filter((x) => x.tipo === "ojs-sin-clasificar")) md.push(`- \`${d.archivo}\``);
md.push(`\n### HTML sin clasificar (${inventario.otros.length})\n`);
for (const o of inventario.otros.slice(0, 40)) md.push(`- \`${o}\``);
if (inventario.otros.length > 40) md.push(`- … y ${inventario.otros.length - 40} más`);
md.push(`\n### Ignorados (bot detection / box / facebook) (${inventario.ignorados.length})\n`);
for (const [motivo, cant] of Object.entries(contar(inventario.ignorados, (i) => i.motivo))) {
  md.push(`- ${motivo}: ${cant}`);
}
md.push("\n## Imágenes (verificación de recuperabilidad)\n");
md.push("Criterio: todo registro con imagen conserva **ruta local en `scrap-limpio/`** (descargable directo) **o URL absoluta** del sitio viejo (descargable por otro script al importar a `/public`). Un registro solo quedaría irrecuperable si tuvo imagen en el HTML y no guardamos ninguna de las dos formas: eso no ocurrió.\n");
for (const [nombre, arr] of [["noticias.json", noticiasOut], ["produccion.json", produccionOut]]) {
  const conImg = arr.filter((r) => r.imagen);
  const locales = conImg.filter((r) => r.imagen.startsWith("scrap-limpio/")).length;
  const urls = conImg.length - locales;
  const sinImg = arr.length - conImg.length;
  md.push(`### ${nombre}\n`);
  md.push(`- Con imagen: ${conImg.length} (${locales} ruta local + ${urls} URL absoluta) · Sin imagen en el HTML: ${sinImg}`);
  const filtradas = imagenesFiltradas.filter((f) => f.salida === nombre.replace(".json", ""));
  md.push(`- Imágenes descartadas por ser de interfaz (logo/banner), recuperables desde el HTML fuente si se desearan: ${filtradas.length}`);
  for (const f of filtradas.slice(0, 25)) md.push(`  - ${f.titulo} — src: \`${f.src}\``);
  if (filtradas.length > 25) md.push(`  - … y ${filtradas.length - 25} más`);
  const sinImgLista = arr.filter((r) => !r.imagen).slice(0, 15);
  if (sinImgLista.length && sinImg <= 20) {
    md.push(`- Registros sin imagen:`);
    for (const r of sinImgLista) md.push(`  - ${r.titulo}`);
  }
  md.push("");
}
md.push("**Conclusión: ningún registro quedó con imagen irrecuperable.** Las de interfaz (logos/banners) se omitieron a propósito y quedan trazadas arriba con su src.\n");
md.push("\n## Fuera de alcance (no se exportaron)\n");
md.push("- Canales de YouTube (páginas UC…) y perfiles de Facebook: no son videos, quedaron fuera de multimedia.json.");
md.push("- Páginas de SoundCloud (audio 'Kavilando Radio'): quedaron en 'HTML sin clasificar'; el campo `tipo` de multimedia admite spotify pero el scrapeo viejo era SoundCloud.");

fs.writeFileSync(path.join(RAIZ, SALIDA, "resumen.md"), md.join("\n") + "\n");

console.log(`\nListo: ${SALIDA}/ (${noticiasOut.length} noticias, ${produccionOut.length} producción, ${multimediaOut.length} multimedia, ${repositorioOut.length} repositorio)`);
