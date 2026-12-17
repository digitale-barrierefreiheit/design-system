/**
 * Extracts the brand motifs from the original logo paths into single-color SVG files
 * (currentColor) in brand/motifs/. The shapes are copied, never redrawn (D-007).
 *
 * @module
 */
import { readFileSync, writeFileSync } from 'node:fs'

/** Source logo whose paths are copied. */
const logo = readFileSync(new URL('../brand/logo/logo_light.svg', import.meta.url), 'utf8')

/**
 * Returns the inner markup of the SVG group with the given id.
 *
 * @param id - Value of the group's id attribute.
 * @returns The elements inside the group.
 */
function group(id) {
  const match = logo.match(new RegExp(`<g id="${id}"[^>]*>([\\s\\S]*?)</g>`))
  if (!match) throw new Error(`Group ${id} not found in logo`)
  return match[1].replace(/ class="cls-\d"/g, '').replace(/ (id|data-name)="[^"]*"/g, '')
}

/**
 * Writes a motif file.
 *
 * @param name - File name without extension.
 * @param viewBox - View box that crops the motif.
 * @param body - SVG elements of the motif.
 */
function write(name, viewBox, body) {
  writeFileSync(
    new URL(`../brand/motifs/${name}.svg`, import.meta.url),
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" fill="currentColor" aria-hidden="true">\n${body.trim()}\n</svg>\n`,
  )
}

const outer = group('_äußerer_Kreis')
const inner = group('innerer_Kreis')
const foot = group('Kreisfuß')
const armbandDots = group('Binde').replace(/<path[\s\S]*?\/>/, '')
const stripes = group('Stripes')
const dots = group('Dots')

write('ring', '0 0 439.37 439.37', outer + inner)
write('ring-outer', '0 0 439.37 439.37', outer)
write('speech-bubble', '0 0 439.37 439.37', outer + foot)
write('three-dots', '187 255 64 64', armbandDots)
write('dots-and-stripes', '268 133 166 94', dots + stripes)
console.log('motifs written')
