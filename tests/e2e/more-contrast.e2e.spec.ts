/**
 * The colors for people who have asked their device or a button of the page for more contrast (D-088).
 *
 * * Every way into light and dark mode – the device, the switch of a page, paper, a contrast theme –
 *   leads to the right set of colors, with the usual and with more contrast.
 * * A surface that keeps one mode, such as the stage of the dark logo, follows device and button.
 *   What shows a color beside its name or compares two sets keeps its colors.
 * * The button changes every element of every page as the setting of a device does, also lines, sizes
 *   and marks, in light and dark mode and on paper.
 * * With more contrast every word on every page reaches at least 9 : 1 and every line and frame at
 *   least 4.5 : 1, in light and dark mode, also in pictures that nobody can use, and lines do so on
 *   every surface that has colors of its own. Two exceptions: words on the marker, and what is not
 *   available, whose frame reaches 3 : 1 and stays weaker, so that it never looks like one that people can use.
 * * What answers a pointer shows it by more than a color there, and with the focus the ring stays whole.
 * * The picture on the page „Farben“ shows both sets, and so do the swatches of its table, in every mode,
 *   on paper and in contrast themes. The picture leaves paper and contrast themes, which replace its
 *   colors.
 *
 * tests/unit/contrast.spec.ts compares the values of the roles with each other.
 *
 * @module
 */
import { readFileSync } from 'node:fs'
import AxeBuilder from '@axe-core/playwright'
import { expect, test, type Locator, type Page } from '@playwright/test'
import { takeScrollEdgesAway } from './axe'
import { computed, luminance, ratio } from './contrast'
import { setTextSize } from './reader-settings'
import { ROUTES, SAMPLE_ROUTES } from './routes'
import { openWithStyles, untilReady, untilScriptsHaveRun } from './samples'

/** The colors of every role in every set, as the token build has written them. */
const { roles } = JSON.parse(
  readFileSync(new URL('../../packages/tokens/json/tokens.json', import.meta.url), 'utf8'),
) as { roles: Record<string, Record<string, string>> }

/** What keeps the usual colors: words beside the values of their color, and the picture of both sets. */
const KEEPS_ITS_COLORS = ['.code-specimen', '.contrast-panel']

/** The sample pages on which the button is compared with the setting of a device: one for every frame and look. */
const WITH_BUTTON = /^\/muster\/(termine|mitglied-werden|leihregal|pruefbuch[a-z-]*)$|\/pruefungen$/

/** What is not available: a control, or what is drawn around one that the browser does not draw. */
const NOT_AVAILABLE =
  ':disabled, [aria-disabled="true"], :has(> :is(:disabled, [aria-disabled="true"]))'

/**
 * Reads the color roles that hold for an element.
 *
 * @param element - The element.
 * @returns The color of each role, by its name, in six digits: the build shortens `#ffffff`.
 */
