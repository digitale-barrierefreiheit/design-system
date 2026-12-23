/**
 * Names the tests that have used more than half of their time at the end of a run. Online a test takes up to
 * twice as long as here (half of them 1.5 times, measured in December 2026): such a test runs into its limit
 * there, and nothing is published.
 *
 * @module
 */
import type { Reporter, TestCase, TestResult } from '@playwright/test/reporter'

/** Share of its limit above which a test is named. */
const SHARE = 1 / 2

/** The reporter; `playwright.config.ts` adds it to the usual list. */
export default class SlowTests implements Reporter {
  private readonly slow: string[] = []

  onTestEnd({ timeout, title, location }: TestCase, { duration }: TestResult): void {
    if (timeout === 0 || duration <= timeout * SHARE) return
    const file = location.file.replace(/^.*\/tests\//, 'tests/')
    this.slow.push(
      `    ${Math.round(duration / 1000)} s of ${timeout / 1000} s: ${file}:${location.line} › ${title}`,
    )
  }

  onEnd(): void {
    if (this.slow.length)
      console.log(['', '  More than half of their time have used:', ...this.slow].join('\n'))
  }
}
