/**
 * Vitest configuration: unit tests of the design tokens and scripts.
 *
 * @module
 */
import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    include: ['tests/unit/**/*.spec.ts'],
  },
})