async function rolesOf(element: Locator): Promise<Record<string, string>> {
  return element.evaluate((node, names) => {
    const style = getComputedStyle(node)
    return Object.fromEntries(
      names.map((name) => [
        name,
        style
          .getPropertyValue(`--dbf-${name.replaceAll('.', '-')}`)
          .trim()
          .replace(/^#(.)(.)(.)$/, '#$1$1$2$2$3$3'),
      ]),
    )
  }, Object.keys(roles.light))
}

/** What the button of a page does: it sets this attribute on the root element, or takes it away. */
const setButton = (page: Page, isOn: boolean): Promise<void> =>
  page.evaluate((value) => {
    if (value) document.documentElement.setAttribute('data-dbf-contrast', 'more')
    else document.documentElement.removeAttribute('data-dbf-contrast')
  }, isOn)

/** The ways to more contrast: the setting of a device, the button of a page, and both. */
const WAYS = [
  { contrast: 'no-preference', isOn: false },
  { contrast: 'more', isOn: false },
  { contrast: 'no-preference', isOn: true },
  { contrast: 'more', isOn: true },
] as const

test('every way into light and dark mode leads to the colors with the contrast of the device or of the button', async ({
  page,
}) => {
  await openWithStyles(page, '<main></main>')
  const root = page.locator('html')
  for (const forcedColors of ['none', 'active'] as const) {
    for (const media of ['screen', 'print'] as const) {
      for (const { contrast, isOn } of WAYS) {
        await setButton(page, isOn)
        for (const device of ['light', 'dark'] as const) {
          await page.emulateMedia({ colorScheme: device, contrast, forcedColors, media })
          for (const chosen of [undefined, 'light', 'dark'] as const) {
            await root.evaluate((element, value) => {
              if (value) element.setAttribute('data-dbf-color-scheme', value)
              else element.removeAttribute('data-dbf-color-scheme')
            }, chosen)
            // A contrast theme decides alone, and on paper there is only one set.
            const mode = forcedColors === 'active' ? device : (chosen ?? device)
            const more = (contrast === 'more' || isOn) && forcedColors === 'none'
            const set = media === 'print' ? 'print' : more ? `${mode}-more-contrast` : mode
            expect(
              await rolesOf(root),
              `device ${device}, contrast ${contrast}, button ${isOn ? 'on' : 'off'}, page ${chosen ?? 'like the device'}, ${media}, contrast theme ${forcedColors}`,
            ).toEqual(roles[set])
          }
        }
      }
    }
  }
})

test('what keeps one mode follows device and button, unless it shows or compares colors', async ({
  page,
}) => {
  const surfaces: [route: string, selector: string, usual: string, more: string][] = [
    ['/marke/logo', 'main .example-stage-dark-mode', 'dark', 'dark-more-contrast'],
    ['/marke/logo', 'main .example-stage-light-mode', 'light', 'light-more-contrast'],
    ['/komponenten/notice', 'main .example-stage-dark-mode', 'dark', 'dark-more-contrast'],
    ['/komponenten/tooltip', 'main .demo-tooltip-sign', 'dark', 'dark-more-contrast'],
    ['/marke/typografie', 'main .code-specimen-light', 'light', 'light'],
    ['/marke/typografie', 'main .code-specimen-dark', 'dark', 'dark'],
    ['/marke/farben', 'main .contrast-panel-light .contrast-panel-standard', 'light', 'light'],
    ['/marke/farben', 'main .contrast-panel-dark .contrast-panel-standard', 'dark', 'dark'],
    [
      '/marke/farben',
      'main .contrast-panel-light .contrast-panel-more',
      'light-more-contrast',
      'light-more-contrast',
    ],
    [
      '/marke/farben',
      'main .contrast-panel-dark .contrast-panel-more',
      'dark-more-contrast',
      'dark-more-contrast',
    ],
  ]
  for (const route of new Set(surfaces.map(([address]) => address))) {
    await page.goto(route)
    for (const colorScheme of ['light', 'dark'] as const) {
      for (const { contrast, isOn } of WAYS) {
        await setButton(page, isOn)
        await page.emulateMedia({ colorScheme, contrast })
        for (const [, selector, usual, more] of surfaces.filter(([address]) => address === route)) {
          expect(
            await rolesOf(page.locator(selector).first()),
            `${selector} on a device in ${colorScheme} mode, contrast ${contrast}, button ${isOn ? 'on' : 'off'}`,
          ).toEqual(roles[contrast === 'more' || isOn ? more : usual])
        }
      }
    }
  }
})

/** What can change with more contrast: colors, lines, marks, and the room that they take. */
const PROPERTIES = [
  ...['color', 'background-color', 'background-image', 'box-shadow', 'opacity', 'fill', 'stroke'],
  ...['top', 'right', 'bottom', 'left'].flatMap((side) => [
    ...[`border-${side}-color`, `border-${side}-style`, `border-${side}-width`],
    ...[`padding-${side}`, `margin-${side}`],
  ]),
  ...['outline-color', 'outline-style', 'outline-width', 'outline-offset'],
  ...['content', 'display', 'visibility', 'width', 'height', 'column-gap', 'row-gap', 'translate'],
  ...['font-weight', 'text-decoration-line', 'text-decoration-color'],
]

/** Reads how every element of a page looks, with what CSS draws before and after it. */
const looks = (page: Page): Promise<[name: string, look: string][]> =>
  page.evaluate(
    (properties) =>
      [...document.querySelectorAll('body, body *')].flatMap((element) =>
        ['', '::before', '::after'].flatMap((pseudo): [string, string][] => {
          const style = getComputedStyle(element, pseudo)
          if (pseudo && style.content === 'none') return []
          const name = `${element.localName}.${[...element.classList].join('.')}${pseudo}`
          return [[name, properties.map((name) => style.getPropertyValue(name)).join(' | ')]]
        }),
      ),
    PROPERTIES,
  )

for (const route of [...ROUTES, ...SAMPLE_ROUTES.filter((address) => WITH_BUTTON.test(address))]) {
  test(`${route}: the button for more contrast changes every element as the setting of a device does`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 900 })
    await page.goto(route)
    // The sample pages run the scripts that the manual prints, not its own.
    await (SAMPLE_ROUTES.includes(route) ? untilReady(page) : untilScriptsHaveRun(page))
    // Nothing is on its way while the looks are read, and every picture has its size.
    await page.addStyleTag({
      content: '*, ::before, ::after { transition: none !important; animation: none !important }',
    })
    await page.evaluate(async () => {
      // The button itself is missing on a device that asks for more contrast, which gives its neighbors more room.
      for (const button of document.querySelectorAll('header .contrast-switch')) button.remove()
      await document.fonts.ready
      for (const image of document.images) image.loading = 'eager'
      await Promise.all([...document.images].map((image) => image.decode().catch(() => {})))
    })
    for (const media of ['screen', 'print'] as const)
      for (const colorScheme of ['light', 'dark'] as const) {
        await page.emulateMedia({ media, colorScheme, contrast: 'no-preference' })
        const usual = await looks(page)
        await setButton(page, true)
        const button = await looks(page)
        await setButton(page, false)
        await page.emulateMedia({ contrast: 'more' })
        const device = await looks(page)
        const where = `${media}, ${colorScheme}`
        expect(button, where).toHaveLength(device.length)
        expect(
          device.filter(([, look], i) => look !== button[i][1]).map(([name]) => name),
          `what the button leaves as it is, or changes alone, ${where}`,
        ).toEqual([])
        // If nothing were to change, the comparison would say nothing.
        if (media === 'screen')
          expect(device.filter(([, look], i) => look !== usual[i]?.[1]).length).toBeGreaterThan(5)
      }
  })
}

