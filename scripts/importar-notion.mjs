#!/usr/bin/env node
/**
 * importar-notion.mjs
 *
 * Importa los JSON de scrap-estructurado/ a las 4 bases de datos de Notion
 * (Noticias y Eventos, Producción Académica, Multimedia, Repositorio).
 *
 * Antes de importar, copia/descarga los medios al repo del sitio nuevo:
 *   - imágenes (noticias y portadas)  → public/images/contenido/
 *   - PDFs (repositorio y producción) → public/documentos/
 * y en Notion quedan como rutas del sitio (/images/contenido/..., /documentos/...).
 *
 * Uso:
 *   node scripts/importar-notion.mjs [--simular] [--reiniciar] [--solo-verificar]
 *
 * Opciones:
 *   --simular          Dry-run: sin escrituras en Notion ni descargas/copias.
 *                      Solo reporta qué se haría (hace lecturas de esquema).
 *   --reiniciar        Ignora scrap-estructurado/.import-state.json e importa
 *                      todo de nuevo (crea páginas duplicadas en Notion).
 *   --solo-verificar   No importa: solo cuenta y muestrea las 4 bases (query
 *                      paginado) comparando contra los JSON de origen.
 *
 * Idempotencia: scrap-estructurado/.import-state.json guarda clave→pageId.
 *
 * Requiere en .env.local: NOTION_TOKEN, NOTION_DB_NOTICIAS,
 * NOTION_DB_PRODUCCION, NOTION_DB_MULTIMEDIA, NOTION_DB_REPOSITORIO.
 */

import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";

// ---------------------------------------------------------------------------
// Configuración
// ---------------------------------------------------------------------------

const args = process.argv.slice(2);
const SIMULAR = args.includes("--simular");
const REINICIAR = args.includes("--reiniciar");
const SOLO_VERIFICAR = args.includes("--solo-verificar");

const RAIZ = process.cwd();
const ESTR = path.join(RAIZ, "scrap-estructurado");
const STATE_PATH = path.join(ESTR, ".import-state.json");
const IMG_DIR = path.join(RAIZ, "public", "images", "contenido");
const PDF_DIR = path.join(RAIZ, "public", "documentos");

// Prefijo para convertir rutas relativas de medios a URL absoluta si la API
// de Notion rechaza el valor relativo en una propiedad url.
const ORIGEN_SITIO = "https://www.redipaz.org";

const RITMO_MS = 400;           // ~2.5 req/s sostenido
const TIMEOUT_MEDIO_MS = 15000; // imágenes y PDFs
const MAX_INTENTOS = 4;

