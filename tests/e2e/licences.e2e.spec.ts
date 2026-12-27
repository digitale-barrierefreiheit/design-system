import { readFileSync } from 'node:fs'
import { expect, test } from '@playwright/test'

/** The list that the build writes beside the scripts of the manual, a part for each program of others in them. */
const LIST = new URL('../../docs/.vitepress/dist/licenses.txt', import.meta.url)

test('the page about licences leads to those of all programs that the manual holds', async ({
  page,
}) => {
  const list = readFileSync(LIST)
  const programs = list
    .toString('utf8')
    .split(/^## /m)
    .slice(1)
    .map((part) => ({ name: part.split(' - ')[0], part }))
  const names = programs.map(({ name }) => name)
  // The page names these five and says that all of them stand under the MIT licence, whose notice has to come along.
  const named = [
    '@vue/runtime-core',
    'vitepress',
    'tailwindcss',
    '@tiptap/core',
    'prosemirror-model',
  ]
  for (const name of named) expect(names).toContain(name)
  for (const { name, part } of programs) {
    expect(part.split('\n')[0], name).toMatch(/\(MIT\)$/)
    expect(part, name).toMatch(
      /Copyright \(c\)[\s\S]+Permission is hereby granted, free of charge/i,
    )
  }

  await page.goto('/lizenzen')
  const link = page.locator('main a[href$="/licenses.txt"]')
  const response = await page.request.get(
    await link.evaluate((anchor: HTMLAnchorElement) => anchor.href),
  )
  expect(response.ok()).toBe(true)
  // Every new version of a program changes the size a little; the page may be a tenth beside it.
  const [, said] = (await link.locator('.file-link-details').innerText()).match(/TXT, (\d+)\sKB/)!
  expect(Math.abs(Number(said) * 1024 - list.length)).toBeLessThan(list.length / 10)
})