/**
 * Lists the lines and frames of a page that people hardly see: those that stand out from neither of
 * the surfaces beside them.
 *
 * @param page - The page.
 * @param least - The contrast that a line needs to one of these surfaces.
 * @param leastNotAvailable - The contrast that the frame of a control needs that is not available.
 * @returns Contrast, color and element of every line below it.
 */
async function faintLines(
  page: Page,
  least: number,
  leastNotAvailable = Math.min(least, 3),
): Promise<string[]> {
  const lines = await page.evaluate(
    ([exceptions, notAvailable]) => {
      const canvas = new OffscreenCanvas(1, 1).getContext('2d', { willReadFrequently: true })!
      /** Paints colors over each other, as the page does, and reads the result. */
      const paint = (layers: string[]): string => {
        for (const layer of layers) {
          canvas.fillStyle = layer
          canvas.fillRect(0, 0, 1, 1)
        }
        const [r, g, b] = canvas.getImageData(0, 0, 1, 1).data
        return `rgb(${r}, ${g}, ${b})`
      }
      /** The surfaces below the content of an element, from the page up. */
      const surfaces = (element: Element | null): string[] =>
        element
          ? [...surfaces(element.parentElement), getComputedStyle(element).backgroundColor]
          : ['rgb(255, 255, 255)']

      const found = new Map<
        string,
        { name: string; quiet: boolean; pairs: [line: string, surface: string][] }
      >()
      for (const element of document.querySelectorAll('body *')) {
        const seen = element.checkVisibility({ visibilityProperty: true, opacityProperty: true })
        if (!seen || element.closest(exceptions)) continue
        // The check mark of a step that is done lies on the fill of this step, which another box draws.
        const place = [...(element.parentElement?.children ?? [])].indexOf(element)
        const step = element
          .closest('.step-indicator')
          ?.querySelector(`.step-indicator-sign > :nth-child(${place + 1})`)
        for (const pseudo of [null, '::before', '::after']) {
          const style = getComputedStyle(element, pseudo)
          if (pseudo && ['none', 'normal'].includes(style.content)) continue
          for (const side of ['top', 'right', 'bottom', 'left']) {
            const color = style.getPropertyValue(`border-${side}-color`)
            const width = parseFloat(style.getPropertyValue(`border-${side}-width`))
            // A line without color only holds a place, such as the frame of a button in a contrast theme.
            if (!width || /, 0\)$|\/ 0\)$/.test(color)) continue
            const beside = [surfaces(element), surfaces(element.parentElement)]
            if (pseudo) beside.push([...surfaces(element), style.backgroundColor])
            if (pseudo && step)
              beside.push([
                ...surfaces(element),
                getComputedStyle(step, '::before').backgroundColor,
              ])
            const pairs = beside.map((layers): [string, string] => [
              paint([...layers, color]),
              paint(layers),
            ])
            const name = `${color} ${element.localName}.${[...element.classList].join('.')}${pseudo ?? ''}`
            found.set(`${name} ${pairs}`, { name, quiet: element.matches(notAvailable), pairs })
          }
        }
      }
      return [...found.values()]
    },
    [KEEPS_ITS_COLORS.join(), NOT_AVAILABLE] as const,
  )
  return lines
    .map(({ name, quiet, pairs }) => ({
      name,
      quiet,
      contrast: Math.max(...pairs.map((pair) => ratio(luminance(pair[0]), luminance(pair[1])))),
    }))
    .filter(({ quiet, contrast }) => contrast < (quiet ? leastNotAvailable : least))
    .map(({ name, contrast }) => `${contrast.toFixed(2)} : 1 ${name}`)
}

