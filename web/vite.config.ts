/// <reference types="vitest/config" />
import { copyFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages has no SPA fallback: serving index.html as 404.html lets
// deep links such as /trips/manali-snow-camp load the app.
function spaFallback(): Plugin {
  let outDir = 'dist'
  return {
    name: 'spa-fallback-404',
    apply: 'build',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir)
    },
    closeBundle() {
      copyFileSync(resolve(outDir, 'index.html'), resolve(outDir, '404.html'))
    },
  }
}

// Served at the domain root. If it moves to a sub-path, set `base` here and
// `basename` in src/router.tsx together.
export default defineConfig({
  base: '/',
  cacheDir: 'node_modules/.vite',
  plugins: [react(), spaFallback()],
  test: {
    environment: 'jsdom',
    // Keep Vitest's module cache inside this app, not a parent workspace.
    fsModuleCachePath: 'node_modules/.vitest-cache',
    setupFiles: ['./src/test/setup.ts'],
    css: { modules: { classNameStrategy: 'non-scoped' } },
  },
})
