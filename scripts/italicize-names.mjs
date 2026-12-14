#!/usr/bin/env node
// Scientific names in the prose files, written without italics.
//
//   npm run check:names            list them; exits non-zero if there are any
//   npm run check:names -- --write mark them in place (*Musa itinerans*)
//
// Names come from taxa.csv and data/sci-names.csv (scripts/lib/sci-names.mjs).
// A name the check does not know is not caught: add it to sci-names.csv
// (kind species or genus). A genus word that is part of a common or proper
// name, and so stays upright, goes there too, as kind common: "Magnolia
// scale", "Sequoia National Park".

import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import Papa from 'papaparse';

import { markNames, nameIndex, PROSE_COLUMNS, unmarkedNames } from './lib/sci-names.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const write = process.argv.includes('--write');
const read = (f) => readFileSync(join(root, 'data', f), 'utf8');
const rows = (f) => Papa.parse(read(f).trim(), { header: true, skipEmptyLines: true }).data;

const index = nameIndex(rows('taxa.csv'), rows('sci-names.csv'));
let found = 0;

for (const [file, columns] of Object.entries(PROSE_COLUMNS)) {
  const raw = read(file);
  const nl = raw.includes('\r\n') ? '\r\n' : '\n';
  const grid = Papa.parse(raw, { skipEmptyLines: false }).data;
  const head = grid[0];
  const cols = columns.map((c) => head.indexOf(c)).filter((i) => i >= 0);
  let changed = 0;
  for (const [r, row] of grid.entries()) {
    if (r === 0) continue;
    for (const c of cols) {
      const value = row[c] ?? '';
      const hits = unmarkedNames(value, index);
      if (!hits.length) continue;
      found += hits.length;
      if (!write) {
        for (const h of hits) console.log(`  ${file}:${r + 1} ${head[c]} (${row[0]})  ${h.text}  …${value.slice(Math.max(0, h.start - 30), h.start + h.text.length + 30)}…`);
      }
      row[c] = markNames(value, index);
      changed++;
    }
  }
  if (!write || !changed) continue;
  // Written back through the same parser, which round-trips these files
  // byte for byte; where it would not, only the changed cells are replaced.
  const out = Papa.unparse(grid, { newline: nl });
  if (Papa.unparse(Papa.parse(raw, { skipEmptyLines: false }).data, { newline: nl }) === raw) {
    writeFileSync(join(root, 'data', file), out);
  } else {
    const original = Papa.parse(raw, { skipEmptyLines: false }).data;
    let text = raw;
    for (const [r, row] of grid.entries()) {
      for (const c of cols) {
        const was = original[r]?.[c];
        if (was === undefined || was === row[c]) continue;
        const enc = (v) => v.replace(/"/g, '""');
        const before = text;
        text = text.replace(`,"${enc(was)}"`, `,"${enc(row[c])}"`);
        if (text === before) text = text.replace(`,${was},`, `,${row[c]},`);
        if (text === before) console.warn(`  could not write ${file}:${r + 1} ${head[c]}; mark it by hand`);
      }
    }
    writeFileSync(join(root, 'data', file), text);
  }
  console.log(`  ${file}: ${changed} cell(s) marked`);
}

if (write) process.exit(0);
if (!found) {
  console.log('\n  Every scientific name in the prose is marked for italics.\n');
  process.exit(0);
}
console.log(`\n${found} scientific name(s) without italics. Mark them as *Genus species*, or run`);
console.log('npm run check:names -- --write. A genus word that is part of a common name');
console.log('("Magnolia scale") goes in data/sci-names.csv as kind common.\n');
process.exit(1);
