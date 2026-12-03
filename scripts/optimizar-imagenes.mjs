#!/usr/bin/env node
/**
 * optimizar-imagenes.mjs
 *
 * Reduce el peso de las imágenes de `public/images` sin cambiar sus nombres
 * ni sus formatos, para que los enlaces guardados en Notion
 * (`/images/contenido/…`, `/images/aliados/…`) sigan funcionando.
 *
 * - Achica las que son más anchas de lo que el sitio llega a mostrar
 *   (contenido: 1400 px, el detalle de noticia a doble densidad; logos de
 *   aliados: 400 px, se muestran a 56 px de alto).
 * - Recomprime: JPG con mozjpeg (calidad 80); PNG con paleta de colores
 *   (calidad 85), que en carteles y portadas reduce mucho el peso.
 * - Solo reemplaza el archivo si el resultado pesa menos que el original.
 *
 * Las imágenes nuevas se suben a R2, no al repositorio: este script es para
 * las que ya están en `public/`. Se puede volver a correr: lo ya optimizado
 * casi no cambia y se deja como está.
 *
 * Uso:
 *   node scripts/optimizar-imagenes.mjs [--simular]
 *
 * Usa `sharp`, que llega como dependencia de Next.js: no hay que instalarlo.
 */

import fs from 'node:fs'
import path from 'node:path'
import { createRequire } from 'node:module'

const SIMULAR = process.argv.slice(2).includes('--simular')

// sharp no es dependencia directa del proyecto: se resuelve desde Next.
const requireFromNext = createRequire(createRequire(import.meta.url).resolve('next/package.json'))
const sharp = requireFromNext('sharp')

// Carpeta → ancho máximo en px. Lo que no esté aquí usa DEFAULT_MAX.
const MAX_WIDTH = {
  'public/images/contenido': 1400,
  'public/images/aliados': 400,
}
const DEFAULT_MAX = 1600
// Cambios menores a esto no valen la pena (evita reescribir sin ganancia).
const MIN_SAVING = 0.05

function listImages(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) return listImages(full)
    return /\.(png|jpe?g)$/i.test(entry.name) ? [full] : []
  })
}

function maxWidthFor(file) {
  const dir = path.dirname(file).split(path.sep).join('/')
  return MAX_WIDTH[dir] ?? DEFAULT_MAX
}

async function optimize(file) {
  const original = fs.readFileSync(file)
  const image = sharp(original, { failOn: 'none' })
  const { width = 0, format } = await image.metadata()
  const maxWidth = maxWidthFor(file)

  let pipeline = image.rotate() // respeta la orientación EXIF antes de achicar
  if (width > maxWidth) pipeline = pipeline.resize({ width: maxWidth, withoutEnlargement: true })

  const output =
    format === 'png'
      ? await pipeline.png({ palette: true, quality: 85, effort: 10, compressionLevel: 9 }).toBuffer()
      : await pipeline.jpeg({ mozjpeg: true, quality: 80 }).toBuffer()

  const saving = 1 - output.length / original.length
  if (saving < MIN_SAVING) return { before: original.length, after: original.length, changed: false }
  if (!SIMULAR) fs.writeFileSync(file, output)
  return { before: original.length, after: output.length, changed: true, resized: width > maxWidth }
}

const kb = (bytes) => `${Math.round(bytes / 1024)} KB`
const mb = (bytes) => `${(bytes / 1048576).toFixed(1)} MB`

async function main() {
  if (SIMULAR) console.log('Modo simulación: no se modifica ningún archivo.\n')
  const files = listImages('public/images')
  let before = 0
  let after = 0
  let changed = 0

  for (const file of files) {
    try {
      const result = await optimize(file)
      before += result.before
      after += result.after
      if (result.changed) {
        changed++
        console.log(
          `  ${file}: ${kb(result.before)} → ${kb(result.after)}${result.resized ? ' (achicada)' : ''}`,
        )
      }
    } catch (error) {
      console.log(`  ✗ ${file}: ${error.message} (se deja como está)`)
    }
  }

  console.log(
    `\n${files.length} imágenes revisadas; ${changed} ${SIMULAR ? 'se optimizarían' : 'optimizadas'}.` +
      `\nPeso total: ${mb(before)} → ${mb(after)} (−${Math.round((1 - after / before) * 100)} %).`,
  )
}

main()
