#!/usr/bin/env node
/**
 * categorizar-multimedia.mjs
 *
 * Asigna la propiedad "Categoría" a los registros de la base Multimedia de
 * Notion, derivándola de "seccionOrigen" en scrap-estructurado/multimedia.json
 * (de dónde venía cada video en el sitio viejo). El cruce se hace por
 * youtubeId (URL del video en Notion ↔ youtubeId del JSON).
 *
 * Uso:
 *   node scripts/categorizar-multimedia.mjs [--simular]
 *
 *   --simular   Dry-run: solo reporta qué categoría recibiría cada registro.
 *
 * Requiere en .env.local: NOTION_TOKEN, NOTION_DB_MULTIMEDIA.
 */

import fs from "node:fs";
import path from "node:path";

const SIMULAR = process.argv.includes("--simular");
const RAIZ = process.cwd();
const RITMO_MS = 400;
const MAX_INTENTOS = 4;

// ---------------------------------------------------------------------------
// Entorno
// ---------------------------------------------------------------------------

const env = Object.fromEntries(
  fs
    .readFileSync(path.join(RAIZ, ".env.local"), "utf8")
    .split("\n")
    .filter((l) => l.includes("=") && !l.trim().startsWith("#"))
    .map((l) => {
      const i = l.indexOf("=");
      return [l.slice(0, i).trim(), l.slice(i + 1).trim()];
    }),
);

const TOKEN = env.NOTION_TOKEN;
const DB = env.NOTION_DB_MULTIMEDIA;
if (!TOKEN || !DB) {
  console.error("Faltan NOTION_TOKEN o NOTION_DB_MULTIMEDIA en .env.local");
  process.exit(1);
}

const HEADERS = {
  Authorization: `Bearer ${TOKEN}`,
  "Notion-Version": "2022-06-28",
  "Content-Type": "application/json",
};

// ---------------------------------------------------------------------------
// Mapeo seccionOrigen → Categoría
// ---------------------------------------------------------------------------

function categorizar(seccion) {
  if (!seccion) return "Otros";

  const mEvento = seccion.match(/^5\. Eventos\/(\d{4})/);
  if (mEvento) {
    return ["2022", "2023", "2024"].includes(mEvento[1])
      ? `Eventos ${mEvento[1]}`
      : "Eventos";
  }
  if (seccion.includes("CiudadesParaQuien")) return "Ciudades para Quién";
  if (seccion.includes("Kavilando")) return "Radio Kavilando";
  if (seccion.startsWith("1. Inicio")) return "Destacados";
  if (seccion.includes("Cátedra Internacional de Paz"))
    return "Cátedra Internacional de Paz";
  if (/hidroituango/i.test(seccion)) return "Hidroituango";
  return "Otros";
}

// ---------------------------------------------------------------------------
// Utilidades
// ---------------------------------------------------------------------------

const dormir = (ms) => new Promise((r) => setTimeout(r, ms));

function parseYoutubeId(url) {
  if (!url) return "";
  const m =
    url.match(/[?&]v=([\w-]{11})/) ||
    url.match(/youtu\.be\/([\w-]{11})/) ||
    url.match(/youtube\.com\/(?:embed|shorts|live)\/([\w-]{11})/);
  return m ? m[1] : "";
}

async function fetchNotion(url, opciones = {}) {
  for (let intento = 1; intento <= MAX_INTENTOS; intento++) {
    const res = await fetch(url, { ...opciones, headers: HEADERS });
    if (res.status === 429 || res.status >= 500) {
      const espera = Number(res.headers.get("retry-after") || 1) * 1000 * intento;
      await dormir(espera);
      continue;
    }
    const data = await res.json();
    if (data.status && data.status >= 400) {
      throw new Error(`${data.code}: ${data.message}`);
    }
    return data;
  }
  throw new Error("Notion: máximo de reintentos alcanzado");
}

async function listarPaginas() {
  const paginas = [];
  let cursor;
  do {
    const data = await fetchNotion(`https://api.notion.com/v1/databases/${DB}/query`, {
      method: "POST",
      body: JSON.stringify({ page_size: 100, start_cursor: cursor }),
    });
    paginas.push(...data.results);
    cursor = data.has_more ? data.next_cursor : null;
  } while (cursor);
  return paginas;
}

// ---------------------------------------------------------------------------
// Principal
// ---------------------------------------------------------------------------

const items = JSON.parse(
  fs.readFileSync(path.join(RAIZ, "scrap-estructurado", "multimedia.json"), "utf8"),
);

// youtubeId → categoría (si un id aparece en varias secciones, gana la que no
// sea "Otros"; entre varias concretas, la primera).
const categoriaPorId = new Map();
for (const item of items) {
  if (!item.youtubeId || item.estado !== "vivo") continue;
  const cat = categorizar(item.seccionOrigen);
  const prev = categoriaPorId.get(item.youtubeId);
  if (!prev || (prev === "Otros" && cat !== "Otros")) {
    categoriaPorId.set(item.youtubeId, cat);
  }
}

console.log(`JSON: ${categoriaPorId.size} videos vivos con categoría derivada.`);

const paginas = await listarPaginas();
console.log(`Notion: ${paginas.length} registros.\n`);

const resumen = {};
let actualizados = 0;
let sinCambio = 0;
let sinCoincidencia = 0;

for (const [indice, pagina] of paginas.entries()) {
  const props = pagina.properties;
  const url = props["URL del video"]?.url || "";
  const actual = props["Categoría"]?.select?.name || "";
  const youtubeId = parseYoutubeId(url);
  const cat = categoriaPorId.get(youtubeId);

  if (!cat) {
    sinCoincidencia++;
    console.log(`  [sin cruce] ${props.Name?.title?.[0]?.plain_text || pagina.id}`);
    continue;
  }

  resumen[cat] = (resumen[cat] || 0) + 1;

  if (actual === cat) {
    sinCambio++;
    continue;
  }

  if (!SIMULAR) {
    await fetchNotion(`https://api.notion.com/v1/pages/${pagina.id}`, {
      method: "PATCH",
      body: JSON.stringify({ properties: { Categoría: { select: { name: cat } } } }),
    });
    await dormir(RITMO_MS);
  }
  actualizados++;

  if ((indice + 1) % 50 === 0) {
    console.log(`  ... ${indice + 1}/${paginas.length} procesados`);
  }
}

console.log("\nDistribución de categorías:");
for (const [cat, n] of Object.entries(resumen).sort((a, b) => b[1] - a[1])) {
  console.log(`  ${cat}: ${n}`);
}
console.log(
  `\n${SIMULAR ? "[SIMULACIÓN] " : ""}Actualizados: ${actualizados} · ` +
    `ya correctos: ${sinCambio} · sin cruce en JSON: ${sinCoincidencia}`,
);
