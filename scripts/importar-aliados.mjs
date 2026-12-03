#!/usr/bin/env node
/**
 * importar-aliados.mjs
 *
 * Prepara la base «Aliados» de Notion y carga en ella las instituciones de la
 * lista de respaldo (`partners` en lib/site-data.ts). Se corre una sola vez,
 * después de crear la base vacía en Notion (ver docs/guia-agregar-aliado.md).
 *
 * 1. Revisa el esquema: si falta alguna columna (Sigla, País, Sitio web, Logo,
 *    Orden, Publicado) la crea, y si la columna de título se llama distinto
 *    (por ejemplo «Nombre») la renombra a «Name», como en las demás bases.
 * 2. Crea una fila por institución, publicada y con el orden actual del sitio.
 *    Las que ya existen en la base (mismo nombre) se omiten, así que se puede
 *    volver a correr sin duplicar.
 *
 * Uso:
 *   node scripts/importar-aliados.mjs [--simular]
 *
 *   --simular   Solo muestra qué haría: no cambia nada en Notion.
 *
 * Requiere en .env.local: NOTION_TOKEN y NOTION_DB_ALIADOS.
 */

import fs from "node:fs";
import path from "node:path";

const SIMULAR = process.argv.slice(2).includes("--simular");
const ORIGEN_SITIO = "https://redipaz.org";
const RITMO_MS = 400; // ~2.5 req/s, por debajo del límite de Notion

// ---------------------------------------------------------------------------
// Carga de .env.local (sin dependencias)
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
const DB_ID = (process.env.NOTION_DB_ALIADOS ?? "").replace(/-/g, "");

if (!TOKEN || !DB_ID) {
  console.error("Faltan NOTION_TOKEN o NOTION_DB_ALIADOS en .env.local.");
  process.exit(1);
}

// ---------------------------------------------------------------------------
// Lista de respaldo: se lee de lib/site-data.ts para no duplicar los datos.
// ---------------------------------------------------------------------------

function leerAliados() {
  const fuente = fs.readFileSync(path.resolve("lib/site-data.ts"), "utf8");
  const bloque = fuente.match(/export const partners: Partner\[\] = \[([\s\S]*?)\n\]/);
  if (!bloque) throw new Error("No se encontró `partners` en lib/site-data.ts.");

  const campo = (linea, nombre) => linea.match(new RegExp(`${nombre}: '([^']*)'`))?.[1] ?? "";
  const aliados = bloque[1]
    .split("\n")
    .filter((linea) => linea.includes("name:"))
    .map((linea) => ({
      name: campo(linea, "name"),
      shortName: campo(linea, "shortName"),
      country: campo(linea, "country"),
      href: campo(linea, "href"),
      logo: campo(linea, "logo"),
    }));

  if (aliados.length === 0 || aliados.some((a) => !a.name)) {
    throw new Error("No se pudo leer la lista de aliados de lib/site-data.ts.");
  }
  return aliados;
}

// ---------------------------------------------------------------------------
// API de Notion
// ---------------------------------------------------------------------------

const espera = (ms) => new Promise((r) => setTimeout(r, ms));

async function notion(metodo, ruta, cuerpo) {
  await espera(RITMO_MS);
  const res = await fetch(`https://api.notion.com/v1/${ruta}`, {
    method: metodo,
    headers: {
      Authorization: `Bearer ${TOKEN}`,
      "Notion-Version": "2022-06-28",
      "Content-Type": "application/json",
    },
    body: cuerpo ? JSON.stringify(cuerpo) : undefined,
  });
  const datos = await res.json().catch(() => ({}));
  if (!res.ok) {
    const error = new Error(`HTTP ${res.status} — ${datos.message ?? "sin detalle"}`);
    error.status = res.status;
    throw error;
  }
  return datos;
}

const COLUMNAS = {
  Sigla: { rich_text: {} },
  País: { select: { options: [{ name: "Colombia" }] } },
  "Sitio web": { url: {} },
  Logo: { url: {} },
  Orden: { number: { format: "number" } },
  Publicado: { checkbox: {} },
};

