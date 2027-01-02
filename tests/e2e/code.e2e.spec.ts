/**
 * Code samples: highlighted as people know it from their editor (D-079), with the color roles of the
 * design system, so that every character reaches 7 : 1 on the code surface in light and dark mode
 * and on paper, and contrast themes set all code in their own text color. A word of one kind has one
 * color in every language; the names of the design system – classes, components and tokens – have
 * their own and are semibold, also on paper and in contrast themes, and nothing else is; every class
 * in a sample exists in the CSS package. Every sample
 * has a button „Code kopieren“ that copies the code as written; „Kopiert“ stands beside the button
 * (or right below it) until the next copy, also in contrast themes but not on paper, and the status
 * line of the page says it again after each copy. A failed copy shows a notice of the type
 * „Fehler“ below the bar and selects the code. With text spacing and at 200 % text, language,
 * confirmation and button keep apart, and the focus indicator stays inside the sample. Code wraps
 * at every width and never scrolls (D-065), on every page with code, also with the text spacing of
 * 1.4.12: a line that does not fit continues two steps of indentation further in than its code, a
 * step being a character, a 25th of a sample less than 25 characters wide, or less in a deep line;
 * its code starts on its first row, its first word is never split and breaks between letters only
 * where no hyphen of it fits, no symbol of several characters (`->`, `<!--`) breaks inside itself,
 * and a hairline in the role `border-control` one step before its further rows marks them as part
 * of it; also on paper. No block is a region or a tab stop, read from the accessibility tree, and
 * a copy keeps the code as written in the Markdown, by the button and by the keyboard, whose
 * formatted copy is plain preformatted text. The buttons „Code kopieren“ of a page are told apart
 * by their names. Code samples stand only on the page background.
 * Without JavaScript the button is hidden and code wraps all the same.
 *
 * @module
 */
import { readFileSync } from 'node:fs'
import { expect, test, type Page } from '@playwright/test'
import { CLASS_NAMES } from '../../docs/.vitepress/code-colors'
import { setTextSize, TEXT_SPACING } from './reader-settings'
import { ROUTES } from './routes'

/**
 * Finds characters of code samples that miss 7 : 1 against the surface of their sample.
 *
 * @param page - A page of the manual.
 * @returns One line per failure: the text, its color, the surface and the contrast.
 */
async function weakCode(page: Page): Promise<string[]> {
  return page.evaluate(() => {
    const channels = (color: string) => (color.match(/[\d.]+/g) ?? []).map(Number)
    const luminance = (color: string) => {
      const [r, g, b] = channels(color).map((value) => {
        const channel = value / 255
        return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4
      })
      return 0.2126 * r + 0.7152 * g + 0.0722 * b
    }
    const failures: string[] = []
    for (const sample of document.querySelectorAll('.code-sample')) {
      const surface = getComputedStyle(sample).backgroundColor
      const walker = document.createTreeWalker(sample.querySelector('pre') ?? sample, NodeFilter.SHOW_TEXT)
      for (let node = walker.nextNode(); node; node = walker.nextNode()) {
        if (!node.textContent?.trim()) continue
        const color = getComputedStyle(node.parentElement!).color
        const [lighter, darker] = [luminance(color), luminance(surface)].sort((a, b) => b - a)
        const contrast = (lighter + 0.05) / (darker + 0.05)
        if (contrast < 7) failures.push(`${node.textContent.trim().slice(0, 30)}: ${color} on ${surface}, ${contrast.toFixed(2)} : 1`)
      }
    }
    return failures
  })
}

for (const [name, media] of [
  ['in light mode', { colorScheme: 'light' }],
  ['in dark mode', { colorScheme: 'dark' }],
  ['on paper', { media: 'print', colorScheme: 'light' }],
] as const) {
  test(`every character of a code sample reaches 7 : 1 ${name}`, async ({ page }) => {
    await page.emulateMedia(media)
    const failures: string[] = []
    let samples = 0
    for (const route of ROUTES) {
      await page.goto(route)
      samples += await page.locator('.code-sample').count()
      failures.push(...(await weakCode(page)).map((failure) => `${route}: ${failure}`))
    }
    expect(samples).toBeGreaterThan(0)
    expect(failures).toEqual([])
  })
}

for (const colorScheme of ['light', 'dark'] as const) {
  test.describe(`in a ${colorScheme} contrast theme`, () => {
    test.use({ forcedColors: 'active', colorScheme })

    test('code samples take the text color of the theme', async ({ page }) => {
      await page.goto('/komponenten/button')
      const colors = await page
        .locator('.code-sample pre code span')
        .evaluateAll((spans) => [...new Set(spans.map((span) => getComputedStyle(span).color))])
      expect(colors).toHaveLength(1)
      expect(await weakCode(page)).toEqual([])
    })

    test('„Kopiert“ shows in the theme', async ({ page, context }) => {
      await context.grantPermissions(['clipboard-read', 'clipboard-write'])
      await page.goto('/komponenten/button')
      const sample = page.locator('.code-sample').first()
      await sample.getByRole('button', { name: 'Code kopieren' }).click()
      await expect(sample.locator('.code-copy-done')).toBeVisible()
    })
  })
}

/** The kinds of words in code samples and their color roles (D-079). */
const ROLES = {
  'own name': 'code-own-name',
  keyword: 'code-keyword',
  name: 'code-name',
  attribute: 'code-attribute',
  value: 'code-value',
  comment: 'text-muted',
  text: 'text',
} as const

/**
 * Words of real samples and their kind: the page, the language as the class of the sample names it,
 * a pattern that matches only the word in the code, and the kind.
 */
