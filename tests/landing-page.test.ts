import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
// @ts-expect-error — plain .mjs, no type declarations
import { renderLandingPage, LANDING_PHOTOS } from '../scripts/lib/landing-page.mjs';

const config = { siteName: 'UVM Trees', institution: 'The University of Vermont', contactEmail: 'trees@example.edu' };
const html: string = renderLandingPage({
  counts: { plants: 2146, species: 129 },
  tours: [{ id: 'giants-of-the-green', name: 'Giants of the Green', stops: 10 }],
  base: '/Florestas_VT/uvmtrees/',
  config,
});

describe('the landing page', () => {
  it('has the title and the counts from the data', () => {
    expect(html).toContain('<h1>UVM Campus Trees</h1>');
    expect(html).toContain('<b>2,146</b><span>plants mapped</span>');
    expect(html).toContain('<b>129</b><span>species</span>');
    expect(html).toContain('<b class="inf">∞</b><span>value</span>');
    expect(html).not.toContain('campus areas');
  });

  it('links each tool relatively, so it works under any base', () => {
    for (const href of ['explorer/', 'fieldguide/', 'species/', 'fieldguide/?tab=walks', 'fieldguide/?walk=giants-of-the-green', 'about-sources/']) {
      expect(html).toContain(`href="${href}"`);
    }
    expect(html).toContain('<a href="fieldguide/?walk=giants-of-the-green">Giants of the Green</a>: 10 stops');
    expect(html).toContain('mailto:trees@example.edu');
  });

  it('shows campus photos that are in the repository, each linked to its species', () => {
    for (const p of LANDING_PHOTOS) {
      expect(readFileSync(`public/landing/${p.file}`).length).toBeGreaterThan(1000);
      expect(html).toContain(`href="species/${p.taxon}/"`);
    }
    for (const f of ['explorer.webp', 'fieldguide.webp', 'species.webp', 'walk.webp']) {
      expect(readFileSync(`public/landing/${f}`).length).toBeGreaterThan(1000);
    }
  });

  it('forwards a link to a tree (a QR label) to the explorer', () => {
    expect(html).toContain("location.replace('explorer/' + location.search + location.hash)");
  });
});