async function prepararEsquema() {
  const db = await notion("GET", `databases/${DB_ID}`);
  const titulo = (db.title ?? []).map((t) => t.plain_text).join("");
  console.log(`Base: "${titulo}"`);

  const cambios = {};
  const [nombreTitulo] = Object.entries(db.properties).find(([, p]) => p.type === "title");
  if (nombreTitulo !== "Name") {
    cambios[nombreTitulo] = { name: "Name" };
    console.log(`· Renombrar la columna de título "${nombreTitulo}" → "Name"`);
  }
  for (const [nombre, definicion] of Object.entries(COLUMNAS)) {
    const real = db.properties[nombre];
    if (!real) {
      cambios[nombre] = definicion;
      console.log(`· Crear la columna "${nombre}"`);
    } else if (real.type !== Object.keys(definicion)[0]) {
      throw new Error(
        `La columna "${nombre}" es de tipo ${real.type} y debería ser ${Object.keys(definicion)[0]}. Corrígela en Notion y vuelve a correr el script.`,
      );
    }
  }

  if (Object.keys(cambios).length === 0) {
    console.log("✓ El esquema ya está completo.");
  } else if (!SIMULAR) {
    await notion("PATCH", `databases/${DB_ID}`, { properties: cambios });
    console.log("✓ Esquema actualizado.");
  }
}

async function nombresExistentes() {
  const nombres = new Set();
  let cursor;
  do {
    const res = await notion("POST", `databases/${DB_ID}/query`, {
      page_size: 100,
      start_cursor: cursor,
    });
    for (const pagina of res.results) {
      const titulo = Object.values(pagina.properties).find((p) => p.type === "title");
      const texto = (titulo?.title ?? []).map((t) => t.plain_text).join("").trim();
      if (texto) nombres.add(texto.toLowerCase());
    }
    cursor = res.has_more ? res.next_cursor : undefined;
  } while (cursor);
  return nombres;
}

function propiedades(aliado, orden, logo) {
  const props = {
    Name: { title: [{ text: { content: aliado.name } }] },
    Sigla: { rich_text: aliado.shortName ? [{ text: { content: aliado.shortName } }] : [] },
    Orden: { number: orden },
    Publicado: { checkbox: true },
  };
  if (aliado.country) props["País"] = { select: { name: aliado.country } };
  if (aliado.href) props["Sitio web"] = { url: aliado.href };
  if (logo) props.Logo = { url: logo };
  return props;
}

async function crearAliado(aliado, orden) {
  try {
    await notion("POST", "pages", {
      parent: { database_id: DB_ID },
      properties: propiedades(aliado, orden, aliado.logo),
    });
  } catch (error) {
    // Si Notion rechaza la ruta relativa del logo, se usa la URL completa.
    if (error.status !== 400 || !aliado.logo.startsWith("/")) throw error;
    await notion("POST", "pages", {
      parent: { database_id: DB_ID },
      properties: propiedades(aliado, orden, `${ORIGEN_SITIO}${aliado.logo}`),
    });
  }
}

async function main() {
  if (SIMULAR) console.log("Modo simulación: no se cambia nada en Notion.\n");

  const aliados = leerAliados();
  await prepararEsquema();

  // Si la base ya tenía instituciones, no se duplican.
  const existentes = await nombresExistentes();

  let creados = 0;
  let omitidos = 0;
  for (const [i, aliado] of aliados.entries()) {
    const orden = (i + 1) * 10; // de 10 en 10: deja espacio para intercalar
    if (existentes.has(aliado.name.toLowerCase())) {
      omitidos++;
      console.log(`  = ${aliado.name} (ya existe)`);
      continue;
    }
    if (!SIMULAR) await crearAliado(aliado, orden);
    creados++;
    console.log(`  + ${aliado.name} (orden ${orden})`);
  }

  console.log(
    `\n${SIMULAR ? "Se crearían" : "Creadas"} ${creados} instituciones; ${omitidos} ya existían.`,
  );
}

main().catch((error) => {
  console.error(`✗ ${error.message}`);
  if (error.status === 404) {
    console.error('  Revisa el ID y que la base esté conectada a la integración (⋯ → "Conexiones").');
  }
  process.exit(1);
});