const WORDS: [route: string, language: string, word: RegExp, kind: keyof typeof ROLES][] = [
  ['/komponenten/button', 'html', /(?<=<\/?)button(?=[\s>])/g, 'name'],
  ['/komponenten/button', 'html', /(?<= )type(?==)/g, 'attribute'],
  ['/komponenten/button', 'html', /"submit"/g, 'value'],
  ['/komponenten/button', 'html', /(?<=class="[^"]*)button-secondary/g, 'own name'],
  ['/komponenten/button', 'html', /<!--[^>]*-->/g, 'comment'],
  ['/komponenten/button', 'html', /(?<=\n {2})Antrag absenden/g, 'text'],
  // Vue: a prop looks like an attribute, also in its short form, and so does an event.
  ['/komponenten/button', 'template', /(?<=<\/?)DbfButton/g, 'own name'],
  ['/komponenten/button', 'template', /(?<= )variant(?==)/g, 'attribute'],
  ['/komponenten/button', 'template', /:loading(?==)/g, 'attribute'],
  ['/komponenten/button', 'template', /@click(?==)/g, 'attribute'],
  ['/komponenten/button', 'template', /"primary"/g, 'value'],
  ['/komponenten/button', 'ts', /\bconst\b/g, 'keyword'],
  ['/komponenten/button', 'ts', /\bfalse\b/g, 'keyword'],
  ['/komponenten/button', 'ts', /\bdefineProps\b/g, 'name'],
  ['/komponenten/button', 'ts', /\b(?:boolean|string)\b/g, 'name'],
  // The first property after a union of texts, which the grammar takes for a type.
  ['/komponenten/button', 'ts', /\b(?:variant|direction|loadingLabel)(?=\??:| =)/g, 'attribute'],
  ['/komponenten/button', 'ts', /'backward'/g, 'value'],
  // Kotlin and Swift: parameters look like the props of Vue and the attributes of HTML.
  ['/komponenten/button', 'kotlin', /\b(?:fun|enum class)\b/g, 'keyword'],
  ['/komponenten/button', 'kotlin', /@Composable/g, 'keyword'],
  ['/komponenten/button', 'kotlin', /\b(?:null|false)\b/g, 'keyword'],
  ['/komponenten/button', 'kotlin', /\b(?:onClick|modifier|variant|loading)(?=:| =)/g, 'attribute'],
  ['/komponenten/button', 'kotlin', /(?<=: )(?:Modifier|Boolean|String)\b/g, 'name'],
  ['/komponenten/button', 'kotlin', /\bDbfButtonVariant\b/g, 'own name'],
  ['/komponenten/button', 'kotlin', /(?<=\{ )Primary\b/g, 'text'],
  ['/komponenten/button', 'swift', /\b(?:public|struct|enum|case|nil|false)\b/g, 'keyword'],
  ['/komponenten/button', 'swift', /\b(?:variant|direction|isLoading)(?=: )/g, 'attribute'],
  ['/komponenten/button', 'swift', /(?<=: )(?:LocalizedStringKey|Bool)\b/g, 'name'],
  ['/komponenten/button', 'swift', /\bDbfButton\b|\bdbfPrimary\b/g, 'own name'],
  ['/komponenten/button', 'swift', /"Antrag absenden"/g, 'value'],
  ['/digital/tokens', 'css', /@(?:media|theme|utility)\b/g, 'keyword'],
  ['/digital/tokens', 'css', /\band\b/g, 'keyword'],
  ['/digital/tokens', 'css', /(?<=\()(?:forced-colors|prefers-color-scheme)/g, 'attribute'],
  ['/digital/tokens', 'css', /(?<=: )(?:none|active|dark)(?=\))/g, 'value'],
  ['/digital/tokens', 'css', /:root|var(?=\()/g, 'name'],
  ['/digital/tokens', 'css', /--dbf-[\w-]+|data-dbf-[\w-]+/g, 'own name'],
  ['/digital/tokens', 'css', /--color-link(?=:)/g, 'attribute'],
  ['/digital/tokens', 'css', /#[0-9a-f]{6}|\d+px/g, 'value'],
  ['/digital/tokens', 'json', /"\$value"/g, 'attribute'],
  ['/digital/tokens', 'json', /(?<=: )"[^"]*"/g, 'value'],
  ['/digital/tokens', 'kotlin', /\bval\b|\bobject\b/g, 'keyword'],
  ['/digital/tokens', 'kotlin', /0x[0-9A-F]{8}/g, 'value'],
  ['/marke/typografie', 'css', /\.numeric/g, 'own name'],
  ['/marke/typografie', 'css', /@apply/g, 'keyword'],
  ['/marke/typografie', 'css', /font-variant-numeric/g, 'attribute'],
  ['/komponenten/toggle-button', 'js', /\.(?:toggle-button|segment)-control/g, 'own name'],
  ['/komponenten/toggle-button', 'js', /\b(?:const|if|return)\b/g, 'keyword'],
  // Words that the grammar counts among the operators.
  ['/komponenten/dropdown', 'js', /\b(?:new|of)\b/g, 'keyword'],
  ['/komponenten/dropdown', 'js', /[!=]==?|\|\||=>/g, 'text'],
  // A class that a script sets, and a text beside it that is none.
  ['/komponenten/text-area', 'js', /(?<=')field-count-exceeded(?=')/g, 'own name'],
  ['/komponenten/text-area', 'js', /'aria-live'|'polite'/g, 'value'],
]

for (const colorScheme of ['light', 'dark'] as const) {
  test(`the words of code samples take the color of their kind in ${colorScheme} mode`, async ({ page }) => {
    await page.emulateMedia({ colorScheme })
    const wrong: string[] = []
    for (const route of new Set(WORDS.map(([at]) => at))) {
      await page.goto(route)
      const words = WORDS.filter(([at]) => at === route).map(([, language, word, kind]) => ({
        language,
        source: word.source,
        kind,
        role: ROLES[kind],
      }))
      wrong.push(
        ...(await page.evaluate((expected) => {
          const probe = document.createElement('span')
          document.querySelector('.code-sample')!.append(probe)
          const resolve = (role: string) => {
            probe.style.color = `var(--dbf-color-role-${role})`
            return getComputedStyle(probe).color
          }
          const failures: string[] = []
          for (const { language, source, kind, role } of expected) {
            let found = 0
            for (const code of document.querySelectorAll(`.code-sample.language-${language} pre code`)) {
              // The color of every character, whatever elements the highlighter cuts the code into.
              const colors: string[] = []
              const walker = document.createTreeWalker(code, NodeFilter.SHOW_TEXT)
              for (let node = walker.nextNode(); node; node = walker.nextNode()) {
                const { color } = getComputedStyle(node.parentElement!)
                colors.push(...Array.from({ length: node.textContent!.length }, () => color))
              }
              for (const match of code.textContent!.matchAll(new RegExp(source, 'g'))) {
                found += 1
                // Spaces and line breaks have no color that anyone sees.
                const shown = new Set(
                  colors.slice(match.index, match.index + match[0].length).filter((_, index) => /\S/.test(match[0][index])),
                )
                if (shown.size === 1 && shown.has(resolve(role))) continue
                failures.push(`${location.pathname}, ${language}: „${match[0]}“ is no ${kind}: ${[...shown].join(', ')}`)
              }
            }
            if (found === 0) failures.push(`${location.pathname}, ${language}: nothing matches ${source}`)
          }
          probe.remove()
          return failures
        }, words)),
      )
    }
    expect(wrong).toEqual([])
  })
}

test('the seven colors of code samples differ in light and dark mode', async ({ page }) => {
  for (const colorScheme of ['light', 'dark'] as const) {
    await page.emulateMedia({ colorScheme })
    await page.goto('/komponenten/button')
    const colors = await page
      .locator('.code-sample pre code span')
      .evaluateAll((spans) => [...new Set(spans.map((span) => getComputedStyle(span).color))])
    expect(colors, colorScheme).toHaveLength(Object.keys(ROLES).length)
  }
})

/** Names that the design system brings, by their prefix; the classes of the CSS package have none. */
const PREFIXED =
  /(?:--|data-)dbf-[\w-]*\w|(?<![\w-])Dbf(?:Tokens|Icons)(?:\.\w+)+|(?<![\w-])(?:Local)?Dbf\w+|(?<![\w-])dbf[A-Z]\w*|@digitale-barrierefreiheit\/[\w-]+/g

/** Classes in samples that the CSS package does not hold, on purpose. */
const OTHER_CLASSES: Record<string, string[]> = {
  // An example of what not to write, and a class that a website adds itself.
  '/digital/bausteine': ['bg-blue-50', 'py-24', 'px-9', 'membership-fee'],
}

test('the names of the design system stand out in every sample, nothing else does, and every class exists', async ({
  page,
}) => {
  const missing: string[] = []
  const surplus: string[] = []
  const unknown: string[] = []
  let marked = 0
  // The package has grown: once it had got a class of the name that stood here as somebody's own.
  const taken = Object.values(OTHER_CLASSES).flat().filter((name) => CLASS_NAMES.has(name))
  expect(taken, 'classes of the package that the manual calls somebody’s own').toEqual([])
  for (const route of ROUTES) {
    await page.goto(route)
    const samples = await page.locator('.code-sample pre code').evaluateAll((codes) => {
      const probe = document.createElement('span')
      probe.style.color = 'var(--dbf-color-role-text-muted)'
      document.body.append(probe)
      const gray = getComputedStyle(probe).color
      probe.remove()
      return codes.map((code) => {
        // For every character: whether it stands out as a name of the design system, whether it is
        // semibold, and whether it belongs to a comment.
        const own: boolean[] = []
        const bold: boolean[] = []
        const comment: boolean[] = []
        const walker = document.createTreeWalker(code, NodeFilter.SHOW_TEXT)
        for (let node = walker.nextNode(); node; node = walker.nextNode()) {
          const parent = node.parentElement!
          const style = getComputedStyle(parent)
          for (let index = 0; index < node.textContent!.length; index++) {
            own.push(Boolean(parent.closest('.code-own-name')))
            bold.push(Number(style.fontWeight) >= 600)
            comment.push(style.color === gray)
          }
        }
        return { text: code.textContent!, own, bold, comment }
      })
    })
    for (const { text, own, bold, comment } of samples) {
      const expected = own.map(() => false)
      const expect = (start: number, name: string) => {
        if (!comment[start]) expected.fill(true, start, start + name.length)
      }
      for (const { index, 0: name } of text.matchAll(PREFIXED)) expect(index, name)
      for (const { index, 0: attribute, 1: value } of text.matchAll(/(?<![\w:-])class="([^"]*)"/g)) {
        const start = index + attribute.length - value.length - 1
        for (const { index: at, 0: name } of value.matchAll(/\S+/g)) {
          if (CLASS_NAMES.has(name)) expect(start + at, name)
          else if (!OTHER_CLASSES[route]?.includes(name)) unknown.push(`${route}: ${name}`)
        }
      }
      // In CSS and in the selectors of a script: a class of the package after its point, which can follow the name of an
      // element at the start of a text.
      for (const { index, 0: selector } of text.matchAll(/(?<=^|[^\w)\]]|'[a-z]+)\.[a-z][a-z0-9]*(?:-[a-z0-9]+)*(?![\w(-])/g)) {
        if (own[index] && CLASS_NAMES.has(selector.slice(1))) expect(index, selector)
      }
      // In a script also as a text of its own, such as the class that it sets.
      for (const { index, 1: name } of text.matchAll(/'([a-z][a-z0-9]*(?:-[a-z0-9]+)+)'/g)) {
        if (own[index + 1] && CLASS_NAMES.has(name)) expect(index + 1, name)
      }
      for (let index = 0; index < text.length; index++) {
        const around = `${route}: …${text.slice(Math.max(0, index - 10), index + 20).replaceAll('\n', ' ')}…`
        if (expected[index] && !own[index]) missing.push(around)
        if (!expected[index] && own[index]) surplus.push(around)
        if (own[index] !== bold[index]) surplus.push(`weight, ${around}`)
        if (own[index]) marked += 1
      }
    }
  }
  expect(unknown, 'classes that the CSS package does not hold').toEqual([])
  expect(missing.slice(0, 5), 'names of the design system that do not stand out').toEqual([])
  expect(surplus.slice(0, 5), 'other words that stand out').toEqual([])
  expect(marked).toBeGreaterThan(1000)
})

for (const [name, media] of [
  ['on paper', { media: 'print' }],
  ['in a light contrast theme', { forcedColors: 'active', colorScheme: 'light' }],
  ['in a dark contrast theme', { forcedColors: 'active', colorScheme: 'dark' }],
] as const) {
  test(`the names of the design system stay semibold ${name}, where every word but comments has one color`, async ({
    page,
  }) => {
    await page.emulateMedia(media)
    await page.goto('/komponenten/button')
    const names = await page.locator('.code-own-name').evaluateAll((spans) =>
      spans.map((span) => ({ weight: getComputedStyle(span).fontWeight, color: getComputedStyle(span).color })),
    )
    expect(names.length).toBeGreaterThan(20)
    expect([...new Set(names.map(({ weight }) => weight))]).toEqual(['600'])
    const colors = await page
      .locator('.code-sample pre code span')
      .evaluateAll((spans) => [...new Set(spans.map((span) => getComputedStyle(span).color))])
    expect(colors).toHaveLength(name === 'on paper' ? 2 : 1)
  })
}

/**
 * Measures where „Kopiert“ stands against the button of its sample: beside it in the same row,
 * or below it with its words ending where the button's words end.
 *
 * @param page - A page whose sample shows „Kopiert“.
 * @param index - Index of the sample.
 * @returns How far the words of the confirmation are from those of the button, in multiples of the
 *   button's font size, and whether their ends line up when the confirmation stands above.
 */
async function confirmationPlace(page: Page, index: number): Promise<{ gap: number; beside: boolean; endsAligned: boolean }> {
  return page.locator('.code-sample').nth(index).evaluate((sample) => {
    /** The box of an element's words, without its padding. */
    const words = (element: Element) => {
      const range = document.createRange()
      range.selectNodeContents(element)
      return range.getBoundingClientRect()
    }
    const doneElement = sample.querySelector('.code-copy-done')!
    const buttonElement = sample.querySelector('.code-copy-button')!
    const done = doneElement.getBoundingClientRect()
    const button = buttonElement.getBoundingClientRect()
    const em = parseFloat(getComputedStyle(buttonElement).fontSize)
    const beside = done.bottom > button.top && done.top < button.bottom
    return {
      gap: (beside ? words(buttonElement).left - words(doneElement).right : done.top - button.bottom) / em,
      beside,
      endsAligned: Math.abs(words(doneElement).right - words(buttonElement).right) <= 1,
    }
  })
}

test('„Code kopieren“ copies the code; „Kopiert“ stands beside the button until the next copy', async ({
  page,
  context,
}) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write'])
  await page.goto('/komponenten/button')
  const samples = page.locator('.code-sample')
  const count = await samples.count()
  expect(count).toBeGreaterThan(1)
  await expect(page.getByRole('button', { name: 'Code kopieren' })).toHaveCount(count)

  const first = samples.nth(1)
  await first.getByRole('button', { name: 'Code kopieren' }).click()
  const copied = await page.evaluate(() => navigator.clipboard.readText())
  // The code as written in the Markdown of the page, not as the page shows it.
  const fences = [...readFileSync(new URL('../../docs/komponenten/button.md', import.meta.url), 'utf8').matchAll(/^```[^\n]*\n([\s\S]*?)\n```$/gm)]
  expect(fences.length, 'code samples in the Markdown').toBe(count)
  expect(copied).toBe(fences[1][1])
  expect(copied.length).toBeGreaterThan(20)
  // One line of text per line of code: a wrap adds no line break.
  expect(copied.split('\n')).toHaveLength(await first.locator('pre code .line').count())
  await expect(page.locator('#manual-status')).toHaveText('Code kopiert.')
  await expect(first.locator('.code-copy-done')).toBeVisible()
  // Close enough to read as one, far enough apart to read as two (research/ux-psychology.md).
  const place = await confirmationPlace(page, 1)
  expect(place.beside).toBe(true)
  expect(place.gap).toBeGreaterThanOrEqual(0.75)
  expect(place.gap).toBeLessThanOrEqual(1.5)

  // Nothing disappears by itself (docs/komponenten/notice.md).
  await page.waitForTimeout(2500)
  await expect(first.locator('.code-copy-done')).toBeVisible()

  // The next copy takes the confirmation and is announced again.
  await page.evaluate(() => {
    const said: string[] = []
    ;(window as unknown as { said: string[] }).said = said
    const status = document.getElementById('manual-status')!
    new MutationObserver(() => said.push(status.textContent ?? '')).observe(status, { childList: true, characterData: true, subtree: true })
  })
  const second = samples.nth(2)
  await second.getByRole('button', { name: 'Code kopieren' }).click()
  await expect(second.locator('.code-copy-done')).toBeVisible()
  await expect(first.locator('.code-copy-done')).toBeHidden()
  await expect
    .poll(() => page.evaluate(() => (window as unknown as { said: string[] }).said.filter(Boolean)))
    .toEqual(['Code kopiert.'])
})

