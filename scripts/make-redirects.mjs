#!/usr/bin/env node
// Writes forwarding pages for the site's old addresses around a build that
// lives one folder down (scripts/lib/redirects.mjs explains why).
//
//   node scripts/make-redirects.mjs <dist> <site base> <folder>
//   node scripts/make-redirects.mjs dist /Florestas_VT/ uvmtrees
//
// Run after `OUT_DIR=dist/uvmtrees BASE_PATH=/Florestas_VT/uvmtrees/ npm run
// build`, as the Pages deploy does (.github/workflows/deploy.yml).

import { existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, sep } from 'node:path';
import { redirectFiles } from './lib/redirects.mjs';

const [dist, site, app] = process.argv.slice(2);
if (!dist || !site?.startsWith('/') || !site.endsWith('/') || !app || app.includes('/')) {
  console.error('usage: node scripts/make-redirects.mjs <dist> </site/base/> <folder>');
  process.exit(1);
}
const appDir = join(dist, app);
if (!existsSync(join(appDir, 'index.html'))) {
  console.error(`${appDir}/index.html is missing: build into ${appDir} first.`);
  process.exit(1);
}

const pages = [];
const workers = [];
(function walk(dir) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, e.name);
    if (e.isDirectory()) walk(path);
    else if (e.name === 'index.html' || e.name === 'sw.js') {
      const rel = relative(appDir, dirname(path)).split(sep).join('/');
      (e.name === 'sw.js' ? workers : pages).push(rel ? `${rel}/` : '');
    }
  }
})(appDir);

const files = redirectFiles({ site, app, pages, workers });
for (const [rel, text] of files) {
  const out = join(dist, rel);
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, text);
}
console.log(`✓ ${files.size} forwarding files in ${dist}/ for ${site} → ${site}${app}/ (${workers.length} service worker(s) retired)`);
