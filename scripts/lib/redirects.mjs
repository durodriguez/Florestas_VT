/**
 * Forwarding pages for the site's old addresses (December 2026).
 *
 * Until December 2026 the site lived at the top of the Pages project
 * (/Florestas_VT/): the map at /, the field guide at /fieldguide/, the species
 * pages at /species/<id>/ and so on. It now lives one folder down, under
 * /Florestas_VT/uvmtrees/, with a landing page at the top and the map at
 * /uvmtrees/explorer/. GitHub Pages cannot send real redirects, so every old
 * page is replaced by a small page that forwards to its new address, keeping
 * the query string and the # part (a tree, a tour stop, a filter).
 *
 * - The old root forwards a bare visit to the landing page, and anything with
 *   a query (?plant=UVM-0058, which is what the QR labels encode) or a # part
 *   to the explorer. Keep it for as long as any label might be scanned.
 * - Every other page the new build has, at its old address without the
 *   prefix, forwards to the same page under it.
 * - 404.html catches anything else: an old address with no page of its own
 *   goes to the same path under the prefix, which either exists or says so.
 * - The field survey app and the positions tool installed service workers
 *   scoped to their old folders. Their old sw.js is replaced by one that
 *   unregisters itself and sends any open window to the new address.
 *
 * Each forwarding page also carries a meta refresh and a plain link, for a
 * browser without script, and noindex with a canonical link to the new
 * address, so search engines move over.
 */

/** HTML-escape, for attribute values and text. */
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** The page that forwards to `target` (an absolute path), keeping ?query and #hash. */
export function forwardPage(target) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>UVM Trees has moved</title>
<meta name="robots" content="noindex">
<link rel="canonical" href="${esc(target)}">
<script>location.replace(${JSON.stringify(target)} + location.search + location.hash);</script>
<meta http-equiv="refresh" content="0; url=${esc(target)}">
</head>
<body>
<p>This page has moved to <a href="${esc(target)}">${esc(target)}</a>.</p>
</body>
</html>
`;
}

/** The old root: a bare visit to the landing page, a link to a tree (QR labels) to the explorer. */
export function rootPage(newBase) {
  const landing = newBase;
  const explorer = `${newBase}explorer/`;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>UVM Trees has moved</title>
<meta name="robots" content="noindex">
<link rel="canonical" href="${esc(landing)}">
<script>
  // ?plant=UVM-0058 is what the QR labels encode: it opens that tree on the map.
  location.replace(location.search || location.hash
    ? ${JSON.stringify(explorer)} + location.search + location.hash
    : ${JSON.stringify(landing)});
</script>
<meta http-equiv="refresh" content="0; url=${esc(landing)}">
</head>
<body>
<p>UVM Trees has moved to <a href="${esc(landing)}">${esc(landing)}</a>.</p>
</body>
</html>
`;
}

/**
 * Where 404.html sends a path, or null to show "not found". `site` is the
 * Pages project's base (/Florestas_VT/), `app` the folder under it (uvmtrees).
 * Shared by the page's script (as source text) and the tests.
 */
export function movedPath(pathname, site, app) {
  if (!pathname.startsWith(site)) return null;
  const rest = pathname.slice(site.length);
  const first = rest.split('/')[0];
  if (first === app) return null;
  // /UVMTrees/explorer/: the folder in other letters is the same folder.
  if (first.toLowerCase() === app) return site + app + rest.slice(first.length);
  return `${site}${app}/${rest}`;
}

export function notFoundPage(site, app) {
  const home = `${site}${app}/`;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Page not found: UVM Trees</title>
<meta name="robots" content="noindex">
<script>
  ${movedPath.toString()}
  (function () {
    var to = movedPath(location.pathname, ${JSON.stringify(site)}, ${JSON.stringify(app)});
    if (to) location.replace(to + location.search + location.hash);
  })();
</script>
<style>
  body { font: 17px/1.5 system-ui, sans-serif; max-width: 36em; margin: 15vh auto; padding: 0 20px; color: #1f2a24; }
  a { color: #154734; }
</style>
</head>
<body>
<h1>Page not found</h1>
<p>There is no page at this address. Try the <a href="${esc(home)}">UVM Trees home page</a>.</p>
</body>
</html>
`;
}

/** The old service worker's replacement: unregister, and send open windows to the new address. */
export function retiringWorker(oldScope, newScope) {
  return `// This app moved from ${oldScope} to ${newScope} (December 2026). This worker
// replaces the old one: it removes itself and sends any open window on. The
// app's saved data is kept by the browser per site, not per folder, so
// nothing saved is lost.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    await self.registration.unregister();
    const windows = await self.clients.matchAll({ type: 'window' });
    for (const w of windows) {
      const url = new URL(w.url);
      if (url.pathname.startsWith(${JSON.stringify(oldScope)})) {
        w.navigate(${JSON.stringify(newScope)} + url.pathname.slice(${oldScope.length}) + url.search + url.hash);
      }
    }
  })());
});
`;
}

/**
 * Every file to write around the new build. `pages` are the folders of the
 * new build that hold an index.html ('' for the landing page, 'fieldguide/',
 * 'species/acer-rubrum/'); `workers` the folders that have a sw.js.
 *
 * @returns {Map<string, string>} path relative to dist/ → contents
 */
export function redirectFiles({ site, app, pages, workers = [] }) {
  const newBase = `${site}${app}/`;
  const files = new Map();
  files.set('index.html', rootPage(newBase));
  files.set('404.html', notFoundPage(site, app));
  for (const dir of pages) {
    // The landing page and the explorer are new: no old page had their address.
    if (dir === '' || dir === 'explorer/' || dir.startsWith('explorer/')) continue;
    files.set(`${dir}index.html`, forwardPage(newBase + dir));
  }
  for (const dir of workers) files.set(`${dir}sw.js`, retiringWorker(site + dir, newBase + dir));
  return files;
}