test('a failed copy shows a notice, selects the code and says how to copy it', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write'])
  await page.goto('/komponenten/button')
  const sample = page.locator('.code-sample').nth(1)
  await page.evaluate(() => {
    navigator.clipboard.writeText = () => Promise.reject(new DOMException('Blocked', 'NotAllowedError'))
    document.execCommand = () => false
  })
  await sample.getByRole('button', { name: 'Code kopieren' }).click()
  const notice = sample.locator('.code-copy-failed')
  await expect(notice).toBeVisible()
  await expect(notice).toContainText('Fehler')
  await expect(notice).toContainText('Das Kopieren hat nicht geklappt.')
  await expect(sample.locator('.code-copy-done')).toBeHidden()
  await expect(page.locator('#manual-status')).toHaveText(/^Fehler\. Das Kopieren hat nicht geklappt\./)
  const selected = await page.evaluate(() => getSelection()?.toString())
  expect(selected).toBe(await sample.locator('pre code').textContent())
  // The notice starts right below the bar and ends with the button.
  const [bar, button, box] = await Promise.all([
    sample.locator('.code-sample-bar').boundingBox(),
    sample.locator('.code-copy-button').boundingBox(),
    notice.boundingBox(),
  ])
  expect(box!.y - (bar!.y + bar!.height)).toBeLessThanOrEqual(16)
  expect(box!.y - (button!.y + button!.height)).toBeLessThanOrEqual(16)
  expect(Math.abs(box!.x + box!.width - (button!.x + button!.width))).toBeLessThanOrEqual(1)

  // A copy that works takes the notice away.
  await page.evaluate(() => {
    delete (navigator.clipboard as unknown as { writeText?: unknown }).writeText
  })
  await sample.getByRole('button', { name: 'Code kopieren' }).click()
  await expect(notice).toHaveCount(0)
  await expect(sample.locator('.code-copy-done')).toBeVisible()
})

