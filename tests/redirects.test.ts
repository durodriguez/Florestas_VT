import { describe, it, expect } from 'vitest';
// @ts-expect-error — plain .mjs, no type declarations
import { redirectFiles, movedPath, rootPage, forwardPage, notFoundPage } from '../scripts/lib/redirects.mjs';

/** Runs a page's inline script against a pretend address; returns where it sends the browser, or null. */
function follow(html: string, href: string): string | null {
  const script = html.match(/<script>([\s\S]*?)<\/script>/)?.[1] ?? '';
  const url = new URL(href, 'https://durodriguez.github.io');
  let went: string | null = null;
  const location = {
    pathname: url.pathname, search: url.search, hash: url.hash,
    replace: (to: string) => { went = to; },
  };
  new Function('location', 'URLSearchParams', script)(location, URLSearchParams);
  return went;
}

describe('forwarding pages for the old addresses', () => {
  const site = '/Florestas_VT/';
  const files: Map<string, string> = redirectFiles({
    site, app: 'uvmtrees',
    pages: ['', 'explorer/', 'fieldguide/', 'species/', 'species/acer-rubrum/', 'species_full/', 'field/'],
    workers: ['field/', 'positions/'],
  });

  it('writes one for every page that existed before, and none for the new ones', () => {
    expect([...files.keys()].sort()).toEqual([
      '404.html', 'field/index.html', 'field/sw.js', 'fieldguide/index.html', 'index.html',
      'positions/sw.js', 'species/acer-rubrum/index.html', 'species/index.html', 'species_full/index.html',
    ]);
  });

  it('keeps the query string and the # part', () => {
    const page = files.get('fieldguide/index.html')!;
    expect(follow(page, '/Florestas_VT/fieldguide/?tour=giants-of-the-green&stop=3#x'))
      .toBe('/Florestas_VT/uvmtrees/fieldguide/?tour=giants-of-the-green&stop=3#x');
    expect(page).toContain('<meta name="robots" content="noindex">');
    expect(page).toContain('<link rel="canonical" href="/Florestas_VT/uvmtrees/fieldguide/">');
    expect(page).toContain('<meta http-equiv="refresh" content="0; url=/Florestas_VT/uvmtrees/fieldguide/">');
  });

  it('sends a QR label (the old root with ?plant=) to the explorer, and a bare visit to the landing page', () => {
    const root = rootPage('/Florestas_VT/uvmtrees/');
    expect(follow(root, '/Florestas_VT/?plant=UVM-0058')).toBe('/Florestas_VT/uvmtrees/explorer/?plant=UVM-0058');
    expect(follow(root, '/Florestas_VT/?taxon=acer-rubrum')).toBe('/Florestas_VT/uvmtrees/explorer/?taxon=acer-rubrum');
    expect(follow(root, '/Florestas_VT/')).toBe('/Florestas_VT/uvmtrees/');
    expect(files.get('index.html')).toBe(root);
  });

  it('404: an old address goes under the prefix; one already under it says not found', () => {
    expect(movedPath('/Florestas_VT/species/nothing/', site, 'uvmtrees')).toBe('/Florestas_VT/uvmtrees/species/nothing/');
    expect(movedPath('/Florestas_VT/uvmtrees/nothing/', site, 'uvmtrees')).toBeNull();
    expect(movedPath('/Florestas_VT/UVMTrees/explorer/', site, 'uvmtrees')).toBe('/Florestas_VT/uvmtrees/explorer/');
    expect(movedPath('/elsewhere/', site, 'uvmtrees')).toBeNull();
    const page = notFoundPage(site, 'uvmtrees');
    expect(follow(page, '/Florestas_VT/about-sources/x?y=1#z')).toBe('/Florestas_VT/uvmtrees/about-sources/x?y=1#z');
    expect(follow(page, '/Florestas_VT/uvmtrees/x')).toBeNull();
    expect(page).toContain('href="/Florestas_VT/uvmtrees/"');
  });

  it('retires the old service workers and sends their windows on', () => {
    const sw = files.get('field/sw.js')!;
    expect(sw).toContain('self.registration.unregister()');
    expect(sw).toContain('"/Florestas_VT/uvmtrees/field/"');
  });

  it('escapes what it puts in HTML', () => {
    expect(forwardPage('/a/"b"/')).toContain('href="/a/&quot;b&quot;/"');
  });
});
