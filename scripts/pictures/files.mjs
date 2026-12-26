/**
 * The files of a picture: every one says in its own data what it shows, whose it is, under which licence others may use
 * it and that a program with artificial intelligence has made it.
 *
 * draw.mjs and photo.mjs write the pictures of this repository with it. The library of the project for marketing uses it
 * too, so nothing in here names a folder, and whoever calls it says which licence the pictures have.
 *
 * @module
 */
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { crc32 } from 'node:zlib'
import { c, only, withoutEachShadow } from './kit.mjs'

/** How wide a drawing is as a PNG: a slide or the top of a page takes it without enlarging it. */
export const PNG_WIDTH = 1920

/** At most this much of a drawing is yellow (D-037). */
const MOST_YELLOW = 0.1

/**
 * The licence of the pictures of this repository, with the reservation of the page „Lizenzen“: whether somebody has rights
 * in a picture that a model has made is not the same in every case and every country (D-102, item 10). A picture
 * without a licence names none.
 */
export const CC_BY = {
  name: 'CC BY 4.0, soweit der Verein Rechte daran hat',
  url: 'https://creativecommons.org/licenses/by/4.0/',
}
/** What the IPTC calls media that a model has made, a mark that programs and search engines read. */
const MADE_BY_A_MODEL = 'http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia'