test('lines stand out on every surface with colors of its own', async ({ page }) => {
  const surfaces = [
    ...['band-calm', 'band-emphasis', 'card-raised', 'card-emphasis'],
    ...['error', 'warning', 'info', 'success', 'important'].map((type) => `notice notice-${type}`),
  ]
  await openWithStyles(page, surfaces.map((name) => `<div class="${name}"><hr></div>`).join(''))
  for (const colorScheme of ['light', 'dark'] as const) {
    await page.emulateMedia({ colorScheme, contrast: 'more' })
    expect(await faintLines(page, 4.5), `${colorScheme} mode`).toEqual([])
    // The usual lines are quiet: if none shows up here, the test has seen no line at all.
    await page.emulateMedia({ colorScheme, contrast: 'no-preference' })
    expect(await faintLines(page, 4.5), `usual lines in ${colorScheme} mode`).not.toEqual([])
  }
})

for (const route of ROUTES) {
  for (const colorScheme of ['light', 'dark'] as const) {
    test(`${route} in ${colorScheme} mode with more contrast: words at 9 : 1, lines at 4.5 : 1`, async ({
      page,
    }) => {
      await page.setViewportSize({ width: 1440, height: 900 })
      await page.emulateMedia({ colorScheme, contrast: 'more' })
      await page.goto(route)
      await untilScriptsHaveRun(page)
      await page.evaluate(() => document.fonts.ready)
      expect(await faintLines(page, 4.5), 'lines and frames below 4.5 : 1').toEqual([])

      // axe leaves out what is inert, but people see the words in a picture too.
      await page
        .locator('[inert]')
        .evaluateAll((pictures) => pictures.forEach((picture) => picture.removeAttribute('inert')))
      await takeScrollEdgesAway(page)
      const least = { expected: 9 }
      const axe = new AxeBuilder({ page }).options({
        runOnly: { type: 'rule', values: ['color-contrast-enhanced'] },
        rules: { 'color-contrast-enhanced': { enabled: true } },
        checks: {
          'color-contrast-enhanced': {
            // The options of axe itself, with one limit for text of every size.
            options: {
              ignoreUnicode: true,
              ignoreLength: false,
              ignorePseudo: false,
              boldValue: 700,
              boldTextPt: 14,
              largeTextPt: 18,
              contrastRatio: { normal: least, large: least },
              pseudoSizeThreshold: 0.25,
              shadowOutlineEmMax: 0.1,
              textStrokeEmMin: 0.03,
            },
          },
        },
      })
      // Words on the marker reach 7 : 1: a darker marker would vanish in dark mode (contrast.spec.ts).
      for (const selector of [...KEEPS_ITS_COLORS, 'mark']) axe.exclude(selector)
      const { violations, passes } = await axe.analyze()
      expect(
        violations.flatMap(({ nodes }) =>
          nodes.map(({ target, any }) => [target, any[0]?.message]),
        ),
        'words below 9 : 1',
      ).toEqual([])
      expect(passes, 'axe has measured words').not.toEqual([])
    })
  }
}

