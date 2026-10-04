#!/usr/bin/env node
/**
 * limpiar-scrap.mjs
 *
 * Limpia el scrapeo del sitio antiguo de REDIPAZ en Weebly.
 *
 * Pipeline:
 *   1. Extrae del RAR principal únicamente la carpeta "Scrap Weebly".
 *   2. Extrae los RARs anidados (ENLACES/MEDIA de cada sección) en su propia carpeta.
 *   3. Clasifica cada archivo: contenido, enlace externo o basura de Weebly.
 *   4. Copia lo útil a la carpeta de salida conservando la estructura de secciones.
 *   5. Genera reportes CSV en <salida>/_reportes/.
 *
 * Uso:
 *   node scripts/limpiar-scrap.mjs --rar "C:\ruta\REDIPAZ.rar" --salida "scrap-limpio"
 *
 * Opciones:
 *   --rar <ruta>        RAR principal (obligatorio).
 *   --salida <dir>      Carpeta limpia de salida (por defecto ./scrap-limpio).
 *   --trabajo <dir>     Carpeta temporal de extracción (por defecto %TEMP%/redipaz-scrap).
 *   --unrar <ruta>      Ruta a UnRAR.exe (por defecto "C:\Program Files\WinRAR\UnRAR.exe").
 *   --mantener-temporales   No borrar la carpeta de trabajo al terminar.
 */

import { spawnSync } from "node:child_process";
import crypto from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

// ---------------------------------------------------------------------------
// Configuración de clasificación
// ---------------------------------------------------------------------------

// Archivos de interfaz de Weebly que se repiten en todas las secciones.
const NOMBRES_BASURA = new Set(
  [
    "ajax-loader.gif",
    "arrow_down.gif",
    "arrow_right.gif",
    "continue.jpg",
    "corner-x2.png",
    "error_exclamation.png",
    "exclamation.png",
    "favpreview.gif",
    "footer-toast-in-editor.png",
    "green-check.png",
    "help.png",
    "paypal.gif",
    "pdf.png",
    "publishing-site.jpg",
    "register-pro.jpg",
    "theme_import_files.jpg",
    "twitter-nothanks.jpg",
    "twitter-publish.jpg",
    // Páginas del editor/soporte de Weebly
    "main.php",
    "en.html",
    "accept-payments.html",
    "add-a-cookie-banner-to-your-website.html",
    "how-to-use-a-1and1-com-domain-name-with-your-site.html",
    "upload-hd-videos.html",
    "use-a-godaddy-domain-with-your-site.html",
    "use-a-google-domain-with-your-site.html",
    "use-a-namesilo-domain-with-your-site.html",
    "use-a-wordpress-domain-with-your-site.html",
    "use-a-yahoo-domain-with-your-site.html",
  ].map((n) => n.toLowerCase()),
);

// Firmas de contenido que delatan páginas de la plataforma Weebly (editor,
// login, soporte) o centros de ayuda ajenos al contenido del sitio.
const FIRMAS_BASURA_HTML = [
  /gdpr\/gdprscript\.js/i,
  /Official Weebly Support site/i,
  /ASSETS_BASE\s*=/,
  /UPLOADS_BASE\s*=/,
  /class="hcfe" data-page-type="ANSWER"/i, // Ayuda de Google (AdSense, etc.)
  /weebly\.com\/(support|app|features)/i,
  /<title[^>]*>\s*Error \| cort\.as/i, // enlaces cortos muertos
  /Asegur[aá]ndonos de que no eres un robot|unusual traffic/i, // captchas de Google
];

// Extensiones que se conservan siempre (salvo nombre basura conocido).
const EXTENSIONES_MEDIA = new Set([
  ".png", ".jpg", ".jpeg", ".gif", ".webp", ".svg", ".bmp", ".tif", ".tiff",
  ".mp4", ".webm", ".mov", ".avi", ".mp3", ".wav", ".ogg", ".m4a",
]);
const EXTENSIONES_DOCUMENTO = new Set([
  ".pdf", ".doc", ".docx", ".xls", ".xlsx", ".ppt", ".pptx", ".odt", ".ods", ".txt", ".csv", ".rtf", ".epub", ".zip",
]);
const EXTENSIONES_HTML = new Set([".html", ".htm", ".php", ".kavilando"]);

