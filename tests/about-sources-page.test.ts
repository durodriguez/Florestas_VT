import { describe, it, expect } from 'vitest';
// @ts-expect-error — plain .mjs, no type declarations
import { renderAboutSourcesPage } from '../scripts/lib/about-sources-page.mjs';

describe('About our sources', () => {
  const html = renderAboutSourcesPage({ base: '/', config: { siteName: 'UVM Trees', contactEmail: 'trees@example.edu' } });
  it('says how the pages are written, what they draw on, and where to send a correction', () => {
    expect(html).toContain('<h1>About our sources</h1>');
    expect(html).toContain('checked claim by claim');
    expect(html).toContain('https://research.fs.usda.gov/silvics');
    expect(html).toContain('for a whole genus');
    expect(html).toContain('mailto:trees@example.edu');
  });
});
