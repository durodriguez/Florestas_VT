import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { existsSync, readFileSync } from 'node:fs';
import { defineConfig, type Plugin } from 'vite';

const __dirname = dirname(fileURLToPath(import.meta.url));

// Written by `npm run data`, which every build and dev run executes first.
// Falls back to a timestamp so a build without it still busts caches rather
// than silently serving stale data.
function dataVersion(): string {
  try {
    return readFileSync(resolve(__dirname, '.data-version'), 'utf8').trim();
  } catch {
    return String(Date.now());
  }
}

// The pages `npm run data` writes into public/ (the landing page at /, the
// species pages, About our sources) are folders with an index.html. The dev
// server serves public/ file by file, so it is told that a folder's address
// means its index.html, as GitHub Pages does.
function publicFolders(): Plugin {
  return {
    name: 'public-folder-index',
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        const url = req.url ?? '';
        const at = url.indexOf('?');
        const path = at < 0 ? url : url.slice(0, at);
        const query = at < 0 ? undefined : url.slice(at + 1);
        const base = server.config.base;
        if (path.endsWith('/') && path.startsWith(base)) {
          const rel = path.slice(base.length);
          if (existsSync(resolve(__dirname, 'public', rel, 'index.html'))) {
            req.url = `${path}index.html${query === undefined ? '' : `?${query}`}`;
          }
        }
        next();
      });
    },
  };
}

// `base` matters for GitHub Pages project sites, where the app is served from
// https://<org>.github.io/<repo>/ rather than the domain root. Set BASE_PATH in
// CI (see .github/workflows/deploy.yml) or leave it unset for a root deploy.
export default defineConfig({
  base: process.env.BASE_PATH ?? '/',
  plugins: [publicFolders()],
  define: {
    __DATA_VERSION__: JSON.stringify(dataVersion()),
  },
  build: {
    // The Pages deploy writes the site into dist/uvmtrees/ and puts
    // forwarding pages for the old addresses around it in dist/
    // (scripts/make-redirects.mjs). A plain build goes straight into dist/.
    outDir: process.env.OUT_DIR ?? 'dist',
    emptyOutDir: true,
    target: 'es2022',
    sourcemap: true,
    rollupOptions: {
      // Seven apps from one build: the public map at /explorer/, the field guide at
      // /fieldguide/, the steward console at /steward/, the field survey PWA
      // at /field/, the internal boundary tracer at /tracer/, the internal
      // position editor at /positions/, and the internal image calibration
      // tool at /imagery/. They share
      // the data pipeline and the deploy workflow.
      input: {
        main: resolve(__dirname, 'explorer/index.html'),
        field: resolve(__dirname, 'field/index.html'),
        tracer: resolve(__dirname, 'tracer/index.html'),
        positions: resolve(__dirname, 'positions/index.html'),
        imagery: resolve(__dirname, 'imagery/index.html'),
        fieldguide: resolve(__dirname, 'fieldguide/index.html'),
        steward: resolve(__dirname, 'steward/index.html'),
      },
    },
  },
  server: {
    port: 5173,
    open: true,
  },
});
