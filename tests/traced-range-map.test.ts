import { describe, it, expect } from 'vitest';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
// @ts-expect-error -- plain .mjs module, intentionally untyped
import { SIZE, frameFor } from '../scripts/lib/europe-range-map.mjs';
// @ts-expect-error -- plain .mjs module, intentionally untyped
import { renderSpeciesPage } from '../scripts/lib/species-pages.mjs';

type Range = { species: string; source: string; figure: string; range: number[][][][]; absent: unknown[]; points: number[][] };
const dir = 'data/ranges/traced';
const range = (name: string): Range => JSON.parse(readFileSync(`${dir}/${name}.json`, 'utf8'));
const names = readdirSync(dir).filter((f) => f.endsWith('.json')).map((f) => f.replace(/\.json$/, ''));
const corners = (r: Range) => r.range.flatMap((poly) => poly[0]!);
/** Whether a point is inside any piece of the range (even-odd, outer rings only). */
const inside = (r: Range, [x, y]: [number, number]) => r.range.some((poly) => {
  const ring = poly[0]!;
  let hit = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i]!; const [xj, yj] = ring[j]!;
    if ((yi! > y) !== (yj! > y) && x < ((xj! - xi!) * (y - yi!)) / (yj! - yi!) + xi!) hit = !hit;
  }
  return hit;
});

describe('Traced range maps', () => {
  it('has common buckthorn, and nothing mapped elsewhere too', () => {
    expect(names).toContain('rhamnus-cathartica');
    for (const n of names) {
      expect(existsSync(`data/ranges/${n}.json`), n).toBe(false);
      expect(existsSync(`data/ranges/europe/${n}.json`), n).toBe(false);
      expect(existsSync(`data/ranges/asia/${n}.json`), n).toBe(false);
      const r = range(n);
      expect(r.source).toBe('traced');
      expect(r.figure, n).toBeTruthy();
      expect(r.range.length, n).toBeGreaterThan(0);
    }
  });

  it('fits every range inside its frame', () => {
    for (const n of names) {
      const r = range(n);
      const frame = frameFor(r);
      for (const [lng, lat] of corners(r)) {
        const [x, y] = frame.project(lng, lat);
        expect(x, n).toBeGreaterThan(0);
        expect(x, n).toBeLessThan(SIZE.width);
        expect(y, n).toBeGreaterThan(0);
        expect(y, n).toBeLessThan(SIZE.height);
      }
    }
  });

  it('keeps buckthorn to the limits Kurylo et al. give', () => {
    const r = range('rhamnus-cathartica');
    const lats = corners(r).map(([, lat]) => lat!);
    const lngs = corners(r).map(([lng]) => lng!);
    expect(Math.max(...lats)).toBeLessThan(62); // 61°40' in Scandinavia
    expect(Math.max(...lngs)).toBeLessThan(91); // the Ob and northwestern China
    expect(Math.min(...lats)).toBeGreaterThan(32); // the Atlas, northern Afghanistan
    // Sicily, central Ireland and the Moroccan mountains in; the islands the paper excludes out.
    for (const [place, p] of [['Sicily', [14.2, 37.5]], ['Ireland', [-7.8, 53.4]], ['Morocco', [-2.5, 33.8]], ['Moscow', [37.6, 55.8]]] as const) {
      expect(inside(r, p as [number, number]), place).toBe(true);
    }
    for (const [place, p] of [['Mallorca', [2.9, 39.6]], ['Corsica', [9.1, 42.2]], ['Sardinia', [9.0, 40.0]], ['Crete', [24.9, 35.2]], ['Cyprus', [33.0, 35.0]], ['Portugal', [-8.2, 40.0]]] as const) {
      expect(inside(r, p as [number, number]), place).toBe(false);
    }
  });

  it('credits the study on the page', () => {
    const r = range('rhamnus-cathartica');
    const html = renderSpeciesPage(
      { id: 'rhamnus-cathartica', sci: 'Rhamnus cathartica', common: 'Common buckthorn', genus: 'Rhamnus', species: 'cathartica', family: 'Rhamnaceae', type: 'shrub', origin: 'vermont-invasive', flowerMonths: [], fruitMonths: [], description: '', funFact: '' },
      { photos: [], areas: [], base: '/', config: { siteName: 'UVM Trees', institution: 'University of Vermont', contactEmail: 'campustrees@uvm.edu' }, range: r, maps: { range: { base: 'b.svg', lines: 'l.svg', fill: '<svg></svg>' } } },
    );
    expect(html).toContain('Traced for this site from Figure 1 of Kurylo');
    expect(html).toContain('10.3159/1095-5674(2007)134%5B420:RCNAND%5D2.0.CO;2');
    expect(html).not.toContain('Caudullo');
  });
});
