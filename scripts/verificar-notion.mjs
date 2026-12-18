#!/usr/bin/env node
/**
 * verificar-notion.mjs
 *
 * Verifica que las bases de datos de Notion existan, sean accesibles por la
 * integración y tengan el esquema (propiedades y tipos) que espera el sitio.
 * No modifica nada: solo lectura.
 *
 * Uso:
 *   node scripts/verificar-notion.mjs
 *
 * Requiere en .env.local: NOTION_TOKEN, NOTION_DB_NOTICIAS,
 * NOTION_DB_PRODUCCION, NOTION_DB_MULTIMEDIA, NOTION_DB_REPOSITORIO.
 * Opcional: NOTION_DB_ALIADOS (si está vacía, el sitio usa la lista de
 * respaldo de lib/site-data.ts y aquí solo se avisa).
 */

import fs from "node:fs";
import path from "node:path";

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

const BASES = [
  { variable: "NOTION_DB_NOTICIAS", nombre: "Noticias y Eventos", id: process.env.NOTION_DB_NOTICIAS ?? "" },
  { variable: "NOTION_DB_PRODUCCION", nombre: "Producción Académica", id: process.env.NOTION_DB_PRODUCCION ?? "" },
  { variable: "NOTION_DB_MULTIMEDIA", nombre: "Multimedia", id: process.env.NOTION_DB_MULTIMEDIA ?? "" },
  { variable: "NOTION_DB_REPOSITORIO", nombre: "Repositorio", id: process.env.NOTION_DB_REPOSITORIO ?? "" },
  { variable: "NOTION_DB_ALIADOS", nombre: "Aliados", id: process.env.NOTION_DB_ALIADOS ?? "", opcional: true },
];

// Esquema esperado por el importador: propiedad -> tipo en Notion.
// Para selects se listan además las opciones esperadas (las que falten se
// crean solas al importar, pero conviene saberlo).
const ESPERADO = {
  "Noticias y Eventos": {
    props: {
      Name: "title",
      Fecha: "date",
      Tipo: "select",
      Categoría: "select",
      Resumen: "rich_text",
      Imagen: "url",
      Enlace: "url",
      Publicado: "checkbox",
    },
    opciones: { Tipo: ["Próximo evento", "Evento pasado", "Noticia"] },
  },
  "Producción Académica": {
    props: {
      Name: "title",
      Tipo: "select",
      "Autor(es)": "rich_text",
      Año: "number",
      "Publicado en": "rich_text",
      Portada: "url",
      Enlace: "url",
      Publicado: "checkbox",
    },
    opciones: { Tipo: ["Libro", "Artículo", "Memoria", "Revista"] },
  },
  Multimedia: {
    props: {
      Name: "title",
      Tipo: "select",
      "URL del video": "url",
      "URL de Spotify": "url",
      Categoría: "select",
      Descripción: "rich_text",
      Publicado: "checkbox",
    },
    opciones: { Tipo: ["YouTube", "Spotify"] },
  },
  Repositorio: {
    props: {
      Name: "title",
      Tipo: "select",
      Año: "number",
      "Enlace de descarga": "url",
      Tamaño: "rich_text",
      Publicado: "checkbox",
    },
    opciones: { Tipo: ["Informe anual", "Convenio marco", "Convenio específico", "Otros documentos de interés"] },
  },
  Aliados: {
    props: {
      Name: "title",
      Sigla: "rich_text",
      País: "select",
      "Sitio web": "url",
      Logo: "url",
      Orden: "number",
      Publicado: "checkbox",
    },
    opciones: {},
  },
};

// ---------------------------------------------------------------------------
// Verificación
// ---------------------------------------------------------------------------