test('where the clipboard is refused, the code is copied as a selection and confirmed', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write'])
  await page.goto('/komponenten/button')
  const sample = page.locator('.code-sample').nth(1)
  await page.evaluate(() => {
    navigator.clipboard.writeText = () => Promise.reject(new DOMException('Blocked', 'NotAllowedError'))
  })
  await sample.getByRole('button', { name: 'Code kopieren' }).click()
  await expect(sample.locator('.code-copy-done')).toBeVisible()
  await expect(sample.locator('.code-copy-failed')).toHaveCount(0)
  await expect(page.locator('#manual-status')).toHaveText('Code kopiert.')
  // The selection that carried the copy is gone again, and the clipboard holds the code.
  expect(await page.evaluate(() => getSelection()?.toString())).toBe('')
  const code = (await sample.locator('pre code').textContent()) ?? ''
  expect((await page.evaluate(() => navigator.clipboard.readText())).trim()).toBe(code.trim())
})

for (const [width, textSize, spacing] of [
  [1280, 16, false],
  [360, 16, false],
  [320, 16, false],
  [320, 16, true],
  [640, 32, true],
] as const) {
  test(`at ${width} px with ${(textSize / 16) * 100} % text${spacing ? ' and text spacing' : ''}, the bar keeps its parts apart and „Kopiert“ beside or below the button`, async ({
    page,
    context,
  }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write'])
    await page.setViewportSize({ width, height: 900 })
    if (textSize !== 16) await setTextSize(page, textSize)
    await page.goto('/komponenten/button')
    if (spacing) await page.addStyleTag({ content: TEXT_SPACING })
    await page.evaluate(() => document.fonts.ready)
    const failures = await page.evaluate(() => {
      const halo = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--dbf-focus-halo'))
      return [...document.querySelectorAll('.code-sample')].flatMap((sample) => {
        const name = sample.querySelector('.code-sample-language')!
        const language = name.getBoundingClientRect()
        const group = sample.querySelector('.code-copy')!.getBoundingClientRect()
        const button = sample.querySelector('.code-copy-button')!.getBoundingClientRect()
        const box = sample.getBoundingClientRect()
        const border = parseFloat(getComputedStyle(sample).borderTopWidth)
        const problems: string[] = []
        if (language.right > group.left && language.left < group.right && language.bottom > group.top && language.top < group.bottom)
          problems.push(`${name.textContent}: the language overlaps confirmation or button`)
        if (button.top - halo < box.top + border || button.right + halo > box.right - border)
          problems.push(`${name.textContent}: the focus indicator of the button leaves the sample`)
        return problems
      })
    })
    expect(failures).toEqual([])

    await page.locator('.code-sample').first().getByRole('button', { name: 'Code kopieren' }).click()
    const place = await confirmationPlace(page, 0)
    expect(place.gap).toBeGreaterThanOrEqual(place.beside ? 0.75 : 0)
    expect(place.gap).toBeLessThanOrEqual(place.beside ? 1.5 : 0.5)
    if (!place.beside) expect(place.endsAligned).toBe(true)
  })
}

