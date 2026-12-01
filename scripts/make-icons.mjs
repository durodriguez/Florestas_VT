#!/usr/bin/env node
// Draws the tab icons of the site's tools into public/icons/, 192 px square:
// a flat gold shape on UVM green, edge to edge, in the style of the tree
// survey's icon (public/field/icon-192.png, drawn earlier; its tree is
// redrawn here as `tree` but not written over). The map, field guide and
// species pages show the UVM mark (public/uvm-mark.png) instead.
//
//   node scripts/make-icons.mjs
//
// Needs Playwright's Chromium, which the cloud sessions have installed; the
// PNGs are committed, so the build does not run this.

import { mkdirSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const G = '#154734', Y = '#ffd100';
const wrap = (inner) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 192 192"><rect width="192" height="192" fill="${G}"/>${inner}</svg>`;
export const ICONS = {
  // For comparison only: the survey's tree, redrawn.
  tree: wrap(`<circle cx="96" cy="84" r="58" fill="${Y}"/><rect x="89" y="136" width="14" height="30" fill="${Y}"/>`),
  // Steward console: a clipboard of check marks, the inventory's to-do lists.
  steward: wrap(`<rect x="44" y="34" width="104" height="132" rx="10" fill="${Y}"/>
    <rect x="72" y="24" width="48" height="24" rx="8" fill="${Y}" stroke="${G}" stroke-width="8"/>
    <path d="M62 82 l10 10 l18 -20 M62 124 l10 10 l18 -20" fill="none" stroke="${G}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M102 84 h28 M102 126 h28" stroke="${G}" stroke-width="10" stroke-linecap="round"/>`),
  // Positions: a map pin, where a tree really stands.
  positions: wrap(`<path d="M96 170 C96 170 42 108 42 78 A54 54 0 0 1 150 78 C150 108 96 170 96 170 Z" fill="${Y}"/>
    <circle cx="96" cy="78" r="21" fill="${G}"/>`),
  // Boundary tracer: an outline traced point by point.
  tracer: wrap(`<path d="M50 60 L118 36 L158 96 L120 156 L44 138 Z" fill="none" stroke="${Y}" stroke-width="16" stroke-linejoin="round"/>
    ${[[50, 60], [118, 36], [158, 96], [120, 156], [44, 138]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="17" fill="${Y}"/>`).join('')}`),
  // Image calibration: a crosshair, lining up aerial photos.
  imagery: wrap(`<circle cx="96" cy="96" r="50" fill="none" stroke="${Y}" stroke-width="14"/>
    <path d="M96 22 V70 M96 122 V170 M22 96 H70 M122 96 H170" stroke="${Y}" stroke-width="14" stroke-linecap="round"/>
    <circle cx="96" cy="96" r="10" fill="${Y}"/>`),
};

const WRITE = ['steward', 'positions', 'tracer', 'imagery'];

const { chromium } = createRequire(join(root, 'package.json'))('playwright');
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 192, height: 192 } });
mkdirSync(join(root, 'public', 'icons'), { recursive: true });
for (const name of WRITE) {
  await page.setContent(`<body style="margin:0">${ICONS[name].replace('<svg ', '<svg width="192" height="192" ')}</body>`);
  writeFileSync(join(root, 'public', 'icons', `${name}.png`), await page.screenshot({ clip: { x: 0, y: 0, width: 192, height: 192 } }));
  console.log(`public/icons/${name}.png`);
}
await browser.close();