// Tipos reales detectables por magic bytes (para archivos con extensión falsa).
const MAGIA = [
  { bytes: [0x25, 0x50, 0x44, 0x46], ext: ".pdf", tipo: "PDF" }, // %PDF
  { bytes: [0x89, 0x50, 0x4e, 0x47], ext: ".png", tipo: "PNG" },
  { bytes: [0xff, 0xd8, 0xff], ext: ".jpg", tipo: "JPEG" },
  { bytes: [0x47, 0x49, 0x46, 0x38], ext: ".gif", tipo: "GIF" },
  { bytes: [0x50, 0x4b, 0x03, 0x04], ext: ".zip", tipo: "ZIP" },
];

// ---------------------------------------------------------------------------
// Utilidades
// ---------------------------------------------------------------------------

function parseArgs(argv) {
  // Carpeta de trabajo corta a propósito: hay nombres de archivo de ~170 chars
  // y UnRAR no soporta rutas >260 chars (MAX_PATH) ni el prefijo \\?\.
  const args = { salida: "scrap-limpio", trabajo: "C:\\redipaz-scrap", unrar: null, mantenerTemporales: false };
  for (let i = 0; i < argv.length; i++) {
    switch (argv[i]) {
      case "--rar": args.rar = argv[++i]; break;
      case "--salida": args.salida = argv[++i]; break;
      case "--trabajo": args.trabajo = argv[++i]; break;
      case "--unrar": args.unrar = argv[++i]; break;
      case "--mantener-temporales": args.mantenerTemporales = true; break;
      default:
        console.error(`Opción desconocida: ${argv[i]}`);
        process.exit(1);
    }
  }
  if (!args.rar) {
    console.error('Falta --rar "ruta\\al\\REDIPAZ.rar"');
    process.exit(1);
  }
  return args;
}

function localizarUnrar(rutaDada) {
  const candidatos = [
    rutaDada,
    process.env.UNRAR_PATH,
    "C:\\Program Files\\WinRAR\\UnRAR.exe",
    "C:\\Program Files (x86)\\WinRAR\\UnRAR.exe",
  ].filter(Boolean);
  for (const c of candidatos) {
    if (fs.existsSync(c)) return c;
  }
  console.error("No se encontró UnRAR.exe. Indica la ruta con --unrar.");
  process.exit(1);
}

function unrar(unrarPath, args) {
  const res = spawnSync(unrarPath, args, { encoding: "buffer", maxBuffer: 64 * 1024 * 1024 });
  if (res.status !== 0) {
    throw new Error(`UnRAR falló (código ${res.status}): ${res.stderr?.toString() ?? ""}`);
  }
}

function* caminar(dir) {
  for (const entrada of fs.readdirSync(dir, { withFileTypes: true })) {
    const ruta = path.join(dir, entrada.name);
    if (entrada.isDirectory()) yield* caminar(ruta);
    else if (entrada.isFile()) yield ruta;
  }
}

function sha1(ruta) {
  return crypto.createHash("sha1").update(fs.readFileSync(ruta)).digest("hex");
}

function detectarTipoReal(ruta) {
  const fd = fs.openSync(ruta, "r");
  const buf = Buffer.alloc(16);
  fs.readSync(fd, buf, 0, 16, 0);
  fs.closeSync(fd);
  for (const m of MAGIA) {
    if (m.bytes.every((b, i) => buf[i] === b)) return m;
  }
  return null;
}

function leerCabeceraTexto(ruta, maxBytes = 256 * 1024) {
  const fd = fs.openSync(ruta, "r");
  const tam = Math.min(fs.fstatSync(fd).size, maxBytes);
  const buf = Buffer.alloc(tam);
  fs.readSync(fd, buf, 0, tam, 0);
  fs.closeSync(fd);
  return buf.toString("utf8");
}