for (const [textSize, spacing] of [
  [16, false],
  [16, true],
  [32, false],
  [32, true],
] as const) {
  test(`from 320 to 1440 px with ${(textSize / 16) * 100} % text${spacing ? ' and text spacing' : ''}, language and button share a row wherever both fit`, async ({
    page,
  }) => {
    if (textSize !== 16) await setTextSize(page, textSize)
    await page.goto('/komponenten/button')
    if (spacing) await page.addStyleTag({ content: TEXT_SPACING })
    await page.evaluate(() => document.fonts.ready)
    const problems: string[] = []
    for (let width = 320; width <= 1440; width += 8) {
      await page.setViewportSize({ width, height: 900 })
      const found = await page.evaluate((oneHeight) => {
        const bars = [...document.querySelectorAll<HTMLElement>('.code-sample-bar')]
        const heights = new Set(bars.map((bar) => Math.round(bar.getBoundingClientRect().height)))
        const apart = bars.filter((bar) => {
          const language = bar.querySelector('.code-sample-language')!.getBoundingClientRect()
          const button = bar.querySelector('.code-copy-button')!.getBoundingClientRect()
          if (button.top < language.bottom) return false
          // Below the language, the button is right only where both do not fit side by side.
          const style = getComputedStyle(bar)
          const needed = language.width + parseFloat(style.columnGap) + button.width + parseFloat(style.paddingInlineEnd)
          return needed <= bar.clientWidth
        })
        return [
          ...(oneHeight && heights.size > 1 ? [`bars of ${[...heights].join(', ')} px`] : []),
          ...apart.map((bar) => `${bar.querySelector('.code-sample-language')!.textContent}: button below the language`),
        ]
      }, textSize === 16 && !spacing)
      for (const problem of found) problems.push(`${width} px: ${problem}`)
    }
    expect(problems).toEqual([])
  })
}