for (const colorScheme of ['light', 'dark'] as const) {
  test(`in ${colorScheme} mode with more contrast, what answers a pointer shows it by a wider frame or a second line, and with the focus by the ring`, async ({
    page,
  }) => {
    const choice = (type: string, name: string, more = '') =>
      `<label class="field-choice"><input class="field-${name}" type="${type}" ${more}>Beispiel</label>`
    await openWithStyles(
      page,
      `<main style="padding: 2rem; display: grid; gap: 1.5rem; justify-items: start">` +
        `<button type="button" class="button-secondary">Beispiel</button>` +
        choice('checkbox', 'checkbox') +
        choice('radio', 'radio', 'name="answer"') +
        choice('radio', 'radio', 'name="answer" checked') +
        `<label class="switch"><input class="switch-control" type="checkbox" role="switch">Beispiel</label>` +
        `<label class="toggle-button"><input class="toggle-button-control" type="checkbox">Beispiel</label>` +
        `<label class="toggle-button"><input class="toggle-button-control" type="checkbox" checked>Beispiel</label>` +
        `</main>`,
    )
    /** The frame that people see on a control: its own, an outline on it, and a line inside it. */
    const look = (host: Locator, drawn: string) =>
      host.evaluate((element, selector) => {
        const [target, pseudo] = selector.split('::')
        const node = target ? element.querySelector(target)! : element
        const own = getComputedStyle(node)
        const over = getComputedStyle(node, pseudo ? `::${pseudo}` : null)
        const seen = pseudo && over.content !== 'none' ? over : own
        return {
          frame: parseFloat(seen.borderTopWidth),
          // How far the outline reaches inside and outside the edge of the control.
          outline:
            own.outlineStyle === 'none'
              ? 'none'
              : `${own.outlineWidth} ${own.outlineOffset} ${own.outlineColor}`,
          line: seen.boxShadow,
        }
      }, drawn)
    await page.emulateMedia({ colorScheme, contrast: 'more' })
    const [text, hover, action, onSelected] = await computed(page, [
      'var(--dbf-color-role-text)',
      'var(--dbf-color-role-link-hover)',
      'var(--dbf-color-role-action-hover)',
      'var(--dbf-color-role-on-selected)',
    ])
    const controls: [host: string, drawn: string, expected: Record<string, unknown>][] = [
      ['.button-secondary', '', { outline: `4px -4px ${hover}` }],
      // Outward, because their marks and the knob of the switch stand close inside the frame.
      ['.field-choice:has(.field-checkbox)', 'input', { outline: `4px -2px ${text}` }],
      ['.field-choice:has(.field-radio:not(:checked))', 'input', { outline: `4px -2px ${text}` }],
      ['.field-choice:has(.field-radio:checked)', 'input', { outline: `4px -2px ${action}` }],
      ['.switch', 'input', { outline: `3px -1px ${text}` }],
      ['.toggle-button:not(:has(:checked))', '::after', { frame: 4 }],
      [
        '.toggle-button:has(:checked)',
        '::after',
        { frame: 2, line: `${onSelected} 0px 0px 0px 2px inset` },
      ],
    ]
    for (const contrast of ['more', 'no-preference'] as const) {
      await page.emulateMedia({ colorScheme, contrast })
      for (const [selector, drawn, expected] of controls) {
        const host = page.locator(selector)
        const name = `${selector}, contrast ${contrast}`
        await page.mouse.move(0, 0)
        const resting = await look(host, drawn)
        expect(resting, `${name}, at rest`).toMatchObject({ outline: 'none', line: 'none' })
        await host.hover()
        if (contrast === 'more') {
          await expect.poll(() => look(host, drawn), { message: name }).toMatchObject(expected)
          // With the focus the outline belongs to the ring, also under a pointer.
          const control = drawn === '' ? host : host.locator('input')
          await page.keyboard.press('Shift')
          await control.focus()
          const both = await look(host, drawn)
          await page.mouse.move(0, 0)
          const focused = await look(host, drawn)
          expect(both.outline, `${name}, with the focus`).toBe(focused.outline)
          await control.blur()
        } else if (!selector.startsWith('.toggle-button')) {
          expect(await look(host, drawn), `${name}: the color alone`).toMatchObject({
            outline: 'none',
          })
        }
      }
    }
  })
}

