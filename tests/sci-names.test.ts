import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import Papa from 'papaparse';
import { describe, expect, it } from 'vitest';
import {
  markNames, nameIndex, plainProse, proseHtml, PROSE_COLUMNS, unmarkedNames,
} from '../scripts/lib/sci-names.mjs';

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
const rows = (f: string) => Papa.parse<Record<string, string>>(readFileSync(join(__dirname, '..', 'data', f), 'utf8').trim(), { header: true, skipEmptyLines: true }).data;

const index = nameIndex(
  [{ genus: 'Musa', species: 'basjoo' }, { genus: 'Quercus', species: 'rubra' }, { genus: 'Cornus', species: 'kousa' }, { genus: 'Magnolia', species: 'sp.' }],
  [
    { name: 'Musa itinerans', kind: 'species' },
    { name: 'Quercus schuettei', kind: 'species' },
    { name: 'Syringa reticulata', kind: 'species' },
    { name: 'Andrena', kind: 'genus' },
    { name: 'Magnolia scale', kind: 'common' },
  ],
);

describe('proseHtml and plainProse', () => {
  it('renders *marked* names in italics, after escaping', () => {
    expect(proseHtml('the wild banana *Musa itinerans* & <b>', esc)).toBe('the wild banana <i>Musa itinerans</i> &amp; &lt;b&gt;');
  });
  it('strips the markup for alt text and meta descriptions', () => {
    expect(plainProse('mining bees (*Andrena*)')).toBe('mining bees (Andrena)');
  });
});

describe('unmarkedNames', () => {
  it('finds the two names on the Japanese banana page that started this', () => {
    const text = 'In Xishuangbanna the wild banana Musa itinerans is pollinated by bats; Musa acuminata is not on file.';
    expect(unmarkedNames(text, index).map((n) => n.text)).toEqual(['Musa itinerans', 'Musa']);
  });
  it('finds a genus alone, a hybrid and an abbreviation', () => {
    const text = 'Mining bees (Andrena) visit; Quercus × schuettei is a hybrid; C. kousa flowers late.';
    expect(unmarkedNames(text, index).map((n) => n.text)).toEqual(['Andrena', 'Quercus × schuettei', 'C. kousa']);
  });
  it('passes marked names and common names that begin with a genus', () => {
    expect(unmarkedNames('*Musa itinerans* and Magnolia scale, an insect.', index)).toEqual([]);
  });
  it('leaves English words that only look like a genus mid-word alone', () => {
    expect(unmarkedNames('Musashi and Andrenas are not names.', index)).toEqual([]);
  });
});

describe('markNames', () => {
  it('marks the Latin and leaves the hybrid sign and rank upright', () => {
    expect(markNames('Quercus × schuettei and Syringa reticulata subsp. pekinensis', index))
      .toBe('*Quercus* × *schuettei* and *Syringa reticulata* subsp. *pekinensis*');
  });
  it('marks a binomial whole and a genus alone', () => {
    expect(markNames('Musa itinerans and Andrena bees', index)).toBe('*Musa itinerans* and *Andrena* bees');
  });
  it('does not mark twice', () => {
    expect(markNames('*Musa itinerans*', index)).toBe('*Musa itinerans*');
  });
});

describe('the prose files', () => {
  // The check that keeps the fault from coming back: every scientific name
  // the site knows of, in every prose column a page shows, is marked for
  // italics. To fix a failure, run `npm run check:names -- --write`; for a
  // genus word that is part of a common name, add a "common" row to
  // data/sci-names.csv.
  const all = nameIndex(rows('taxa.csv'), rows('sci-names.csv'));
  for (const [file, columns] of Object.entries(PROSE_COLUMNS)) {
    it(`${file} writes every scientific name in italics`, () => {
      const missed = rows(file).flatMap((r) => columns.flatMap((c) =>
        unmarkedNames(r[c] ?? '', all).map((n) => `${r.taxon_id ?? r.tour_id ?? ''} ${c}: ${n.text}`)));
      expect(missed).toEqual([]);
    });
  }
});
