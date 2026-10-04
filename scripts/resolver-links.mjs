#!/usr/bin/env node
/**
 * resolver-links.mjs
 *
 * Resuelve una lista de enlaces cortos (uno por línea en un .txt) a su URL de
 * destino real, capturando título y fecha de publicación si la página los expone.
 *
 * Uso:
 *   node scripts/resolver-links.mjs <archivo.txt> <salida.csv>
 */

import fs from "node:fs";

// Varios destinos (p. ej. www.usbmed.edu.co) tienen el certificado TLS mal
// configurado. Solo leemos páginas públicas, así que se tolera para poder
// capturar título/fecha; la URL de destino se obtiene igualmente del 301.
process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";

const [entrada, salida] = process.argv.slice(2);
if (!entrada || !salida) {
  console.error("Uso: node scripts/resolver-links.mjs <archivo.txt> <salida.csv>");
  process.exit(1);
}

const lineas = fs.readFileSync(entrada, "utf8")
  .split(/\r?\n/)
  .map((l) => l.trim())
  .filter(Boolean);

// Quitar parámetros de rastreo (fbclid, utm_*) y deduplicar
const unicos = [...new Set(lineas.map((l) => l.split("?")[0]))];

const UA = { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120 Safari/537.36" };

const tomar = (html, regexes) => {
  for (const r of regexes) {
    const m = html.match(r);
    if (m) return m[1].trim();
  }
  return "";
};

async function peticion(url, opciones = {}) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 20000);
  try {
    return await fetch(url, { signal: ctrl.signal, headers: UA, ...opciones });
  } finally {
    clearTimeout(timer);
  }
}

async function resolver(url) {
  // Paso 1: capturar el destino del acortador sin seguir la cadena completa.
  // cutt.ly limita peticiones: si responde 200 sin Location, reintentar con pausa.
  let destino = "";
  for (let intento = 0; intento < 4 && !destino; intento++) {
    if (intento > 0) await new Promise((r) => setTimeout(r, 2000 * intento));
    try {
      const res = await peticion(url, { redirect: "manual" });
      const location = res.headers.get("location");
      if (location) destino = new URL(location, url).href;
    } catch (e) {
      if (intento === 3) {
        return { destino: "", titulo: "", fecha: "", error: e.name === "AbortError" ? "timeout" : String(e.cause?.code ?? e.message) };
      }
    }
  }
  if (!destino) return { destino: url, titulo: "", fecha: "", error: "el acortador no devolvió redirección" };

  // Paso 2: intentar leer la página de destino para título y fecha
  try {
    const res = await peticion(destino, { redirect: "follow" });
    const tipo = res.headers.get("content-type") ?? "";
    destino = res.url || destino;
    if (!tipo.includes("text/html")) {
      return { destino, titulo: `(${tipo || "no-HTML"})`, fecha: "", error: "" };
    }
    const html = (await res.text()).slice(0, 512 * 1024);
    const titulo = tomar(html, [
      /<meta[^>]+property=["']og:title["'][^>]+content=["']([^"']+)/i,
      /<title[^>]*>([^<]+)/i,
    ]).replace(/\s+/g, " ");
    const fecha = tomar(html, [
      /<meta[^>]+property=["']article:published_time["'][^>]+content=["']([^"']+)/i,
      /<meta[^>]+name=["']date["'][^>]+content=["']([^"']+)/i,
      /<time[^>]+datetime=["']([^"']+)/i,
    ]);
    return { destino, titulo, fecha, error: "" };
  } catch (e) {
    return { destino, titulo: "", fecha: "", error: `destino ilegible: ${e.name === "AbortError" ? "timeout" : String(e.cause?.code ?? e.message)}` };
  }
}

const csvFila = (celdas) =>
  celdas.map((c) => (/[",\n;]/.test(String(c ?? "")) ? `"${String(c).replace(/"/g, '""')}"` : String(c ?? ""))).join(";");

const resultados = new Map();
const CONCURRENCIA = 2; // bajo a propósito: cutt.ly limita peticiones concurrentes
let i = 0;
async function trabajador() {
  while (i < unicos.length) {
    const url = unicos[i++];
    const r = await resolver(url);
    resultados.set(url, r);
    console.log(`[${resultados.size}/${unicos.length}] ${url} -> ${r.destino || r.error}`);
    await new Promise((res) => setTimeout(res, 400));
  }
}
await Promise.all(Array.from({ length: CONCURRENCIA }, trabajador));

const filas = [csvFila(["enlace_original", "enlace_corto", "url_destino", "titulo", "fecha_publicacion", "error"])];
for (const original of lineas) {
  const corto = original.split("?")[0];
  const r = resultados.get(corto);
  filas.push(csvFila([original, corto, r.destino, r.titulo, r.fecha, r.error]));
}
fs.writeFileSync(salida, "﻿" + filas.join("\n"), "utf8");
console.log(`\nListo: ${salida} (${lineas.length} enlaces, ${unicos.length} únicos)`);
