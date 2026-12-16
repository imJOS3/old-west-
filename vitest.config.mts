import { defineConfig } from 'vitest/config'
import { fileURLToPath } from 'node:url'

export default defineConfig({
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  test: {
    environment: 'node',
    include: ['src/**/*.test.ts'],
    // Playwright specs live in /e2e and run via `npm run test:e2e`.
    exclude: ['e2e/**', 'node_modules/**'],
  },
})
