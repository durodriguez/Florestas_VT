import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
// @ts-expect-error -- plain .mjs module, intentionally untyped
import { RANGE_EDITS, applyRangeEdits } from '../scripts/fetch-ranges.mjs';

type Poly = number[][][];
type Range = { range: Poly[]; absent: Poly[]; note?: string; dropped?: number; clipped?: string[]; where: { states: { name: string }[] } };
const load = (file: string) => JSON.parse(readFileSync(file, 'utf8'));
const basemap = load('data/ranges/basemap.json') as { states: { name: string; polygons: Poly[] }[] };

/** Whether a point is inside a ring (even-odd). */
const inRing = (ring: number[][], x: number, y: number) => {
  let hit = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i]!; const [xj, yj] = ring[j]!;
    if ((yi! > y) !== (yj! > y) && x < ((xj! - xi!) * (y - yi!)) / (yj! - yi!) + xi!) hit = !hit;
  }
  return hit;
};
const inRange = (r: Range, x: number, y: number) => r.range.some((p) => inRing(p[0]!, x, y) && !p.slice(1).some((h) => inRing(h, x, y)));

describe("Corrections to Little's ranges (RANGE_EDITS)", () => {
  it('are applied to the stored files, with their note', () => {
    for (const name of Object.keys(RANGE_EDITS)) {
      const r = load(`data/ranges/${name.toLowerCase().replace(/\s+/g, '-')}.json`) as Range;
      expect(r.note, name).toBe(RANGE_EDITS[name].note);
    }
  });

  it('leave mockernut hickory out of Vermont and New Hampshire, and in Massachusetts', () => {
    const r = load('data/ranges/carya-tomentosa.json') as Range;
    expect(r.dropped).toBe(2);
    const names = r.where.states.map((s) => s.name);
    expect(names).not.toContain('Vermont');
    expect(names).not.toContain('New Hampshire');
    expect(names).toContain('Massachusetts');
    expect(inRange(r, -73.21, 44.48)).toBe(false); // Burlington
    expect(inRange(r, -72.4, 43.0)).toBe(false); // the Connecticut valley in Vermont
    expect(inRange(r, -72.6, 42.3)).toBe(true); // the same valley in Massachusetts
  });

  it('drop only whole areas inside a box, and clip at state lines', () => {
    const square = (x: number, y: number, d = 0.2): Poly => [[[x, y], [x + d, y], [x + d, y + d], [x, y + d], [x, y]]];
    const out = applyRangeEdits({ range: [square(-73.3, 44.4), square(-80, 40)], absent: [] }, { drop: [[-73.6, 44.2, -72.7, 44.7]], note: 'n' });
    expect(out.range).toHaveLength(1);
    expect(out.dropped).toBe(1);
    expect(out.note).toBe('n');
    // A square straddling the Vermont–Massachusetts line keeps only its Massachusetts half.
    const clipped = applyRangeEdits({ range: [square(-73.0, 42.5, 0.4)], absent: [] }, { clip: ['Vermont'], note: 'n' }, basemap);
    const ys = clipped.range.flatMap((p: Poly) => p[0]!.map((c) => c[1]!));
    expect(Math.max(...ys)).toBeLessThan(42.8);
    expect(() => applyRangeEdits({ range: [], absent: [] }, { clip: ['Nowhere'] }, basemap)).toThrow();
  });

  it('leave a range without an edit as it was', () => {
    const r = { range: [], absent: [] };
    expect(applyRangeEdits(r, undefined)).toBe(r);
  });
});