function revisarPrecondiciones() {
  let ok = true;
  if (!TOKEN) {
    console.error("✗ NOTION_TOKEN está vacío en .env.local");
    ok = false;
  } else if (!/^(secret_|ntn_)/.test(TOKEN)) {
    console.error("✗ NOTION_TOKEN no tiene formato de token de Notion (secret_... o ntn_...)");
    ok = false;
  }
  for (const b of BASES) {
    if (!b.id && b.opcional) {
      console.log(`· ${b.variable} está vacío: se omite la base «${b.nombre}» (el sitio usa su lista de respaldo).`);
    } else if (!b.id) {
      console.error(`✗ ${b.variable} está vacío en .env.local`);
      ok = false;
    } else if (!/^[0-9a-f]{32}$/i.test(b.id.replace(/-/g, ""))) {
      console.error(`✗ ${b.variable} no parece un ID de base de datos (32 hex): "${b.id.slice(0, 12)}..."`);
      ok = false;
    }
  }
  return ok;
}

async function obtenerEsquema(base) {
  const id = base.id.replace(/-/g, "");
  const res = await fetch(`https://api.notion.com/v1/databases/${id}`, {
    headers: {
      Authorization: `Bearer ${TOKEN}`,
      "Notion-Version": "2022-06-28",
    },
  });
  if (!res.ok) {
    let detalle = "";
    try {
      const cuerpo = await res.json();
      detalle = cuerpo.message ?? "";
    } catch { /* respuesta no-JSON */ }
    return { error: `HTTP ${res.status} — ${detalle}` };
  }
  return { esquema: await res.json() };
}

function comparar(nombreBase, propiedadesReales) {
  const esperado = ESPERADO[nombreBase];
  const problemas = [];
  const notas = [];

  for (const [prop, tipoEsperado] of Object.entries(esperado.props)) {
    const real = propiedadesReales[prop];
    if (!real) {
      problemas.push(`falta la propiedad "${prop}" (${tipoEsperado})`);
    } else if (real.type !== tipoEsperado) {
      problemas.push(`"${prop}" es tipo ${real.type} pero debería ser ${tipoEsperado}`);
    }
  }
  for (const prop of Object.keys(propiedadesReales)) {
    if (!(prop in esperado.props)) notas.push(`propiedad extra (no la usa el importador): "${prop}"`);
  }
  for (const [select, opcionesEsperadas] of Object.entries(esperado.opciones)) {
    const real = propiedadesReales[select];
    if (real?.type === "select") {
      const existentes = new Set(real.select.options.map((o) => o.name));
      const faltantes = opcionesEsperadas.filter((o) => !existentes.has(o));
      if (faltantes.length) notas.push(`opciones que faltan en "${select}" (se crean solas al importar): ${faltantes.join(", ")}`);
    }
  }
  return { problemas, notas };
}

async function main() {
  if (!revisarPrecondiciones()) process.exit(1);

  let todoBien = true;
  for (const base of BASES) {
    if (!base.id && base.opcional) continue;
    console.log(`\n=== ${base.nombre} ===`);
    const { error, esquema } = await obtenerEsquema(base);
    if (error) {
      todoBien = false;
      console.log(`✗ No se pudo leer: ${error}`);
      if (error.includes("404")) {
        console.log("  Causas típicas: ID incorrecto, o la página no está conectada a la");
        console.log('  integración (⋯ → "Conexiones" → agregar "REDIPAZ Sitio Web").');
      }
      if (error.includes("401")) console.log("  El token es inválido o fue revocado.");
      continue;
    }
    const titulo = (esquema.title ?? []).map((t) => t.plain_text).join("");
    console.log(`✓ Accesible. Título en Notion: "${titulo}"`);
    const { problemas, notas } = comparar(base.nombre, esquema.properties ?? {});
    for (const p of problemas) { todoBien = false; console.log(`✗ ${p}`); }
    for (const n of notas) console.log(`  · ${n}`);
    if (!problemas.length) console.log("✓ Esquema correcto.");
  }

  console.log("\n" + (todoBien
    ? "TODO LISTO: las bases configuradas están accesibles y con el esquema esperado."
    : "HAY AJUSTES PENDIENTES: revisá los ✗ de arriba."));
  process.exit(todoBien ? 0 : 1);
}

main();