/** How a line of code that takes more than one row wraps, in px from the start of the code. */
interface WrappedLine {
  /** The start of the line, for messages. */
  text: string
  /** Its indentation as written, in spaces. */
  indent: number
  /** Where each of its rows starts. */
  starts: number[]
  /** Where its first character after the indentation stands, and on which row. */
  code: number
  codeRow: number
  /** One step of indentation: a character, a 25th of a narrow sample, or less in a deep line. */
  step: number
  /** The hairline beside its further rows: where it stands, how high and wide it is, its color. */
  mark: { left: number; height: number; width: string; color: string }
  /** The color of the role `border-control` where the line stands. */
  control: string
  /** The height of a row. */
  row: number
}

/**
 * Measures how the lines of the code samples of a page wrap, and finds every element that keeps
 * the indentation of a line with its first word (`.code-start`, config.ts) but ends inside a
 * word – also where the highlighter has split the word into tokens, as `<` and `a` in `<a` –, so
 * that a row could start inside the word; every line of one row that draws a hairline; every row
 * that ends between two letters of a word although a hyphen of that word stood free on the row,
 * as „E-Mai“ / „l“; and every symbol of several characters (`->`, `<!--`, `-->`, `--dbf-`) that is
 * split across rows or left without the element that keeps it whole.
 *
 * @param page - A page of the manual.
 * @returns The lines that take more than one row, the split words, the lines of one row with a
 * hairline, the rows that break lazily inside a word and the torn symbols.
 */
