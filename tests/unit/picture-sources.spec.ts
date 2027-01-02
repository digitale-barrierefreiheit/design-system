/**
 * The rewrite of media queries for a chosen mode (D-064, docs/.vitepress/theme/picture-sources.ts):
 * a source of a picture answers on screens as the device would if it were set like the choice,
 * and on paper as if it were light; queries the rewrite cannot read stay as they are.
 *
 * @module
 */
import { describe, expect, it } from 'vitest'
import { adaptMediaQuery } from '../../docs/.vitepress/theme/picture-sources'

describe('adaptMediaQuery', () => {
  it('turns a dark query into a screen query for „Dunkel“ and removes it for „Hell“', () => {
    expect(adaptMediaQuery('(prefers-color-scheme: dark)', 'dark')).toBe('screen')
    expect(adaptMediaQuery('screen and (prefers-color-scheme: dark)', 'dark')).toBe('screen')
    expect(adaptMediaQuery('only screen and (prefers-color-scheme: dark)', 'dark')).toBe('screen')
    expect(adaptMediaQuery('(prefers-color-scheme: dark)', 'light')).toBe('not all')
    expect(adaptMediaQuery('screen and (prefers-color-scheme: dark)', 'light')).toBe('not all')
  })

  it('keeps a light query for paper, which is always light', () => {
    expect(adaptMediaQuery('(prefers-color-scheme: light)', 'light')).toBe('all')
    expect(adaptMediaQuery('(prefers-color-scheme: light)', 'dark')).toBe('print')
    expect(adaptMediaQuery('screen and (prefers-color-scheme: light)', 'light')).toBe('screen')
    expect(adaptMediaQuery('screen and (prefers-color-scheme: light)', 'dark')).toBe('not all')
    expect(adaptMediaQuery('print and (prefers-color-scheme: dark)', 'dark')).toBe('not all')
  })

  it('keeps the other conditions of a query', () => {
    expect(adaptMediaQuery('(prefers-color-scheme: dark) and (min-width: 40rem)', 'dark')).toBe(
      'screen and (min-width: 40rem)',
    )
    expect(adaptMediaQuery('(min-width: 40rem) and (prefers-color-scheme: light)', 'light')).toBe(
      '(min-width: 40rem)',
    )
    expect(adaptMediaQuery('(prefers-color-scheme: light) and (min-width: 40rem)', 'dark')).toBe(
      'print and (min-width: 40rem)',
    )
  })

  it('reads every query of a list and tolerates spacing and capitals', () => {
    expect(adaptMediaQuery('(prefers-color-scheme:dark), (min-width: 90rem)', 'light')).toBe(
      '(min-width: 90rem)',
    )
    expect(adaptMediaQuery('SCREEN AND ( Prefers-Color-Scheme : Dark )', 'dark')).toBe('screen')
  })

  it('leaves queries it cannot read as they are', () => {
    expect(adaptMediaQuery('(min-width: 40rem)', 'dark')).toBe('(min-width: 40rem)')
    expect(adaptMediaQuery('not all and (prefers-color-scheme: dark)', 'dark')).toBe(
      'not all and (prefers-color-scheme: dark)',
    )
    expect(adaptMediaQuery('(prefers-color-scheme: dark) or (min-width: 40rem)', 'light')).toBe(
      '(prefers-color-scheme: dark) or (min-width: 40rem)',
    )
  })

  it('stands alone, so that the head of every page can carry it as text', () => {
    const copy = new Function(`return ${adaptMediaQuery.toString()}`)() as typeof adaptMediaQuery
    expect(copy('(prefers-color-scheme: dark)', 'dark')).toBe('screen')
  })
})