const escaped = (text) =>
  text.replace(
    /[&<>"]/g,
    (sign) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[sign],
  )

/** A German text in the words of XMP. Programs that ask for no language read the one that is called `x-default`. */
const said = (property, text) =>
  `<${property}><rdf:Alt>${['x-default', 'de'].map((lang) => `<rdf:li xml:lang="${lang}">${escaped(text)}</rdf:li>`).join('')}</rdf:Alt></${property}>`

/**
 * What a file says about itself, in the words of XMP. The alternative text has a field of its own, from which programs
 * can take it.
 *
 * @param entry - The entry of the picture in its list, with `title` and `alt`.
 * @param licence - Its licence with `name` and `url`, or nothing.
 * @param source - The file from which this one is made.
 */
const about = ({ title, alt }, licence, source) =>
  '<rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#">' +
  '<rdf:Description rdf:about="" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:xmpRights="http://ns.adobe.com/xap/1.0/rights/"' +
  ' xmlns:Iptc4xmpCore="http://iptc.org/std/Iptc4xmpCore/1.0/xmlns/"' +
  ` xmlns:Iptc4xmpExt="http://iptc.org/std/Iptc4xmpExt/2008-02-29/"${licence ? ` xmpRights:WebStatement="${licence.url}"` : ''} Iptc4xmpExt:DigitalSourceType="${MADE_BY_A_MODEL}">` +
  said('dc:title', title) +
  said('dc:description', alt) +
  said('Iptc4xmpCore:AltTextAccessibility', alt) +
  '<dc:creator><rdf:Seq><rdf:li>Digitale Barrierefreiheit e.V.</rdf:li></rdf:Seq></dc:creator>' +
  said('dc:rights', `${licence ? `${licence.name}. ` : ''}Mit KI gemacht.`) +
  (source ? `<dc:source>${escaped(source)}</dc:source>` : '') +
  '</rdf:Description></rdf:RDF>'

const xmp = (entry, licence, source) =>
  `<x:xmpmeta xmlns:x="adobe:ns:meta/">${about(entry, licence, source)}</x:xmpmeta>`

/** A short mark of a drawing: its PNG names it, so that a test sees when only one of both files is new. */
export const markOf = (svg) => createHash('sha256').update(svg).digest('hex').slice(0, 16)

/**
 * The file of a drawing. Names inside it begin with that of the picture, so that several can stand in one page.
 *
 * @param entry - The entry of the picture in its list.
 * @param svg - The picture, as `picture()` returns it.
 * @param licence - Its licence with `name` and `url`, or nothing.
 */
export const svgFile = (entry, svg, licence) =>
  svg
    .replace(/ id="/g, ` id="${entry.name}-`)
    .replace(/url\(#/g, `url(#${entry.name}-`)
    .replace(
      /^(<svg [^>]*)>/,
      (_, start) =>
        `${start} role="img" lang="de"><title>${escaped(entry.title)}</title><desc>${escaped(entry.alt)}</desc><metadata>${about(entry, licence)}</metadata>`,
    )
    .replace(/ +\/>/g, '/>') + '\n'

/** Writes what a PNG says about itself behind its head. */
const pngWithMark = (png, entry, licence, source) => {
  const data = Buffer.concat([
    Buffer.from('iTXtXML:com.adobe.xmp\0\0\0\0\0'),
    Buffer.from(xmp(entry, licence, source)),
  ])
  const size = Buffer.alloc(4)
  const sum = Buffer.alloc(4)
  size.writeUInt32BE(data.length - 4)
  sum.writeUInt32BE(crc32(data) >>> 0)
  return Buffer.concat([png.subarray(0, 33), size, data, sum, png.subarray(33)])
}

/** Writes what a JPEG says about itself behind its first two bytes. */
const jpegWithMark = (jpeg, entry, licence) => {
  const body = Buffer.from(
    `http://ns.adobe.com/xap/1.0/\0<?xpacket begin="\uFEFF" id="W5M0MpCehiHzreSzNTczkc9d"?>${xmp(entry, licence)}<?xpacket end="r"?>`,
  )
  const head = Buffer.alloc(4)
  head.writeUInt16BE(0xffe1)
  head.writeUInt16BE(body.length + 2, 2)
  return Buffer.concat([jpeg.subarray(0, 2), head, body, jpeg.subarray(2)])
}

/** How much of a drawing is yellow, as a part of its pixels. */
const yellowIn = (page, svg) =>
  page.evaluate(
    async ([source, yellow]) => {
      const image = new Image()
      image.src = `data:image/svg+xml,${encodeURIComponent(source)}`
      await image.decode()
      const { width, height } = image
      const canvas = new OffscreenCanvas(width, height).getContext('2d')
      canvas.drawImage(image, 0, 0)
      const { data } = canvas.getImageData(0, 0, width, height)
      const wanted = yellow.match(/[0-9a-f]{2}/gi).map((part) => parseInt(part, 16))
      let count = 0
      for (let i = 0; i < data.length; i += 4)
        if (wanted.every((value, part) => Math.abs(data[i + part] - value) < 5)) count += 1
      return count / (width * height)
    },
    [svg, c.yellow],
  )

/**
 * Finds shadows that are lighter than what they fall on, a thing or the shadow of another one: such a shadow glows. It
 * compares the drawing with the same one without its shadows, and without each of them. A strip of up to four pixels is
 * no find, because browsers smooth the edges of shapes.
 *
 * @param without - The drawing without all of its shadows, and without each of them.
 * @returns Where such shadows lie, as points of the picture, one for each part of 100 × 100 units.
 */
const glowingShadows = (page, svg, without) =>
  page.evaluate(
    async ([source, others]) => {
      const pixels = async (source) => {
        const image = new Image()
        image.src = `data:image/svg+xml,${encodeURIComponent(source)}`
        await image.decode()
        const canvas = new OffscreenCanvas(image.width, image.height).getContext('2d')
        canvas.drawImage(image, 0, 0)
        return canvas.getImageData(0, 0, image.width, image.height)
      }
      const all = await pixels(source)
      const { width, height } = all
      const linear = Array.from({ length: 256 }, (_, v) =>
        v <= 10 ? v / 3294.6 : ((v / 255 + 0.055) / 1.055) ** 2.4,
      )
      const light = ({ data }, i) =>
        0.2126 * linear[data[i]] + 0.7152 * linear[data[i + 1]] + 0.0722 * linear[data[i + 2]]
      const glows = new Uint8Array(width * height)
      for (const other of others) {
        const bare = await pixels(other)
        for (let i = 0; i < glows.length; i += 1) {
          const at = 4 * i
          if ([0, 1, 2].every((part) => all.data[at + part] === bare.data[at + part])) continue
          if (light(all, at) > light(bare, at) + 0.01) glows[i] = 1
        }
      }
      const places = new Map()
      for (let y = 2; y < height - 2; y += 1)
        for (let x = 2; x < width - 2; x += 1) {
          const i = y * width + x
          if (![0, -2, 2, -2 * width, 2 * width].every((step) => glows[i + step])) continue
          const place = [x, y].map((value) => 100 * Math.floor(value / 100) + 50).join(' ')
          places.set(place, (places.get(place) ?? 0) + 1)
        }
      return [...places].filter(([, pixels]) => pixels > 25).map(([place]) => place)
    },
    [svg, without],
  )

/** Does something with a browser of its own. Tests that only read a picture never start one. */
const withBrowser = async (work) => {
  const { chromium } = await import('@playwright/test')
  const browser = await chromium.launch()
  try {
    return await work(browser)
  } finally {
    await browser.close()
  }
}

/**
 * Draws pictures and writes their files, an SVG and a PNG each.
 *
 * @param entries - The entries of the pictures in their list.
 * @param drawings - The function of every picture by its name.
 * @param options - The `folder` of the files with a slash at its end, the `width` of the PNGs, and the `licence` of the
 * pictures with `name` and `url`, or none.
 * @returns What is wrong with the pictures, a sentence each.
 */
export const writeDrawings = (entries, drawings, { folder, width = PNG_WIDTH, licence }) =>
  withBrowser(async (browser) => {
    mkdirSync(folder, { recursive: true })
    const wrong = new Set()
    await Promise.all(
      entries.map(async (entry) => {
        const draw = drawings[entry.name]
        const svg = svgFile(entry, draw(), licence)
        const [, w, h] = svg.match(/viewBox="0 0 (\d+) (\d+)"/).map(Number)
        const page = await browser.newPage({
          viewport: { width, height: Math.round((h * width) / w) },
        })
        await page.setContent(
          `<!doctype html><style>body{margin:0}svg{display:block;width:100%;height:auto}</style>${svg}`,
        )
        const file = `${folder}${entry.name}.png`
        await page.screenshot({ path: file })
        const share = await yellowIn(page, svg)
        const glowing = await glowingShadows(page, draw(), [
          only('things', draw),
          ...withoutEachShadow(draw),
        ])
        await page.close()
        try {
          execFileSync('optipng', ['-quiet', '-o2', file])
        } catch (error) {
          if (error.code !== 'ENOENT') throw error
          wrong.add('optipng is not installed, so the PNGs are larger than they could be')
        }
        writeFileSync(
          file,
          pngWithMark(readFileSync(file), entry, licence, `${entry.name}.svg ${markOf(svg)}`),
        )
        writeFileSync(`${folder}${entry.name}.svg`, svg)
        if (!share) wrong.add(`${entry.name}: nothing is yellow`)
        if (share > MOST_YELLOW)
          wrong.add(`${entry.name}: ${Math.round(share * 100)} % is yellow, not one thing`)
        if (glowing.length)
          wrong.add(`${entry.name}: a shadow is lighter than its ground at ${glowing.join(', ')}`)
      }),
    )
    return [...wrong].sort()
  })

/**
 * Writes the file of a picture that looks like a photo, a JPEG in the size of its original.
 *
 * @param entry - The entry of the picture in its list.
 * @param original - The file of the generator, a PNG.
 * @param options - The `folder` of the file with a slash at its end, and the `licence` of the picture with `name` and
 * `url`, or none.
 * @returns How many KB it has.
 */
export const writePhoto = (entry, original, { folder, licence }) =>
  withBrowser(async (browser) => {
    mkdirSync(folder, { recursive: true })
    const png = readFileSync(original)
    const page = await browser.newPage({
      viewport: { width: png.readUInt32BE(16), height: png.readUInt32BE(20) },
    })
    await page.setContent(
      `<!doctype html><style>body{margin:0}img{display:block}</style><img src="data:image/png;base64,${png.toString('base64')}">`,
    )
    await page.locator('img').evaluate((image) => image.decode())
    const jpeg = jpegWithMark(await page.screenshot({ type: 'jpeg', quality: 86 }), entry, licence)
    writeFileSync(`${folder}${entry.name}.jpg`, jpeg)
    return Math.round(jpeg.length / 1024)
  })
