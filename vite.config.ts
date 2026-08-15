import { copyFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig, type Plugin, type ResolvedConfig } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * GitHub Pages serves this project from https://<user>.github.io/Sanjida-Portfolio/,
 * so every emitted asset URL needs that prefix. `BASE_PATH` lets a local build or a
 * different host (root domain, Netlify, …) override it without touching the code.
 */
const base = process.env.BASE_PATH ?? '/Sanjida-Portfolio/';

/**
 * GitHub Pages has no SPA rewrite rule: a hard refresh on /resume asks the server
 * for a file that does not exist. Pages serves 404.html for those, so shipping a
 * byte-identical copy of index.html under that name makes deep links boot the app,
 * and React Router then resolves the real route from the URL.
 */
function spaFallback(): Plugin {
  let config: ResolvedConfig;

  return {
    name: 'spa-404-fallback',
    apply: 'build',
    configResolved(resolved) {
      config = resolved;
    },
    closeBundle() {
      const outDir = resolve(config.root, config.build.outDir);
      copyFileSync(resolve(outDir, 'index.html'), resolve(outDir, '404.html'));
    },
  };
}

export default defineConfig({
  base,
  plugins: [react(), spaFallback()],
  server: {
    port: 5173,
    open: false,
  },
});