function wrappedLines(page: Page): Promise<{ lines: WrappedLine[]; split: string[]; stray: string[]; lazy: string[]; torn: string[] }> {
  return page.evaluate(() => {
    const lines: WrappedLine[] = []
    const stray: string[] = []
    const lazy: string[] = []
    const torn: string[] = []
    // Letters, figures and underscores: between two of them no browser breaks a row unless it must.
    const letter = /[\p{L}\p{N}_]/u
    for (const code of document.querySelectorAll<HTMLElement>('.code-sample pre code')) {
      const origin = code.closest('pre')!
      const start = origin.getBoundingClientRect().left + parseFloat(getComputedStyle(origin).paddingLeft)
      const sample = origin.closest<HTMLElement>('.code-sample')!
      const inner = sample.clientWidth - parseFloat(getComputedStyle(sample).paddingLeft) - parseFloat(getComputedStyle(sample).paddingRight)
      // The unit ch of the code font: text spacing widens the characters, not the unit.
      const probe = document.createElement('span')
      probe.style.cssText = 'position: absolute; display: block; visibility: hidden; width: 1ch'
      code.querySelector('.line')?.append(probe)
      const character = probe.getBoundingClientRect().width
      probe.remove()
      // The color of lines that must be seen, as the code surface resolves it in this mode.
      const swatch = document.createElement('span')
      swatch.style.cssText = 'position: absolute; border-inline-start: 1px solid var(--dbf-color-role-border-control)'
      code.append(swatch)
      const control = getComputedStyle(swatch).borderInlineStartColor
      swatch.remove()
      for (const line of code.querySelectorAll<HTMLElement>('.line')) {
        const range = document.createRange()
        range.selectNodeContents(line)
        const rows = new Map<number, number>()
        for (const rect of range.getClientRects()) {
          if (!rect.width) continue
          // The boxes of one row may stand a fraction of a pixel apart, such as the first word with
          // its indentation and the text after it: rounded, they could fall on two whole pixels.
          // Rows are a line apart, so boxes within 2 px share a row.
          const top = [...rows.keys()].find((known) => Math.abs(known - rect.top) <= 2) ?? rect.top
          rows.set(top, Math.min(rows.get(top) ?? Infinity, rect.left))
        }
        if (rows.size < 2) {
          // A line of one row draws no hairline, not even a fraction of a pixel high.
          if (parseFloat(getComputedStyle(line, '::before').height) > 0) stray.push(line.textContent!.trim().slice(0, 40))
          continue
        }
        const tops = [...rows.keys()].sort((a, b) => a - b)
        // Each visible character with its row; the spaces of the indentation have no width.
        const glyphs: { character: string; top: number; whole: Element | null }[] = []
        const characters = document.createTreeWalker(line, NodeFilter.SHOW_TEXT)
        for (let node = characters.nextNode() as Text | null; node; node = characters.nextNode() as Text | null) {
          const whole = node.parentElement!.closest('.code-operator, .code-prefix')
          for (let index = 0; index < node.data.length; index += 1) {
            const glyph = document.createRange()
            glyph.setStart(node, index)
            glyph.setEnd(node, index + 1)
            const rect = [...glyph.getClientRects()].find((box) => box.width > 0)
            if (rect) glyphs.push({ character: node.data[index], top: Math.round(rect.top), whole })
          }
        }
        // A row that ends between two letters or figures of a word, although a hyphen of the same
        // word stood on the row between two letters, free to break after it.
        let rowStart = 0
        for (let index = 1; index < glyphs.length; index += 1) {
          if (Math.abs(glyphs[index].top - glyphs[index - 1].top) <= 2) continue
          const [last, next] = [glyphs[index - 1], glyphs[index]]
          if (last.whole && last.whole === next.whole) torn.push(`${line.textContent!.trim().slice(0, 40)}: ${last.whole.textContent}`)
          if (letter.test(last.character) && letter.test(next.character)) {
            for (let back = index - 2; back > rowStart && !/\s/.test(glyphs[back].character); back -= 1) {
              const hyphen = glyphs[back]
              if (hyphen.character === '-' && !hyphen.whole && letter.test(glyphs[back - 1].character) && letter.test(glyphs[back + 1].character)) {
                const row = glyphs.slice(rowStart, index).map((glyph) => glyph.character).join('')
                lazy.push(`${row.trim()} | ${glyphs.slice(index, index + 8).map((glyph) => glyph.character).join('')}`)
                break
              }
            }
          }
          rowStart = index
        }
        // The first character after the indentation.
        const walker = document.createTreeWalker(line, NodeFilter.SHOW_TEXT)
        let first: DOMRect | undefined
        for (let node = walker.nextNode() as Text | null; node && !first; node = walker.nextNode() as Text | null) {
          const offset = node.data.search(/[^ \t]/)
          if (offset < 0) continue
          const glyph = document.createRange()
          glyph.setStart(node, offset)
          glyph.setEnd(node, offset + 1)
          first = glyph.getBoundingClientRect()
        }
        const text = line.textContent ?? ''
        const indent = /^ */.exec(text)![0].length
        const mark = getComputedStyle(line, '::before')
        lines.push({
          text: text.trim().slice(0, 40),
          indent,
          starts: tops.map((top) => rows.get(top)! - start),
          code: first!.left - start,
          codeRow: tops.findIndex((top) => Math.abs(top - first!.top) <= 1),
          step: Math.min(character, 0.04 * inner, (0.5 * inner) / (indent + 2)),
          mark: {
            left: parseFloat(mark.left),
            height: parseFloat(mark.height),
            width: `${mark.borderInlineStartStyle} ${mark.borderInlineStartWidth}`,
            color: mark.borderInlineStartColor,
          },
          control,
          row: parseFloat(getComputedStyle(line).lineHeight),
        })
      }
    }
    // Every symbol of several characters has its element, also where the highlighter would split it.
    for (const line of document.querySelectorAll('.code-sample .line')) {
      const written = (line.textContent!.match(/<!--|-->|->|--[a-z]+-|(?<=^|[\s([{=?:,])-(?=\p{L})/gu) ?? []).length
      const kept = line.querySelectorAll('.code-operator, .code-prefix').length
      if (written !== kept) torn.push(`${line.textContent!.trim().slice(0, 40)}: ${kept} of ${written} kept whole`)
    }
    // The element starts its line and ends where the line ends or a space follows.
    const split = [...document.querySelectorAll('.code-start')].flatMap((element) => {
      const text = element.closest('.line')!.textContent ?? ''
      const own = element.textContent ?? ''
      const next = text.slice(own.length, own.length + 1)
      return text.startsWith(own) && !/\S/.test(next) ? [] : [`${own.trim()}|${text.slice(own.length, own.length + 10)}`]
    })
    return { lines, split, stray, lazy, torn }
  })
}

for (const [width, textSize, spacing, media] of [
  [320, 16, false, 'screen'],
  [320, 16, true, 'screen'],
  [1440, 16, false, 'screen'],
  [1440, 16, true, 'screen'],
  [320, 32, false, 'screen'],
  [320, 32, true, 'screen'],
  // The narrower printable width of A4 (D-065: code wraps on paper as on screens).
  [642, 16, false, 'print'],
] as const) {
  test(`at ${width} px with ${(textSize / 16) * 100} % text${spacing ? ' and text spacing' : ''}${media === 'print' ? ' on paper' : ''}, code wraps two steps beyond the start of its code with a hairline beside its further rows, keeps its indentation with its first word, breaks a word at its hyphen and no symbol inside itself, and no block scrolls or is a region or a tab stop`, async ({
    page,
  }) => {
    test.setTimeout(120_000)
    await page.setViewportSize({ width, height: 900 })
    await page.emulateMedia({ media })
    let wrapped = 0
    for (const route of ROUTES) {
      await page.goto(route)
      if (!(await page.locator('.code-sample').count())) continue
      if (textSize !== 16) await setTextSize(page, textSize)
      if (spacing) await page.addStyleTag({ content: TEXT_SPACING })
      await page.evaluate(() => document.fonts.ready)
      const blocks = page.locator('.code-sample pre')
      const problems = await blocks.evaluateAll((pres) =>
        pres.flatMap((pre) => [
          // The reader's letter spacing also follows the last letter of a row: room without ink, which
          // may reach past the padding, as after `--radius-` at 320 px with 200 % text.
          ...(pre.scrollWidth > pre.clientWidth + 1 + (parseFloat(getComputedStyle(pre).letterSpacing) || 0)
            ? [`a block that scrolls: ${pre.textContent!.slice(0, 40)}`]
            : []),
          ...['role', 'tabindex', 'aria-label'].filter((name) => pre.hasAttribute(name)).map((name) => `a block with ${name}`),
        ]),
      )
      expect(problems, `${route} at ${width} px`).toEqual([])
      // A wrapped line starts its code on its first row, one step in per space of its indentation;
      // each further row starts two steps further in, right of its code, with a hairline one step
      // before it, beside all further rows.
      const { lines, split, stray, lazy, torn } = await wrappedLines(page)
      expect(split, `${route}: words split after the indentation`).toEqual([])
      expect(stray, `${route}: lines of one row with a hairline`).toEqual([])
      expect(lazy, `${route}: rows that end inside a word after a hyphen of that word`).toEqual([])
      expect(torn, `${route}: symbols of several characters split`).toEqual([])
      // Collected and compared once for each page: asked for each of 3,000 lines, `expect` alone took a
      // minute.
      const wrong: string[] = []
      for (const line of lines) {
        const [first, ...rest] = line.starts
        const check = (isRight: boolean, what: string) => {
          if (!isRight) wrong.push(`„${line.text}“: ${what}`)
        }
        check(Math.abs(line.code - line.indent * line.step) < 1, `code at ${line.code} px`)
        check(Math.abs(first - line.indent * line.step) < 1, `first row at ${first} px`)
        check(line.codeRow === 0, `first character on row ${line.codeRow + 1}`)
        for (const row of rest) {
          check(Math.abs(row - (line.indent + 2) * line.step) < 1, `further row at ${row} px`)
          check(row > line.code + line.step - 1, `further row at ${row} px, not right of the code`)
        }
        check(line.mark.width === 'solid 1px', `hairline ${line.mark.width}`)
        // In the role of lines that must be seen, at least 3 : 1 (tests/unit/contrast.spec.ts).
        check(line.mark.color === line.control, `hairline in ${line.mark.color}`)
        check(Math.abs(line.mark.left - (line.indent + 1) * line.step) < 1, `hairline at ${line.mark.left} px`)
        check(Math.abs(line.mark.height - rest.length * line.row) < 2, `hairline ${line.mark.height} px high`)
        wrapped += 1
      }
      expect(wrong, `${route}: lines that wrap`).toEqual([])
      // What assistive technology receives: no region of code.
      const cdp = await page.context().newCDPSession(page)
      const { nodes } = (await cdp.send('Accessibility.getFullAXTree')) as {
        nodes: { role?: { value?: string }; name?: { value?: string } }[]
      }
      expect(nodes.filter((node) => node.role?.value === 'region' && /Codebeispiel/.test(node.name?.value ?? ''))).toEqual([])
      await cdp.detach()
    }
    if (width === 320) expect(wrapped, 'lines that wrap at 320 px').toBeGreaterThan(5)
  })
}

test('the buttons „Code kopieren“ of a page are told apart by their names, after the language and the section of their samples, as lists of buttons in screen readers show them', async ({
  page,
}) => {
  await page.goto('/komponenten/card')
  const count = await page.locator('.code-sample').count()
  await expect(page.locator('.code-copy-button').first()).toBeVisible()
  // What assistive technology receives: names, which lists of buttons show, not descriptions.
  const cdp = await page.context().newCDPSession(page)
  const { nodes } = (await cdp.send('Accessibility.getFullAXTree')) as {
    nodes: { role?: { value?: string }; name?: { value?: string } }[]
  }
  await cdp.detach()
  const names = nodes.filter((node) => node.role?.value === 'button' && /^Code kopieren/.test(node.name?.value ?? '')).map((node) => node.name!.value!)
  expect(names).toHaveLength(count)
  expect(names.filter((name, index) => names.indexOf(name) !== index), 'repeated names').toEqual([])
  // The visible words stand first (2.5.3); an ordinal word where a language repeats in a section,
  // from „ersten“ on, since „aus dem Beispiel“ says that there is one.
  const kotlin = page.locator('.code-sample.language-kotlin .code-copy-button')
  await expect(kotlin.first()).toHaveAccessibleName('Code kopieren aus dem ersten Beispiel in Kotlin, Abschnitt „Schnittstelle: Jetpack Compose“')
  await expect(kotlin.nth(1)).toHaveAccessibleName('Code kopieren aus dem zweiten Beispiel in Kotlin, Abschnitt „Schnittstelle: Jetpack Compose“')
  // The ordinal word counts the samples of one language: the only TypeScript sample of a section,
  // after a sample in Vue, has none.
  await page.goto('/komponenten/button')
  await expect(page.locator('.code-sample.language-ts .code-copy-button').first()).toHaveAccessibleName('Code kopieren aus dem Beispiel in TypeScript, Abschnitt „DbfButton“')
})

test('a selection of code copies as written, also with the keyboard, and its formatted copy is plain preformatted text', async ({
  page,
  context,
}) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write'])
  await page.goto('/komponenten/button')
  const sample = page.locator('.code-sample').nth(1)
  await sample.locator('pre code').evaluate((code) => getSelection()!.selectAllChildren(code))
  await page.keyboard.press('Control+C')
  const copied = await page.evaluate(async () => {
    const [item] = await navigator.clipboard.read()
    return { text: await (await item.getType('text/plain')).text(), html: await (await item.getType('text/html')).text() }
  })
  const fences = [...readFileSync(new URL('../../docs/komponenten/button.md', import.meta.url), 'utf8').matchAll(/^```[^\n]*\n([\s\S]*?)\n```$/gm)]
  expect(copied.text).toBe(fences[1][1])
  // A word processor that pastes the formatted copy keeps the indentation: no spaces without width.
  const escaped = fences[1][1].replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
  expect(copied.html).toContain(`<pre>${escaped}</pre>`)
  expect(copied.html).not.toContain('font-size')
})

test('neither a copy nor a failed copy is printed', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write'])
  await page.goto('/komponenten/button')
  const sample = page.locator('.code-sample').first()
  await sample.getByRole('button', { name: 'Code kopieren' }).click()
  await expect(sample.locator('.code-copy-done')).toBeVisible()
  const failed = page.locator('.code-sample').nth(1)
  await page.evaluate(() => {
    navigator.clipboard.writeText = () => Promise.reject(new DOMException('Blocked', 'NotAllowedError'))
    document.execCommand = () => false
  })
  await failed.getByRole('button', { name: 'Code kopieren' }).click()
  await expect(failed.locator('.code-copy-failed')).toBeVisible()
  await page.emulateMedia({ media: 'print' })
  await expect(sample.locator('.code-copy')).toBeHidden()
  await expect(failed.locator('.code-copy-failed')).toBeHidden()
  await expect(sample.locator('.code-sample-language')).toBeVisible()
})

test('code samples stand on the page background, which their roles are made for', async ({ page }) => {
  const misplaced: string[] = []
  for (const route of ROUTES) {
    await page.goto(route)
    const count = await page
      .locator('.band-calm .code-sample, .band-emphasis .code-sample, .notice .code-sample, [class*="roles-"] .code-sample')
      .count()
    if (count) misplaced.push(`${route}: ${count}`)
  }
  expect(misplaced).toEqual([])
})

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false })

  test('code samples show no button, and code wraps without scrolling', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 900 })
    await page.goto('/komponenten/button')
    await expect(page.locator('.code-sample').first()).toBeVisible()
    await expect(page.getByRole('button', { name: 'Code kopieren' })).toHaveCount(0)
    const blocks = page.locator('.code-sample pre')
    expect(await blocks.count()).toBeGreaterThan(1)
    await expect(page.locator('.code-sample pre:is([role], [tabindex], [aria-label])')).toHaveCount(0)
    expect(await blocks.evaluateAll((pres) => pres.filter((pre) => pre.scrollWidth > pre.clientWidth + 1).length)).toBe(0)
    const { lines, split, stray, lazy, torn } = await wrappedLines(page)
    expect(lines.length, 'lines that wrap').toBeGreaterThan(0)
    expect(lazy, 'rows that end inside a word after a hyphen of that word').toEqual([])
    expect(torn, 'symbols of several characters split').toEqual([])
    expect(split, 'words split at the end of their indentation').toEqual([])
    expect(stray, 'lines of one row with a hairline').toEqual([])
  })
})
