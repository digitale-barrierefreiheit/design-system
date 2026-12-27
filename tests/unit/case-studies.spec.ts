/**
 * Case studies (D-110), the pages in docs/praxis/: their pictures and what stands beside them agree.
 *
 * - A picture with numbers beside it is followed by a numbered list with an entry for each of them. The numbers go
 *   from top to bottom, as the list does, and screen readers get the list alone.
 * - Every picture exists and is as large as the page says, so that nothing moves while it loads.
 * - The text right before a picture of a wide window ends with a link to its file, because enlarging the page hardly
 *   makes its words larger. The link says how large the file is, with 1 KB = 1,024 bytes (D-053). No caption holds a
 *   link: its small type leaves the focus ring too little room between two lines.
 * - A page that shows a surface of Microsoft names its permission, and the page „Lizenzen“ takes the pictures out of
 *   our own licence.
 *
 * @module
 */
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

const DOCS = new URL('../../docs/', import.meta.url)
const PAGES = readdirSync(new URL('praxis/', DOCS)).filter((name) => name.endsWith('.md'))
const textOf = (path: string): string => readFileSync(new URL(path, DOCS), 'utf8')

/**
 * Reads the size of a picture in the format WebP. Browsers write it with a head of its own (`VP8X`), which holds the
 * width and the height less one.
 *
 * @param path - Path of the file below docs/public/.
 * @returns Its width and height in pixels.
 */
function sizeOf(path: string): { width: number; height: number } {
  const file = readFileSync(new URL(`public${path}`, DOCS))
  expect(file.toString('latin1', 8, 16), path).toBe('WEBPVP8X')
  return { width: file.readUIntLE(24, 3) + 1, height: file.readUIntLE(27, 3) + 1 }
}

describe.each(PAGES)('case study %s', (name) => {
  const page = textOf(`praxis/${name}`)

  it('explains every number beside a picture in the list after it', () => {
    const pictures = [
      ...page.matchAll(
        /<div class="numbered-picture">(?<picture>.*?)<\/figure>\n\n(?<list>(?:\d+\. .+\n)+)/g,
      ),
    ]
    expect(pictures).toHaveLength(page.split('class="numbered-picture"').length - 1)
    for (const { groups } of pictures) {
      const numbers = [
        ...groups!.picture!.matchAll(
          /<span class="picture-number(?: picture-number-end)?" style="--at: ([\d.]+)%" aria-hidden="true">(\d+)<\/span>/g,
        ),
      ]
      const entries = [...groups!.list!.matchAll(/^(\d+)\. /gm)].map(([, number]) => number)
      expect(numbers.map(([, , number]) => number)).toEqual(entries)
      const places = numbers.map(([, place]) => Number(place))
      expect(places).toEqual([...places].sort((a, b) => a - b))
      expect(Math.max(...places)).toBeLessThanOrEqual(100)
    }
  })

  it('names the size of every picture', () => {
    const pictures = [
      ...page.matchAll(/<img [^>]*src="(\/[^"]+\.webp)"[^>]* width="(\d+)" height="(\d+)">/g),
    ]
    expect(pictures).toHaveLength(page.split('<img ').length - 1)
    for (const [, path, width, height] of pictures)
      expect(sizeOf(path!), path).toEqual({ width: Number(width), height: Number(height) })
  })

  it('links every picture of a wide window to its file right before it and says how large that is', () => {
    const wide = [...page.matchAll(/<img [^>]*src="(\/[^"]+\.webp)"[^>]* width="(\d+)"/g)]
      .filter(([, , width]) => Number(width) > 1000)
      .map(([, path]) => path!)
    const links = [
      ...page.matchAll(
        /<span class="file-link-details">\(WebP, (\d+)&#8239;KB\)<\/span>\]\((\/[^)]+\.webp)\)\{\.file-link\}\.<\/span>\n\n<figure [^>]*>.*?<img [^>]*src="([^"]+)"/g,
      ),
    ]
    expect(links.map(([, , path]) => path)).toEqual(wide)
    for (const [, size, path, picture] of links) {
      expect(picture, `picture after the link to ${path}`).toBe(path)
      expect(Number(size), path).toBe(
        Math.round(statSync(new URL(`public${path}`, DOCS)).size / 1024),
      )
    }
  })

  it('keeps links out of captions', () => {
    const captions = page.match(/<figcaption[^>]*>.*?<\/figcaption>/g) ?? []
    expect(captions).toHaveLength(page.split('<figure ').length - 1)
    for (const caption of captions) expect(caption).not.toMatch(/<a\b|\]\(/)
  })

  it('names the permission of Microsoft where it shows SharePoint', () => {
    if (!page.includes('/members-area/')) return
    expect(page).toContain('<span lang="en">Used with permission from Microsoft.</span>')
    expect(textOf('lizenzen.md')).toContain(`(/praxis/${name.replace(/\.md$/, '')})`)
  })
})