test('the picture of both sets shows on screens and leaves paper and contrast themes', async ({
  page,
}) => {
  await page.goto('/marke/farben')
  const pictures = page.locator('.contrast-panel')
  const figure = page.locator('main figure:has(.contrast-panel)')
  await expect(pictures).toHaveCount(2)
  await expect(figure).toHaveCount(1)
  for (const { media, forcedColors, shown } of [
    { media: 'screen', forcedColors: 'none', shown: true },
    { media: 'print', forcedColors: 'none', shown: false },
    { media: 'screen', forcedColors: 'active', shown: false },
  ] as const) {
    await page.emulateMedia({ media, forcedColors })
    await expect(figure, `${media}, contrast theme ${forcedColors}`).toBeVisible({ visible: shown })
  }
})

test('the picture stands both sets side by side at every width from 320 px on, below each other in a window narrower than 20 rem, always with whole words', async ({
  page,
}) => {
  await page.goto('/marke/farben')
  for (const [width, textSize] of [
    [320, 16],
    [360, 16],
    [768, 16],
    [1280, 16],
    [1440, 16],
    [320, 32],
    [414, 32],
    [640, 32],
    [1280, 32],
  ]) {
    await page.setViewportSize({ width, height: 900 })
    await setTextSize(page, textSize)
    const beside = width >= 20 * textSize
    const at = `${width} px, text of ${textSize} px`
    const found = await page.locator('.contrast-panel').evaluateAll((panels) =>
      panels.map((panel) => {
        const box = panel.getBoundingClientRect()
        const sides = [...panel.children].map((side) => side.getBoundingClientRect())
        const wide = [...panel.querySelectorAll('*')]
          .filter((element) => element.getBoundingClientRect().right > box.right + 0.5)
          .map((element) => element.className || element.localName)
        return {
          beside: sides.length === 2 && sides[0].right <= sides[1].left,
          equal: Math.abs(sides[0].width - sides[1].width) < 1,
          wide,
        }
      }),
    )
    expect(found, at).toEqual([
      { beside, equal: true, wide: [] },
      { beside, equal: true, wide: [] },
    ])
    // No word breaks between two letters: every one-word button is a line high.
    const lines = await page.locator('.contrast-panel .button-secondary').evaluateAll((buttons) =>
      buttons.map((button) => {
        const range = document.createRange()
        range.selectNodeContents(button)
        return new Set([...range.getClientRects()].map(({ top }) => Math.round(top))).size
      }),
    )
    expect(lines, `lines of „Abbrechen“ at ${at}`).toEqual([1, 1, 1, 1])
  }
})

test('the swatches of the table show the usual color and the one with more contrast, in every mode, on paper and in contrast themes', async ({
  page,
}) => {
  await page.goto('/marke/farben')
  const hex = (color: string): string =>
    `#${color
      .match(/\d+/g)!
      .slice(0, 3)
      .map((channel) => Number(channel).toString(16).padStart(2, '0'))
      .join('')}`
  for (const options of [
    { colorScheme: 'light', contrast: 'no-preference' },
    { colorScheme: 'dark', contrast: 'no-preference' },
    { colorScheme: 'light', contrast: 'more' },
    { colorScheme: 'dark', contrast: 'more' },
    { colorScheme: 'light', forcedColors: 'active' },
    { colorScheme: 'dark', forcedColors: 'active' },
    { colorScheme: 'light', media: 'print' },
  ] as const) {
    await page.emulateMedia({
      contrast: 'no-preference',
      forcedColors: 'none',
      media: 'screen',
      ...options,
    })
    const swatches = await page.locator('.contrast-table .role-swatch').evaluateAll((elements) =>
      elements.map((element) => ({
        role: /--dbf-color-role-([a-z-]+)/.exec(
          element.firstElementChild!.getAttribute('style')!,
        )![1],
        mode: element.classList.contains('role-swatch-dark') ? 'dark' : 'light',
        colors: [...element.children].map((half) => getComputedStyle(half).backgroundColor),
      })),
    )
    expect(swatches.length).toBeGreaterThan(20)
    for (const { role, mode, colors } of swatches) {
      expect(colors.map(hex), `${role} in ${mode} mode, ${JSON.stringify(options)}`).toEqual(
        [mode, `${mode}-more-contrast`].map((set) => roles[set][`color.role.${role}`]),
      )
    }
  }
})
