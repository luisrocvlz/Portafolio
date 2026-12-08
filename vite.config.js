import { defineConfig, createServer } from 'vite';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('.', import.meta.url));

const APP_SHELL = '<div id="app"></div>';

/**
 * Prerender: writes the whole page into #app at build time (and in dev), so the content is
 * there before any script runs and the page is never blank when JavaScript fails or is off.
 * main.js then only wires the interactive parts.
 */
function prerenderPage() {
  let devServer = null;

  return {
    name: 'prerender-page',
    configureServer(server) {
      devServer = server;
    },
    async transformIndexHtml(html) {
      if (!html.includes(APP_SHELL)) return html;

      // In dev the running server loads the module; during the build a short-lived one does.
      const server = devServer ?? await createServer({
        configFile: false,
        root: ROOT,
        logLevel: 'error',
        appType: 'custom',
        server: { middlewareMode: true, hmr: false, watch: null },
        optimizeDeps: { noDiscovery: true, include: [] },
      });

      try {
        const { renderPage } = await server.ssrLoadModule('/src/render.js');
        return html.replace(APP_SHELL, `<div id="app">${renderPage()}</div>`);
      } finally {
        if (server !== devServer) await server.close();
      }
    },
  };
}

export default defineConfig({
  root: '.',
  publicDir: 'public',
  plugins: [prerenderPage()],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: resolve(ROOT, 'index.html'),
        notFound: resolve(ROOT, '404.html'),
      },
    },
  },
  server: {
    open: true,
  },
});