function extraerMeta(html) {
  const tomar = (regexes) => {
    for (const r of regexes) {
      const m = html.match(r);
      if (m) return m[1];
    }
    return null;
  };
  // Páginas que solo redirigen (acortadores: cort.as, shre.ink, bit.ly, etc.)
  const redireccion = tomar([
    /<meta[^>]+http-equiv=["']refresh["'][^>]+content=["'][^"']*URL=([^"'\s>]+)/i,
    /location\.replace\(["']([^"']+)["']\)/,
  ]);
  const url = tomar([
    /<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)/i,
    /<link[^>]+href=["']([^"']+)["'][^>]+rel=["']canonical["']/i,
    /<meta[^>]+property=["']og:url["'][^>]+content=["']([^"']+)/i,
    /<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:url["']/i,
  ]);
  const titulo = tomar([/<title[^>]*>([^<]+)/i, /<meta[^>]+property=["']og:title["'][^>]+content=["']([^"']+)/i]);
  return { url, titulo, redireccion };
}

function tipoEnlaceExterno(url, html) {
  if (url) {
    try {
      const host = new URL(url).hostname.replace(/^www\./, "");
      if (host === "youtube.com" || host === "youtu.be" || host === "m.youtube.com") return "youtube";
      if (host.endsWith("facebook.com")) return "facebook";
      if (host.endsWith("weebly.com") || host.endsWith("editmysite.com")) return null; // plataforma, no enlace
      return "externo";
    } catch {
      return null;
    }
  }
  // Facebook sin URL canónica legible
  if (/<html[^>]+id=["']facebook["']/i.test(html) || /fbcdn\.net/i.test(html)) return "facebook";
  return null;
}

function csvFila(celdas) {
  return celdas
    .map((c) => {
      const s = String(c ?? "");
      return /[",\n;]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
    })
    .join(";");
}

// ---------------------------------------------------------------------------
// Pipeline
// ---------------------------------------------------------------------------

function main() {
  const args = parseArgs(process.argv.slice(2));
  const unrarPath = localizarUnrar(args.unrar);
  const salida = path.resolve(args.salida);
  const trabajo = path.resolve(args.trabajo);

  console.log(`RAR principal : ${args.rar}`);
  console.log(`Salida        : ${salida}`);
  console.log(`Trabajo       : ${trabajo}`);

  // 1. Extraer solo "Scrap Weebly" del RAR principal
  console.log("\n[1/4] Extrayendo 'Scrap Weebly' del RAR principal...");
  fs.mkdirSync(trabajo, { recursive: true });
  unrar(unrarPath, ["x", "-o+", args.rar, "REDIPAZ\\Scrap Weebly\\*", trabajo + path.sep]);
  const scrapRoot = path.join(trabajo, "REDIPAZ", "Scrap Weebly");
  if (!fs.existsSync(scrapRoot)) {
    throw new Error("No se encontró 'REDIPAZ\\Scrap Weebly' dentro del RAR.");
  }

  // 2. Extraer RARs anidados. Se extraen a una carpeta de ensamblaje corta y se
  // mueven con Node (que sí soporta rutas largas) porque UnRAR falla con >260 chars.
  console.log("[2/4] Extrayendo RARs anidados...");
  const extraidos = new Set();
  const stagingBase = path.join(trabajo, "_e");
  let contadorStaging = 0;
  let pendientes = true;
  while (pendientes) {
    pendientes = false;
    const rars = [...caminar(scrapRoot)].filter(
      (r) => path.extname(r).toLowerCase() === ".rar" && !extraidos.has(r),
    );
    for (const rar of rars) {
      const staging = path.join(stagingBase, String(++contadorStaging));
      fs.mkdirSync(staging, { recursive: true });
      unrar(unrarPath, ["x", "-o+", rar, staging + path.sep]);
      for (const extraido of caminar(staging)) {
        const destino = path.join(path.dirname(rar), path.relative(staging, extraido));
        fs.mkdirSync(path.dirname(destino), { recursive: true });
        try {
          fs.renameSync(extraido, destino);
        } catch {
          fs.copyFileSync(extraido, destino);
          fs.rmSync(extraido, { force: true });
        }
      }
      fs.rmSync(staging, { recursive: true, force: true });
      extraidos.add(rar);
      pendientes = true; // por si el RAR contenía más RARs
    }
  }
  console.log(`      ${extraidos.size} RARs anidados extraídos.`);

  // 3. Clasificar todos los archivos
  console.log("[3/4] Clasificando archivos...");
  const reporte = []; // {seccion, rutaRel, tam, hash, categoria, detalle, destino}
  const enlaces = []; // {seccion, archivo, tipo, titulo, url}
  const hashesBasura = new Map(); // hash+tam -> nombre original basura

  const archivos = [...caminar(scrapRoot)];
  for (const ruta of archivos) {
    const rel = path.relative(scrapRoot, ruta);
    const ext = path.extname(ruta).toLowerCase();
    const nombre = path.basename(ruta).toLowerCase();
    const tam = fs.statSync(ruta).size;
    const reg = { seccion: rel.split(path.sep)[0] ?? "", rutaRel: rel, tam, hash: "", categoria: "", detalle: "", destino: "" };

    if (ext === ".rar") {
      reg.categoria = "rar-anidado";
      reg.detalle = "RAR ya extraído en su carpeta";
      reporte.push(reg);
      continue;
    }

    // Hash para detectar basura duplicada con otro nombre
    const hash = sha1(ruta);
    reg.hash = hash;
    const claveHash = `${hash}:${tam}`;

    const esHtml = EXTENSIONES_HTML.has(ext) || (!EXTENSIONES_MEDIA.has(ext) && !EXTENSIONES_DOCUMENTO.has(ext) && /^\s*<!doctype html|^\s*<html/i.test(leerCabeceraTexto(ruta, 4096)));

    // a) Nombre basura conocido
    if (NOMBRES_BASURA.has(nombre)) {
      reg.categoria = "basura-weebly";
      reg.detalle = "Nombre conocido de interfaz/soporte de Weebly";
      hashesBasura.set(claveHash, nombre);
      reporte.push(reg);
      continue;
    }

    // b) Duplicado exacto de una basura ya vista
    if (hashesBasura.has(claveHash)) {
      reg.categoria = "basura-weebly";
      reg.detalle = `Duplicado exacto de "${hashesBasura.get(claveHash)}"`;
      reporte.push(reg);
      continue;
    }

    // c) HTML: plataforma Weebly, enlace externo o contenido real
    if (esHtml) {
      const html = leerCabeceraTexto(ruta);
      if (FIRMAS_BASURA_HTML.some((re) => re.test(html))) {
        reg.categoria = "basura-weebly";
        reg.detalle = "Firma de plataforma/soporte de Weebly en el HTML";
        hashesBasura.set(claveHash, nombre);
        reporte.push(reg);
        continue;
      }
      const meta = extraerMeta(html);
      // Redirecciones de acortadores: la URL de destino es el valor real
      if (meta.redireccion) {
        reg.categoria = "enlace-externo";
        reg.detalle = meta.redireccion;
        enlaces.push({ seccion: path.dirname(rel), archivo: path.basename(rel), tipo: "redireccion", titulo: meta.titulo ?? "", url: meta.redireccion });
        reporte.push(reg);
        continue;
      }
      let tipo = tipoEnlaceExterno(meta.url, html);
      // Facebook sin URL canónica: el nombre numérico del archivo es el ID del post
      if (tipo === "facebook" && !meta.url) {
        const id = path.basename(rel).replace(/\.[^.]+$/, "");
        if (/^\d{8,}$/.test(id)) meta.url = `https://www.facebook.com/${id}`;
      }
      // YouTube sin URL canónica: el nombre del archivo es el ID del video (11 chars)
      if (!tipo && /^YouTube/.test(meta.titulo ?? "") && /ytimg\.com|youtube\.com/i.test(html)) {
        const id = path.basename(rel).replace(/\.[^.]+$/, "");
        if (/^[A-Za-z0-9_-]{11}$/.test(id)) {
          tipo = "youtube";
          meta.url = `https://www.youtube.com/watch?v=${id}`;
        }
      }
      if (tipo) {
        reg.categoria = "enlace-externo";
        reg.detalle = meta.url ?? "(URL no determinada)";
        reg.titulo = meta.titulo ?? "";
        enlaces.push({ seccion: path.dirname(rel), archivo: path.basename(rel), tipo, titulo: meta.titulo ?? "", url: meta.url ?? "" });
        reporte.push(reg);
        continue;
      }
      reg.categoria = "contenido";
      reg.detalle = meta.titulo ? `HTML de contenido: ${meta.titulo.slice(0, 120)}` : "HTML de contenido";
    } else if (EXTENSIONES_MEDIA.has(ext)) {
      reg.categoria = "contenido";
      reg.detalle = "Media";
    } else if (EXTENSIONES_DOCUMENTO.has(ext)) {
      reg.categoria = "contenido";
      reg.detalle = "Documento";
    } else {
      // Extensión desconocida o falsa: mirar los magic bytes
      const real = detectarTipoReal(ruta);
      if (real) {
        reg.categoria = "contenido";
        reg.detalle = `Extensión "${ext}" no corresponde; tipo real ${real.tipo}`;
        reg.extensionCorregida = real.ext;
      } else {
        reg.categoria = "revision-manual";
        reg.detalle = `Tipo desconocido (extensión "${ext}")`;
      }
    }

    // 4. Copiar lo conservado a la salida
    if (reg.categoria === "contenido" || reg.categoria === "revision-manual") {
      let relDestino = rel;
      if (reg.extensionCorregida && ext !== reg.extensionCorregida) {
        relDestino = rel + reg.extensionCorregida;
      }
      const destino = path.join(salida, relDestino);
      fs.mkdirSync(path.dirname(destino), { recursive: true });
      fs.copyFileSync(ruta, destino);
      reg.destino = path.relative(salida, destino);
    }
    reporte.push(reg);
  }

  // 5. Reportes
  console.log("[4/4] Escribiendo reportes...");
  const dirReportes = path.join(salida, "_reportes");
  fs.mkdirSync(dirReportes, { recursive: true });

  const csvReporte = [
    csvFila(["seccion", "ruta_relativa", "tamano_bytes", "sha1", "categoria", "detalle", "destino"]),
    ...reporte.map((r) => csvFila([r.seccion, r.rutaRel, r.tam, r.hash, r.categoria, r.detalle, r.destino])),
  ].join("\n");
  fs.writeFileSync(path.join(dirReportes, "reporte-completo.csv"), "﻿" + csvReporte, "utf8");

  const csvEnlaces = [
    csvFila(["seccion", "archivo_origen", "tipo", "titulo", "url"]),
    ...enlaces.map((e) => csvFila([e.seccion, e.archivo, e.tipo, e.titulo, e.url])),
  ].join("\n");
  fs.writeFileSync(path.join(dirReportes, "enlaces-externos.csv"), "﻿" + csvEnlaces, "utf8");

  const porCategoria = {};
  for (const r of reporte) porCategoria[r.categoria] = (porCategoria[r.categoria] ?? 0) + 1;
  const resumen = [
    `Archivos analizados: ${reporte.length}`,
    ...Object.entries(porCategoria).sort().map(([k, v]) => `  ${k}: ${v}`),
    "",
    `Salida limpia en: ${salida}`,
  ].join("\n");
  fs.writeFileSync(path.join(dirReportes, "resumen.txt"), resumen, "utf8");

  console.log("\n" + resumen);

  if (!args.mantenerTemporales) {
    fs.rmSync(trabajo, { recursive: true, force: true });
    console.log("Carpeta temporal eliminada.");
  }
}

main();
