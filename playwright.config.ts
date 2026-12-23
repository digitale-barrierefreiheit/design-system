/**
 * Playwright configuration: end-to-end tests of the built manual (docs/.vitepress/dist), served by
 * the VitePress preview server on port 4173.
 *
 * @module
 */
import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: 'tests/e2e',
  testMatch: '**/*.e2e.spec.ts',
  fullyParallel: true,
  // Many tests visit every page, and with each new page they take longer: on a busy computer more than the
  // 30 seconds that Playwright gives a test by itself.
  timeout: 60_000,
  reporter: [['list'], ['./tests/slow-tests.ts']],
  use: {
    baseURL: 'http://localhost:4173',
  },
  webServer: {
    command: 'npx vitepress preview docs --port 4173',
    url: 'http://localhost:4173',
    reuseExistingServer: false,
    timeout: 60_000,
  },
})