const UA = { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120 Safari/537.36" };

// Categorías que convierten una noticia en evento (para la propiedad Tipo).
const CATS_EVENTO = new Set([
  "catedra", "congreso", "foro", "seminario", "taller", "festival", "encuentro",
  "invitacion", "conversatorio", "simposio", "audiencia", "lanzamiento", "evento",
]);

// ---------------------------------------------------------------------------
// Carga de .env.local (igual que verificar-notion.mjs; nunca se imprime)
// ---------------------------------------------------------------------------

const envPath = path.resolve(".env.local");
if (!fs.existsSync(envPath)) {
  console.error("No existe .env.local en la raíz del proyecto.");
  process.exit(1);
}
for (const linea of fs.readFileSync(envPath, "utf8").split(/\r?\n/)) {
  const m = linea.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
  if (m && !linea.trim().startsWith("#") && !process.env[m[1]]) {
    process.env[m[1]] = m[2].replace(/^["']|["']$/g, "");
  }
}
const TOKEN = process.env.NOTION_TOKEN ?? "";
if (!TOKEN) { console.error("NOTION_TOKEN vacío en .env.local"); process.exit(1); }

const BASES = {
  noticias: { id: process.env.NOTION_DB_NOTICIAS ?? "", archivo: "noticias.json", nombre: "Noticias y Eventos" },
  produccion: { id: process.env.NOTION_DB_PRODUCCION ?? "", archivo: "produccion.json", nombre: "Producción Académica" },
  multimedia: { id: process.env.NOTION_DB_MULTIMEDIA ?? "", archivo: "multimedia.json", nombre: "Multimedia" },
  repositorio: { id: process.env.NOTION_DB_REPOSITORIO ?? "", archivo: "repositorio.json", nombre: "Repositorio" },
};

// ---------------------------------------------------------------------------
// Utilidades
// ---------------------------------------------------------------------------

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const norm = (t) => (t || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
const slug = (t, max = 55) =>
  norm(t).replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, max).replace(/-+$/, "") || "sin-titulo";
const hash8 = (s) => crypto.createHash("sha1").update(String(s)).digest("hex").slice(0, 8);
const cortar = (t, n = 1900) => (t && t.length > n ? t.slice(0, n) : t);

const rt = (t) => (t ? { rich_text: [{ type: "text", text: { content: cortar(t) } }] } : undefined);
const tituloProp = (t) => ({ title: [{ type: "text", text: { content: cortar(t || "Sin título") } }] });
const select = (v) => (v ? { select: { name: cortar(v, 100) } } : undefined);
const fechaProp = (iso) => (iso ? { date: { start: iso } } : undefined);
const num = (n) => (typeof n === "number" && !Number.isNaN(n) ? { number: n } : undefined);
const urlProp = (u) => (u ? { url: u } : undefined);
const checkbox = { checkbox: true };

const hoyLocal = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

function cargarJson(nombre) {
  return JSON.parse(fs.readFileSync(path.join(ESTR, nombre), "utf8"));
}

// ---------------------------------------------------------------------------
// Cliente API con throttle + reintentos (429 respeta Retry-After; 5xx/red: backoff)
// ---------------------------------------------------------------------------

let ultimaReq = 0;
async function api(metodo, ruta, payload) {
  let esperado = null;
  for (let intento = 1; intento <= MAX_INTENTOS; intento++) {
    const ahora = Date.now();
    const espera = Math.max(0, RITMO_MS - (ahora - ultimaReq));
    if (espera) await sleep(espera);
    ultimaReq = Date.now();
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), TIMEOUT_MEDIO_MS + 20000);
    try {
      const res = await fetch(`https://api.notion.com/v1${ruta}`, {
        method: metodo,
        signal: ctrl.signal,
        headers: {
          Authorization: `Bearer ${TOKEN}`,
          "Notion-Version": "2022-06-28",
          "Content-Type": "application/json",
        },
        body: payload ? JSON.stringify(payload) : undefined,
      });
      clearTimeout(timer);
      if (res.status === 429) {
        const ra = parseFloat(res.headers.get("retry-after") || "2");
        esperado = `429 (Retry-After ${ra}s)`;
        await sleep(ra * 1000 + 300);
        continue;
      }
      if (res.status >= 500) {
        esperado = `HTTP ${res.status}`;
        await sleep(1000 * 2 ** (intento - 1));
        continue;
      }
      if (res.status === 400) {
        const cuerpo = await res.json().catch(() => ({}));
        return { ok: false, status: 400, cuerpo };
      }
      if (!res.ok) {
        const cuerpo = await res.json().catch(() => ({}));
        return { ok: false, status: res.status, cuerpo };
      }
      return { ok: true, cuerpo: await res.json() };
    } catch (e) {
      clearTimeout(timer);
      esperado = e.name === "AbortError" ? "timeout" : `red: ${e.cause?.code ?? e.message}`;
      await sleep(1000 * 2 ** (intento - 1));
    }
  }
  return { ok: false, status: -1, cuerpo: { message: `falló tras ${MAX_INTENTOS} intentos (${esperado})` } };
}

// Crea una página en dos pasos: POST solo con el título y PATCH con el resto
// de las propiedades. El POST con 3+ propiedades falla sistemáticamente en
// estas bases ("body.properties.X.id should be defined"), mientras que el
// PATCH acepta cualquier cantidad de propiedades y admite URLs relativas.
async function crearPagina(dbId, properties) {
  const idDb = dbId.replace(/-/g, "");
  if (SIMULAR) return { ok: true, cuerpo: { id: "simulado" } };
  const { Name, ...resto } = properties;
  const res = await api("POST", "/pages", { parent: { database_id: idDb }, properties: { Name } });
  if (!res.ok) return res;
  const pageId = res.cuerpo.id;
  const clavesResto = Object.keys(resto);
  if (!clavesResto.length) return res;
  let pres = await api("PATCH", `/pages/${pageId}`, { properties: resto });
  if (!pres.ok && pres.status === 400) {
    const msg = JSON.stringify(pres.cuerpo);
    if (msg.includes("url") && msg.includes("validation")) {
      const arregladas = Object.fromEntries(
        Object.entries(resto).map(([k, v]) => {
          if (v && typeof v === "object" && typeof v.url === "string" && v.url.startsWith("/")) {
            return [k, { url: ORIGEN_SITIO + v.url }];
          }
          return [k, v];
        })
      );
      pres = await api("PATCH", `/pages/${pageId}`, { properties: arregladas });
      if (pres.ok) pres.prefijoAplicado = true;
    }
  }
  if (!pres.ok) {
    // El título quedó creado sin el resto de propiedades: archivar el huérfano
    // para que una re-ejecución no genere duplicados.
    await api("PATCH", `/pages/${pageId}`, { archived: true });
    pres.cuerpo = { ...(pres.cuerpo || {}), message: `(página huérfana archivada) ${pres.cuerpo?.message ?? pres.status}` };
    return pres;
  }
  return { ok: true, cuerpo: { id: pageId }, prefijoAplicado: pres.prefijoAplicado };
}

// ---------------------------------------------------------------------------
// Medios: copia/descarga de imágenes y PDFs a public/
// ---------------------------------------------------------------------------

const EXT_POR_CT = {
  "image/jpeg": ".jpg", "image/jpg": ".jpg", "image/png": ".png", "image/webp": ".webp",
  "image/gif": ".gif", "image/svg+xml": ".svg", "image/avif": ".avif",
  "application/pdf": ".pdf",
};
function extDeMagia(buf) {
  if (!buf || buf.length < 12) return "";
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return ".jpg";
  if (buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47) return ".png";
  if (buf.slice(0, 4).toString("ascii") === "RIFF" && buf.slice(8, 12).toString("ascii") === "WEBP") return ".webp";
  if (buf.slice(0, 4).toString("ascii") === "GIF8") return ".gif";
  if (buf.slice(0, 4).toString("ascii") === "%PDF") return ".pdf";
  return "";
}
const extDeUrl = (u) => { const m = String(u).match(/\.([a-z0-9]{2,5})(?:[?#]|$)/i); return m ? "." + m[1].toLowerCase() : ""; };

const medios = {
  porUrl: new Map(),        // url → resultado (dedupe en la corrida)
  pesoNuevo: 0,             // bytes escritos en esta corrida
  copiados: 0, descargados: 0, reutilizados: 0, fallados: [],

  async obtener(origen, { esPdf = false, titulo = "" } = {}) {
    if (this.porUrl.has(origen)) return this.porUrl.get(origen);
    const dir = esPdf ? PDF_DIR : IMG_DIR;
    const rutaPublic = esPdf ? "/documentos/" : "/images/contenido/";
    const resultado = { ruta: null, error: null };
    this.porUrl.set(origen, resultado);
    try {
      let buffer = null, ext = "";
      if (origen.startsWith("scrap-limpio/")) {
        const local = path.join(RAIZ, ...origen.split("/"));
        if (!fs.existsSync(local)) throw new Error("no existe el archivo local");
        buffer = fs.readFileSync(local);
        ext = extDeUrl(origen) || extDeMagia(buffer) || (esPdf ? ".pdf" : ".jpg");
      } else {
        if (SIMULAR) { resultado.simulado = true; return resultado; }
        const ctrl = new AbortController();
        const timer = setTimeout(() => ctrl.abort(), TIMEOUT_MEDIO_MS);
        const res = await fetch(origen, { signal: ctrl.signal, headers: UA, redirect: "follow" });
        clearTimeout(timer);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const ct = (res.headers.get("content-type") || "").split(";")[0].trim().toLowerCase();
        buffer = Buffer.from(await res.arrayBuffer());
        if (!esPdf && !ct.startsWith("image/") && !extDeMagia(buffer)) throw new Error(`content-type no es imagen (${ct || "?"})`);
        ext = EXT_POR_CT[ct] || extDeMagia(buffer) || extDeUrl(origen) || (esPdf ? ".pdf" : ".jpg");
      }
      if (!buffer || !buffer.length) throw new Error("contenido vacío");

      let nombre;
      if (esPdf) {
        nombre = `${slug(titulo, 60)}${ext || ".pdf"}`;
        let destino = path.join(dir, nombre);
        if (fs.existsSync(destino) && fs.statSync(destino).size !== buffer.length) {
          nombre = `${slug(titulo, 50)}-${hash8(origen)}${ext || ".pdf"}`;
          destino = path.join(dir, nombre);
        }
        if (fs.existsSync(destino)) { this.reutilizados++; resultado.ruta = rutaPublic + nombre; return resultado; }
      } else {
        // Nombre con hash por URL: dedupe natural entre corridas.
        const base = `${slug(titulo, 45)}-${hash8(origen)}`;
        nombre = `${base}${ext}`;
        const destino = path.join(dir, nombre);
        if (fs.existsSync(destino)) { this.reutilizados++; resultado.ruta = rutaPublic + nombre; return resultado; }
      }
      if (SIMULAR) { resultado.simulado = true; resultado.nombrePrevisto = nombre; return resultado; }
      fs.mkdirSync(dir, { recursive: true });
      fs.writeFileSync(path.join(dir, nombre), buffer);
      this.pesoNuevo += buffer.length;
      if (origen.startsWith("scrap-limpio/")) this.copiados++; else this.descargados++;
      resultado.ruta = rutaPublic + nombre;
    } catch (e) {
      resultado.error = String(e.message || e);
      this.fallados.push({ origen, error: resultado.error });
    }
    return resultado;
  },
};

// ---------------------------------------------------------------------------
// Mapeo de registros a propiedades de Notion
// ---------------------------------------------------------------------------

const TIPO_PROD = { libro: "Libro", catedra: "Cátedra", ponencia: "Ponencia", articulo: "Artículo", memoria: "Memoria", revista: "Revista" };

function propsNoticia(reg, rutaImagen) {
  const esEvento = reg.categoria && CATS_EVENTO.has(norm(reg.categoria));
  const tipo = esEvento ? (reg.fecha >= HOY ? "Próximo evento" : "Evento pasado") : "Noticia";
  return {
    Name: tituloProp(reg.titulo),
    Fecha: fechaProp(reg.fecha),
    Tipo: select(tipo),
    "Categoría": select(reg.categoria),
    Resumen: rt(reg.resumen),
    Imagen: urlProp(rutaImagen),
    Publicado: checkbox,
  };
}

function propsProduccion(reg, rutaPortada, rutaPdf) {
  const enlace = reg.enlace && reg.enlace.startsWith("http") ? reg.enlace : rutaPdf;
  return {
    Name: tituloProp(reg.titulo),
    Tipo: select(TIPO_PROD[reg.tipo] || (reg.tipo ? reg.tipo[0].toUpperCase() + reg.tipo.slice(1) : null)),
    "Autor(es)": rt(Array.isArray(reg.autores) ? reg.autores.join(", ") : null),
    Año: num(reg.anio),
    "Publicado en": rt(reg.publicadoEn),
    Portada: urlProp(rutaPortada),
    Enlace: urlProp(enlace),
    Publicado: checkbox,
  };
}

function propsMultimedia(reg) {
  return {
    Name: tituloProp(reg.titulo || `Video YouTube (${reg.youtubeId})`),
    Tipo: select("YouTube"),
    "URL del video": urlProp(reg.url),
    Categoría: select(reg.categoria),
    Descripción: rt(reg.descripcion),
    Publicado: checkbox,
  };
}

function propsRepositorio(reg, rutaPdf) {
  const tipo = reg.tipo === "informe-anual" ? "Informe anual" : "Documento base";
  return {
    Name: tituloProp(reg.titulo),
    Tipo: select(tipo),
    Año: num(reg.anio),
    "Enlace de descarga": urlProp(rutaPdf || (reg.enlace && reg.enlace.startsWith("http") ? reg.enlace : null)),
    Publicado: checkbox,
  };
}

function limpiarNulos(obj) {
  return Object.fromEntries(Object.entries(obj).filter(([, v]) => v !== undefined && v !== null));
}

// Clave estable por registro (para .import-state.json)
const claveDe = {
  noticias: (r) => `u:${r.urlOrigen ?? r.titulo}`,
  produccion: (r) => `e:${r.enlace ?? r.titulo}`,
  multimedia: (r) => `y:${r.youtubeId}`,
  repositorio: (r) => `f:${r.archivo ?? r.enlace ?? r.titulo}`,
};

// ---------------------------------------------------------------------------
// Estado e importación
// ---------------------------------------------------------------------------

let state = {};
if (!REINICIAR && fs.existsSync(STATE_PATH)) {
  try { state = JSON.parse(fs.readFileSync(STATE_PATH, "utf8")); } catch { state = {}; }
}

const HOY = hoyLocal();
const resumen = {
  creados: {}, saltados: {}, fallidos: {}, urlPrefijadas: 0,
  medios: { copiados: 0, descargados: 0, reutilizados: 0, pesoNuevo: 0, fallos: [] },
};

// Diagnóstico: imprime el payload del primer registro de cada base sin enviarlo.
if (args.includes("--debug-payload")) {
  const HOYD = hoyLocal();
  const n0 = cargarJson("noticias.json")[0];
  const p0 = cargarJson("produccion.json")[0];
  console.log("NOTICIA[0]:", JSON.stringify(limpiarNulos(propsNoticia(n0, "/images/contenido/ejemplo.jpg")), null, 1).slice(0, 1200));
  console.log("\nPRODUCCION[0]:", JSON.stringify(limpiarNulos(propsProduccion(p0, "/images/contenido/ej2.jpg", "/documentos/ej.pdf")), null, 1).slice(0, 1200));
  process.exit(0);
}

async function importarBase(clave) {
  const base = BASES[clave];
  const registros = cargarJson(base.archivo);
  const elegibles = clave === "multimedia" ? registros.filter((r) => r.estado === "vivo") : registros;
  resumen.creados[clave] = 0; resumen.saltados[clave] = 0; resumen.fallidos[clave] = [];

  console.log(`\n=== ${base.nombre} (${elegibles.length} registros elegibles${clave === "multimedia" ? " de " + registros.length : ""}) ===`);
  let n = 0;
  for (const reg of elegibles) {
    n++;
    const k = claveDe[clave](reg);
    if (!REINICIAR && state[`${clave}:${k}`]) { resumen.saltados[clave]++; continue; }

    // Medios asociados
    let rutaImagen = null, rutaPdf = null;
    if (clave === "noticias" || clave === "produccion") {
      if (reg.imagen) {
        const m = await medios.obtener(reg.imagen, { titulo: reg.titulo });
        rutaImagen = m.ruta;
        if (m.error) console.log(`  · imagen falló (${reg.titulo.slice(0, 40)}…): ${m.error}`);
      }
    }
    if (clave === "produccion" && reg.enlace && reg.enlace.startsWith("scrap-limpio/")) {
      const m = await medios.obtener(reg.enlace, { esPdf: true, titulo: reg.titulo });
      rutaPdf = m.ruta;
      if (m.error) console.log(`  · PDF falló (${reg.titulo.slice(0, 40)}…): ${m.error}`);
    }
    if (clave === "repositorio") {
      const origen = reg.archivo || reg.enlace;
      if (origen && (origen.startsWith("scrap-limpio/") || origen.startsWith("http"))) {
        const m = await medios.obtener(origen, { esPdf: true, titulo: reg.titulo || "documento" });
        rutaPdf = m.ruta;
        if (m.error) console.log(`  · documento falló (${String(reg.titulo).slice(0, 40)}…): ${m.error}`);
      }
    }

    const properties = limpiarNulos(
      clave === "noticias" ? propsNoticia(reg, rutaImagen)
      : clave === "produccion" ? propsProduccion(reg, rutaImagen, rutaPdf)
      : clave === "multimedia" ? propsMultimedia(reg)
      : propsRepositorio(reg, rutaPdf)
    );

    const res = await crearPagina(base.id, properties);
    if (res.ok) {
      resumen.creados[clave]++;
      if (res.prefijoAplicado) resumen.urlPrefijadas++;
      state[`${clave}:${k}`] = { pageId: res.cuerpo.id, ts: new Date().toISOString() };
      if (!SIMULAR && resumen.creados[clave] % 10 === 0) fs.writeFileSync(STATE_PATH, JSON.stringify(state, null, 1));
    } else {
      resumen.fallidos[clave].push({ k, error: res.cuerpo?.message ?? `HTTP ${res.status}` });
      console.log(`  ✗ fallo: ${String(reg.titulo).slice(0, 50)} — ${res.cuerpo?.message ?? res.status}`);
    }
    if (n % 25 === 0) console.log(`  … ${n}/${elegibles.length} procesados (${resumen.creados[clave]} creados, ${resumen.saltados[clave]} saltados)`);
  }
  console.log(`→ ${base.nombre}: ${resumen.creados[clave]} creados, ${resumen.saltados[clave]} saltados, ${resumen.fallidos[clave].length} fallidos`);
}

// ---------------------------------------------------------------------------
// Verificación post-import (query paginado + muestreo)
// ---------------------------------------------------------------------------

async function queryTodas(dbId) {
  const paginas = [];
  let cursor = undefined;
  do {
    const res = await api("POST", `/databases/${dbId.replace(/-/g, "")}/query`, { page_size: 100, start_cursor: cursor });
    if (!res.ok) return { error: res.cuerpo?.message ?? `HTTP ${res.status}`, paginas };
    paginas.push(...res.cuerpo.results);
    cursor = res.cuerpo.has_more ? res.cuerpo.next_cursor : undefined;
  } while (cursor);
  return { paginas };
}

const textoDe = (prop) => {
  if (!prop) return null;
  if (prop.type === "title" || prop.type === "rich_text") return (prop[prop.type] || []).map((t) => t.plain_text).join("") || null;
  if (prop.type === "select") return prop.select?.name ?? null;
  if (prop.type === "number") return prop.number;
  if (prop.type === "url") return prop.url;
  if (prop.type === "date") return prop.date?.start ?? null;
  if (prop.type === "checkbox") return prop.checkbox;
  return null;
};

async function verificar() {
  console.log("\n########## VERIFICACIÓN POST-IMPORT ##########");
  const linea = [];
  for (const [clave, base] of Object.entries(BASES)) {
    const { paginas, error } = await queryTodas(base.id);
    if (error) { console.log(`\n=== ${base.nombre}: ERROR — ${error}`); continue; }
    const registros = cargarJson(base.archivo);
    const elegibles = clave === "multimedia" ? registros.filter((r) => r.estado === "vivo") : registros;
    const esperadas = new Set(elegibles.map((r) => cortar(r.titulo || `Video YouTube (${r.youtubeId})`, 1900)));
    const encontradas = paginas.filter((p) => esperadas.has(textoDe(p.properties.Name))).length;
    console.log(`\n=== ${base.nombre}: ${paginas.length} páginas en Notion (se esperaban ${elegibles.length}; ${encontradas} títulos coinciden con el JSON)`);

    // Muestreo de 2 registros comparando campos clave
    for (const reg of elegibles.slice(0, 2)) {
      const nombre = cortar(reg.titulo || `Video YouTube (${reg.youtubeId})`, 1900);
      const pagina = paginas.find((p) => textoDe(p.properties.Name) === nombre);
      if (!pagina) { console.log(`  ✗ no se encontró página para "${nombre}"`); continue; }
      const cmp = [];
      const add = (etiqueta, esperado, propNombre) => {
        const real = textoDe(pagina.properties[propNombre]);
        const okc = String(esperado ?? "") === String(real ?? "");
        cmp.push(`${okc ? "✓" : "✗"} ${etiqueta}: origen=${JSON.stringify(esperado)?.slice(0, 60)} notion=${JSON.stringify(real)?.slice(0, 60)}`);
      };
      if (clave === "noticias") {
        const esEvento = reg.categoria && CATS_EVENTO.has(norm(reg.categoria));
        const tEsperado = esEvento ? (reg.fecha >= HOY ? "Próximo evento" : "Evento pasado") : "Noticia";
        add("Fecha", reg.fecha, "Fecha"); add("Tipo", tEsperado, "Tipo");
        add("Categoría", reg.categoria, "Categoría");
      } else if (clave === "produccion") {
        add("Tipo", TIPO_PROD[reg.tipo] || reg.tipo, "Tipo"); add("Año", reg.anio, "Año");
        add("Publicado en", reg.publicadoEn, "Publicado en");
      } else if (clave === "multimedia") {
        add("URL", reg.url, "URL del video");
      } else {
        add("Tipo", reg.tipo === "informe-anual" ? "Informe anual" : "Documento base", "Tipo");
        add("Año", reg.anio, "Año");
      }
      console.log(`  · muestra "${nombre.slice(0, 45)}":`);
      for (const c of cmp) console.log(`    ${c}`);
    }
    linea.push(`${base.nombre}: ${paginas.length} páginas`);
  }
  return linea;
}

// ---------------------------------------------------------------------------
// Simulación
// ---------------------------------------------------------------------------

async function simular() {
  console.log("MODO SIMULACIÓN (sin escrituras ni descargas)\n");
  for (const [clave, base] of Object.entries(BASES)) {
    const res = await api("GET", `/databases/${base.id.replace(/-/g, "")}`);
    console.log(`${res.ok ? "✓" : "✗"} ${base.nombre}: acceso ${res.ok ? "OK" : res.cuerpo?.message}`);
  }
  let total = 0;
  for (const [clave, base] of Object.entries(BASES)) {
    const registros = cargarJson(base.archivo);
    const elegibles = clave === "multimedia" ? registros.filter((r) => r.estado === "vivo") : registros;
    const ya = elegibles.filter((r) => state[`${clave}:${claveDe[clave](r)}`]).length;
    total += elegibles.length - ya;
    console.log(`\n${base.nombre}: ${elegibles.length} elegibles (${ya} ya importados → se crearían ${elegibles.length - ya})`);
    const tipos = {};
    for (const r of elegibles) {
      if (clave === "noticias") {
        const esEvento = r.categoria && CATS_EVENTO.has(norm(r.categoria));
        const t = esEvento ? (r.fecha >= HOY ? "Próximo evento" : "Evento pasado") : "Noticia";
        tipos[t] = (tipos[t] || 0) + 1;
      } else if (clave === "produccion") tipos[TIPO_PROD[r.tipo] || r.tipo] = (tipos[TIPO_PROD[r.tipo] || r.tipo] || 0) + 1;
      else if (clave === "repositorio") { const t = r.tipo === "informe-anual" ? "Informe anual" : "Documento base"; tipos[t] = (tipos[t] || 0) + 1; }
      else tipos.YouTube = (tipos.YouTube || 0) + 1;
    }
    console.log("  Tipo derivado: " + Object.entries(tipos).map(([t, n]) => `${t}=${n}`).join(" · "));
    if (clave === "multimedia") {
      console.log(`  Excluidos: ${registros.filter((r) => r.estado !== "vivo").length} (roto=${registros.filter((r) => r.estado === "roto").length}, desconocido=${registros.filter((r) => r.estado === "desconocido").length})`);
    }
    const conImg = elegibles.filter((r) => r.imagen).length;
    const pdfLocal = clave === "produccion" ? elegibles.filter((r) => r.enlace && r.enlace.startsWith("scrap-limpio/")).length
      : clave === "repositorio" ? elegibles.filter((r) => r.archivo).length : 0;
    if (conImg) console.log(`  Imágenes a copiar/descargar: ${conImg}`);
    if (pdfLocal) console.log(`  PDFs locales a copiar: ${pdfLocal}`);
    if (clave === "repositorio") console.log(`  PDFs externos a descargar: ${elegibles.filter((r) => !r.archivo && r.enlace && r.enlace.startsWith("http")).length}`);
  }
  console.log(`\nTotal páginas que se crearían: ${total}`);
  console.log(`Estado actual: ${Object.keys(state).length} registros ya importados.`);
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------

(async () => {
  if (REINICIAR) console.log("ATENCIÓN: --reiniciar ignorará el estado previo (puede crear duplicados en Notion).\n");

  if (SIMULAR) return simular();
  if (SOLO_VERIFICAR) return verificar();

  console.log(`Fecha de corte para 'Próximo evento': ${HOY}`);
  const orden = ["noticias", "produccion", "multimedia", "repositorio"];
  for (const clave of orden) await importarBase(clave);

  fs.writeFileSync(STATE_PATH, JSON.stringify(state, null, 1));
  resumen.medios = { copiados: medios.copiados, descargados: medios.descargados, reutilizados: medios.reutilizados, pesoNuevo: medios.pesoNuevo, fallos: medios.fallados };

  // Reporte
  console.log("\n########## RESUMEN DE IMPORTACIÓN ##########");
  for (const clave of orden) {
    console.log(`${BASES[clave].nombre}: ${resumen.creados[clave]} creados · ${resumen.saltados[clave]} saltados · ${resumen.fallidos[clave].length} fallidos`);
    for (const f of resumen.fallidos[clave].slice(0, 10)) console.log(`   ✗ ${f.k.slice(0, 80)} — ${f.error}`);
  }
  const mb = (medios.pesoNuevo / 1024 / 1024).toFixed(1);
  console.log(`\nMedios: ${medios.copiados} copiados (local), ${medios.descargados} descargados, ${medios.reutilizados} ya existentes, ${medios.fallados.length} fallos. Peso nuevo en public/: ${mb} MB`);
  if (resumen.urlPrefijadas) console.log(`Nota: ${resumen.urlPrefijadas} páginas necesitaron prefijo absoluto (${ORIGEN_SITIO}) en propiedades url.`);

  await verificar();
})().catch((e) => { console.error("ERROR FATAL:", e); process.exit(1); });
