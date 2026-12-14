import { describe, it, expect } from 'vitest';
// @ts-expect-error -- plain .mjs module, intentionally untyped
import { renderSpeciesPage, renderSpeciesIndex, SPECIES_CSS } from '../scripts/lib/species-pages.mjs';

const config = { siteName: 'UVM Trees', institution: 'University of Vermont', contactEmail: 'campustrees@uvm.edu' };

const taxon = (over: Record<string, unknown> = {}) => ({
  id: 'tilia-cordata',
  sci: 'Tilia cordata',
  common: 'Littleleaf linden',
  family: 'Malvaceae',
  type: 'deciduous-tree',
  origin: 'introduced',
  flowerColor: 'yellow',
  flowerMonths: [6, 7],
  fruitColor: '',
  fruitMonths: [],
  fallColor: 'yellow',
  matureHeightFt: 60,
  matureSpreadFt: null,
  bark: '',
  pests: '',
  soil: '',
  zones: '3-7',
  wikipedia: 'https://en.wikipedia.org/wiki/Tilia_cordata',
  description: 'Small neat heart-shaped leaves.',
  funFact: 'Linden honey is prized across Europe.',
  count: 1,
  ...over,
});

const page = (t = taxon(), over: Record<string, unknown> = {}) =>
  renderSpeciesPage(t, { photos: [], areas: [], base: '/', config, ...over });

describe('renderSpeciesPage', () => {
  it('shows the UVM mark as the tab icon, reached from one directory down', () => {
    expect(page()).toContain('<link rel="icon" type="image/png" href="../../uvm-mark.png">');
  });

  it('reaches the stylesheet from one directory down', () => {
    // The page is written to species/<id>/index.html and the stylesheet to
    // species/species.css, so exactly one ../ stands between them. Two 404s.
    expect(page()).toMatch(/href="\.\.\/species\.css\?v=[0-9a-f]{10}"/);
  });

  it('carries the species through to the title and the headings', () => {
    const html = page();
    expect(html).toContain('<title>Littleleaf linden (Tilia cordata) — UVM Trees</title>');
    expect(html).toContain('<h1>Littleleaf linden</h1>');
  });

  it('names an unnamed cross by its formula, not by the genus alone', () => {
    const html = page(taxon({ id: 'acer-griseum-x-maximowiczianum', sci: 'Acer griseum x maximowiczianum', genus: 'Acer', species: '' }));
    expect(html).toContain('<i>Acer griseum</i> &times; <i>maximowiczianum</i>');
  });

  it('shows only the facts that are recorded', () => {
    const html = page();
    expect(html).toContain('Mature height');
    expect(html).toContain('60 ft');
    // Nothing has been said about spread or bark, and an empty row reads as
    // though someone measured and found nothing.
    expect(html).not.toContain('Mature spread');
    expect(html).not.toContain('>Bark<');
  });

  it('writes month ranges rather than numbers', () => {
    expect(page()).toContain('Jun–Jul');
  });

  it('puts the fun fact first in Worth knowing', () => {
    const html = page();
    const box = html.slice(html.indexOf('<aside class="worth">'), html.indexOf('</aside>'));
    expect(box).toContain('<h2>Worth knowing</h2>');
    expect(box).toMatch(/<ul><li>Linden honey is prized across Europe\.<\/li>/);
  });

  it('leaves out Worth knowing when there is nothing to put in it', () => {
    expect(page(taxon({ funFact: '' }))).not.toContain('Worth knowing');
  });

  it('links to the trees on the map when some are mapped', () => {
    const html = page(taxon({ count: 3 }), { areas: ['Central Campus', 'Redstone Campus'] });
    expect(html).toContain('3 mapped on campus');
    expect(html).toContain('Central Campus, Redstone Campus');
    expect(html).toContain('href="/explorer/?taxon=tilia-cordata"');
  });

  it('says the list runs ahead rather than showing an empty section', () => {
    const html = page(taxon({ count: 0 }));
    expect(html).not.toContain('?taxon=');
    expect(html).toContain('None mapped yet');
  });

  it('shows campus photos with the accession they came from', () => {
    const html = page(taxon(), {
      photos: [{ id: 'UVM-0493', url: 'https://uvm.edu/photos/493.webp' }],
    });
    expect(html).toContain('src="https://uvm.edu/photos/493.webp"');
    expect(html).toContain('accession UVM-0493');
    expect(html).toContain('href="/explorer/?plant=UVM-0493"');
  });

  it('has the species search in the bar, with a magnifier for narrow screens', () => {
    const html = page();
    expect(html).toMatch(/<script src="\.\.\/search\.js\?v=[0-9a-f]{10}" defer><\/script>/);
    const bar = html.slice(html.indexOf('<header class="bar">'), html.indexOf('</header>'));
    expect(bar).toContain('id="species-q"');
    expect(bar.indexOf('id="species-q"')).toBeGreaterThan(bar.indexOf('All species'));
    expect(bar).toContain('class="search-open" aria-label="Search species"');
    expect(bar).toContain('class="search-close" aria-label="Close search"');
    expect(renderSpeciesIndex([taxon()], { base: '/', config })).toMatch(/<script src="search\.js\?v=[0-9a-f]{10}" defer><\/script>/);
  });

  it('puts Wikipedia in one row beside Show them on the map', () => {
    const html = page();
    expect(html).toMatch(/<p class="actions"><a class="btn" href="\/explorer\/\?taxon=tilia-cordata">Show them on the map<\/a>\s*<a class="btn" href="https:\/\/en\.wikipedia\.org\/wiki\/Tilia_cordata" rel="noopener">Wikipedia<\/a><\/p>/);
    // With nothing mapped there is no map button, and Wikipedia stands alone.
    expect(page(taxon({ count: 0 }))).toMatch(/<p class="actions"><a class="btn" href="https:\/\/en\.wikipedia[^"]*" rel="noopener">Wikipedia<\/a><\/p>/);
  });

  it('keeps campus photos out of the top of the page: all in On campus, newest first, above its button', () => {
    const html = page(taxon({ count: 2, matureSpreadFt: 40 }), {
      photos: [
        { id: 'UVM-0493', url: 'https://uvm.edu/photos/493.webp', taken: '2026-05-01' },
        { id: 'UVM-0494', url: 'https://uvm.edu/photos/494.webp', taken: '2026-09-01' },
      ],
    });
    const at = (s: string) => html.indexOf(s);
    // The illustration leads, in the band with the name; no campus photo there.
    const band = html.slice(at('<section class="hero">'), at('</section>'));
    expect(at('<section class="hero">')).toBeGreaterThan(-1);
    expect(band).toContain('class="plate"');
    expect(band).not.toContain('uvm.edu/photos');
    expect(at('class="lead"')).toBe(-1);
    expect(at('2 mapped on campus')).toBeGreaterThan(at('<h2>On campus</h2>'));
    expect(at('class="shots"')).toBeGreaterThan(at('2 mapped on campus'));
    expect(at('494.webp')).toBeGreaterThan(at('class="shots"'));
    expect(at('493.webp')).toBeGreaterThan(at('494.webp'));
    expect(at('Show them on the map')).toBeGreaterThan(at('class="shots"'));
    // Characteristics comes before On campus (since November 2026).
    expect(at('<h2>Characteristics</h2>')).toBeLessThan(at('<h2>On campus</h2>'));
    expect(at('<h2>Characteristics</h2>')).toBeGreaterThan(at('<h2>Where it grows wild</h2>'));
  });

  it('leads with the illustration from R2, in a card with the sizes, the description beside it', () => {
    const html = page(taxon({ matureHeightFt: 60, matureSpreadFt: 40 }));
    const band = html.slice(html.indexOf('<section class="hero">'), html.indexOf('</section>'));
    expect(html.indexOf('<h1>')).toBeLessThan(html.indexOf('<section class="hero">'));
    expect(band).toContain('<dt>Mature height</dt><dd>60 ft</dd>');
    expect(band).toContain('src="https://pub-343a19a2ab5a4b75a5b09e578c0d73fd.r2.dev/webp/tilia-cordata.webp"');
    // Until the WebP is uploaded, the full plate stands in.
    expect(band).toContain("this.src='https://pub-343a19a2ab5a4b75a5b09e578c0d73fd.r2.dev/tilia-cordata.png'");
    // A taxon with no plate uploaded yet hides it rather than show a broken image.
    expect(band).toContain("f.classList.add('plate--none')");
    expect(SPECIES_CSS).toContain('.plate--none { display: none; }');
    expect(band).not.toContain('<svg');
    // The description and Worth knowing follow the band.
    expect(band).toContain('class="hero-text"');
  });

  it('sets figures flush, so Know it by\'s tiles keep their full width', () => {
    // Dropped with the drawing's styles in December 2026, which gave every
    // figure the browser's 40 px side margins.
    expect(SPECIES_CSS).toMatch(/(^|\n)figure \{ margin: 0; \}/);
  });

  it('sets figures flush, so Know it by\'s tiles keep their full width', () => {
    // Dropped with the drawing's styles in December 2026, which gave every
    // figure the browser's 40 px side margins.
    expect(SPECIES_CSS).toMatch(/(^|\n)figure \{ margin: 0; \}/);
  });

  it('opens the whole illustration, lettering and all, full size on a tap', () => {
    const html = page(taxon({ matureHeightFt: 60, matureSpreadFt: 40 }));
    expect(html).toContain('class="shot-open plate-open"');
    expect(html).toContain('data-full="https://pub-343a19a2ab5a4b75a5b09e578c0d73fd.r2.dev/tilia-cordata.png"');
    // Every page has the illustration, so every page has the viewer.
    expect(html).toContain("box.className = 'lightbox'");
  });

  it('keeps Worth knowing to the species: no campus facts', () => {
    const html = page(taxon({ count: 1 }), { trees: [{ id: 'UVM-0001', lat: 44.478, lng: -73.199, dbh: 30, campus: 'Central Campus' }] });
    const worth = html.slice(html.indexOf('class="worth"'), html.indexOf('</aside>'));
    expect(worth).toContain('Linden honey');
    expect(worth).not.toContain('mapped on campus');
    expect(worth).not.toContain('largest trunk');
  });

  it('keeps the base path so the pages work under a project URL', () => {
    const html = page(taxon(), { base: '/Florestas_VT/' });
    expect(html).toContain('href="/Florestas_VT/"');
    expect(html).toContain('href="/Florestas_VT/species/"');
    // Still relative: the stylesheet sits beside the page either way.
    expect(html).toMatch(/href="\.\.\/species\.css\?v=[0-9a-f]{10}"/);
  });

  it('escapes text that came from the CSV', () => {
    const html = page(taxon({ common: 'Pear <script>', description: 'a & b' }));
    // The page's own inline script (the photo viewer) is the only <script>.
    expect(html.split('<script>').length).toBe(2);
    expect(html).not.toContain('Pear <script>');
    expect(html).toContain('Pear &lt;script&gt;');
    expect(html).toContain('a &amp; b');
  });

  it('leaves out Wikipedia when no article is recorded', () => {
    expect(page(taxon({ wikipedia: '' }))).not.toContain('Wikipedia');
  });
});

describe('renderSpeciesIndex', () => {
  it('reaches the stylesheet in its own directory', () => {
    // The index IS species/index.html, so no ../ at all.
    expect(renderSpeciesIndex([taxon()], { base: '/', config })).toMatch(/href="species\.css\?v=[0-9a-f]{10}"/);
  });

  it('sorts by common name and links to each page', () => {
    const html = renderSpeciesIndex(
      [taxon({ id: 'ulmus-americana', common: 'American elm', sci: 'Ulmus americana' }), taxon()],
      { base: '/', config },
    );
    expect(html.indexOf('American elm')).toBeLessThan(html.indexOf('Littleleaf linden'));
    expect(html).toContain('href="ulmus-americana/"');
    expect(html).toContain('href="tilia-cordata/"');
  });

  it('offers sorting by scientific name, hidden until its script runs', () => {
    const html = renderSpeciesIndex([taxon()], { base: '/', config });
    expect(html).toMatch(/<div class="sort"[^>]*hidden>/);
    expect(html).toContain('data-sort="scientific"');
    // Each row carries the name the script sorts it by.
    expect(html).toContain('data-sci="Tilia cordata"');
  });

  it('offers sorting by how many are mapped, each row carrying its count', () => {
    const html = renderSpeciesIndex([taxon()], { base: '/', config });
    expect(html).toContain('data-sort="count"');
    expect(html).toMatch(/data-count="\d+"/);
  });

  it('leaves out the "All species" link, which would lead back to itself', () => {
    expect(renderSpeciesIndex([taxon()], { base: '/', config })).not.toContain('All species');
    expect(page()).toContain('>All species</a>');
  });

  it('lists only species mapped on campus, and counts them', () => {
    const html = renderSpeciesIndex(
      [taxon(), taxon({ id: 'acer-nigrum', common: 'Black maple', sci: 'Acer nigrum', count: 0 })],
      { base: '/', config },
    );
    expect(html).toContain('1 species mapped on campus so far');
    expect(html).toContain('href="tilia-cordata/"');
    expect(html).not.toContain('Black maple');
  });

  it('with full, lists every taxon from beside /species/, kept out of search engines', () => {
    const html = renderSpeciesIndex(
      [taxon(), taxon({ id: 'acer-nigrum', common: 'Black maple', sci: 'Acer nigrum', count: 0 })],
      { base: '/', config, full: true },
    );
    expect(html).toContain('2 species in the list, 1 of them mapped on campus');
    expect(html).toContain('href="../species/acer-nigrum/"');
    expect(html).toContain('href="../species/tilia-cordata/"');
    expect(html).toContain('not mapped');
    expect(html).toContain('<meta name="robots" content="noindex">');
    expect(html).toMatch(/href="\.\.\/species\/species\.css\?v=/);
    expect(html).toMatch(/<script src="\.\.\/species\/search\.js\?v=/);
    // The public index never points to it.
    expect(renderSpeciesIndex([taxon()], { base: '/', config })).not.toContain('species_full');
  });
});

describe('Know it by, for a cultivar', () => {
  const shot = (name: string, inherited?: boolean) => ({
    title: `File:${name}.jpg`, page: `https://commons.wikimedia.org/wiki/File:${name}.jpg`,
    image: `https://upload.wikimedia.org/wikipedia/commons/thumb/a/ab/${name}.jpg/500px-${name}.jpg`,
    site: 'Wikimedia Commons', author: 'A. Photographer', license: 'CC BY 4.0', licenseUrl: '', ...(inherited ? { inherited } : {}),
  });
  const cultivar = taxon({ genus: 'Acer', species: 'platanoides', cultivar: 'Crimson King', family: 'Sapindaceae' });

  it('names the parts that are its species\' photos when it has some of its own', () => {
    const html = page(cultivar, { extras: { photos: { bark: shot('Bark', true), leaves: shot('Purple'), fruit: shot('Samaras', true) } } });
    expect(html).toContain('The bark and fruit shown are of <i>Acer platanoides</i>');
    expect(html).toContain('500px-Purple.jpg');
  });

  it('says all are its species\' when it has none of its own', () => {
    const html = page(cultivar, { extras: { photos: { inherited: true, bark: shot('Bark', true) } } });
    expect(html).toContain('Photos of <i>Acer platanoides</i>, the species this was selected from.');
  });
});

describe('Know it by, written tiles', () => {
  const shot = (name: string, inherited?: boolean) => ({
    title: `File:${name}.jpg`, page: `https://commons.wikimedia.org/wiki/File:${name}.jpg`,
    image: `https://upload.wikimedia.org/wikipedia/commons/thumb/a/ab/${name}.jpg/500px-${name}.jpg`,
    site: 'Wikimedia Commons', author: 'A. Photographer', license: 'CC BY 4.0', licenseUrl: '', ...(inherited ? { inherited } : {}),
  });
  const know = [
    { label: 'Buds', parts: ['buds'], text: 'Long, slim, pointed buds, like cigars.' },
    { label: 'Flowers and fruit', parts: ['flowers', 'fruit'], text: 'Flowers in spring; prickly husks in fall.' },
  ];

  it('shows the written labels and prose, with two photos side by side for a combined tile', () => {
    const html = page(taxon(), { extras: { know, photos: { bark: shot('Bark'), buds: shot('Bud'), flowers: shot('Flower'), fruit: shot('Husk') } } });
    const parts = html.slice(html.indexOf('<h2>Know it by</h2>'), html.indexOf('</section>', html.indexOf('<h2>Know it by</h2>')));
    expect(parts).toContain('<b>Buds.</b>');
    expect(parts).toContain('like cigars.');
    expect(parts).toContain('<div class="pair">');
    expect(parts).toContain('500px-Flower.jpg');
    expect(parts).toContain('500px-Husk.jpg');
    expect(html).toContain('Flowers and fruit, fruit: ');
    // Two written: the default bark tile fills in after them.
    expect(parts.indexOf('500px-Bark.jpg')).toBeGreaterThan(parts.indexOf('500px-Husk.jpg'));
  });

  it('on a cultivar, swaps a species tile for the default where the cultivar has its own photo of that part', () => {
    const cultivar = taxon({ genus: 'Acer', species: 'platanoides', cultivar: 'Crimson King', family: 'Sapindaceae' });
    const inherited = [{ label: 'Leaves', parts: ['leaves'], text: 'Milky sap in the stalk.', inherited: true }, { label: 'Buds', parts: ['buds'], text: 'Fat red buds.', inherited: true }];
    const html = page(cultivar, { extras: { know: inherited, photos: { leaves: shot('Purple'), buds: shot('Bud', true) } } });
    expect(html).not.toContain('Milky sap');
    expect(html).toContain('500px-Purple.jpg');
    expect(html).toContain('Fat red buds.');
    expect(html).toContain('The buds shown are of <i>Acer platanoides</i>');
  });
});

describe('Know it by: credits as notes, photos full size on a tap', () => {
  const shot = (name: string, author: string) => ({
    title: `File:${name}.jpg`, page: `https://commons.wikimedia.org/wiki/File:${name}.jpg`,
    image: `https://upload.wikimedia.org/wikipedia/commons/thumb/a/ab/${name}.jpg/500px-${name}.jpg`,
    site: 'Wikimedia Commons', author, license: 'CC BY 4.0', licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
  });
  const html = page(taxon(), { extras: { photos: { bark: shot('Bark', 'Ann Bark'), leaves: shot('Leaf', 'Lee Leaf') } } });
  const parts = html.slice(html.indexOf('<h2>Know it by</h2>'), html.indexOf('</section>', html.indexOf('<h2>Know it by</h2>')));

  it('keeps the credit out of the caption, as a numbered note', () => {
    const captions = [...parts.matchAll(/<figcaption>([\s\S]*?)<\/figcaption>/g)].map((m) => m[1]).join(' ');
    expect(captions).not.toContain('Ann Bark');
    expect(captions).not.toContain('CC BY');
    expect(parts).toContain('<b>Bark.</b><sup class="fn"><a href="#credit-1" id="credit-ref-1"');
    expect(parts).toContain('href="#credit-2"');
  });

  it('writes the credits out in full at the end, in order, linked back', () => {
    const credits = html.slice(html.indexOf('class="credits"'));
    expect(credits).toMatch(/<li id="credit-1">Bark: <a href="https:\/\/commons\.wikimedia\.org\/wiki\/File:Bark\.jpg" rel="noopener">Ann Bark<\/a>, <a href="https:\/\/creativecommons\.org\/licenses\/by\/4\.0\/" rel="noopener license">CC BY 4\.0<\/a>, Wikimedia Commons\./);
    expect(credits).toContain('<li id="credit-2">Leaves: ');
    expect(credits).toContain('href="#credit-ref-1"');
    expect(html.indexOf('class="credits"')).toBeGreaterThan(html.indexOf('class="sources"'));
  });

  it('opens each photo full size, the larger copy, with its credit', () => {
    expect(parts).toContain('class="shot-open"');
    expect(parts).toContain('data-full="https://upload.wikimedia.org/wikipedia/commons/thumb/a/ab/Bark.jpg/960px-Bark.jpg"');
    expect(parts).toContain('data-credit="Bark. Photo: Ann Bark, CC BY 4.0, Wikimedia Commons"');
    expect(html).toContain('btn.dataset.full');
  });

  it('has no notes without photos', () => {
    expect(page()).not.toContain('class="credits"');
  });
});

describe('credits at the end of the page', () => {
  it('credits only what a license requires: no Sources line, no habitat or drawing credit', () => {
    const html = page(taxon({ matureSpreadFt: 40 }), {
      extras: { habitat: { text: 'Woods.', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Tilia_cordata' }, facts: [{ text: 'A fact.', source: 'Some Book', url: 'https://example.org/book' }] },
    });
    expect(html).not.toContain('<b>Sources.</b>');
    expect(html).not.toContain('Some Book');
    expect(html).not.toContain('from the mature height and spread on file');
    expect(html).not.toContain('Map credit');
  });
});

describe('Worth knowing on a cultivar\'s page', () => {
  it('adds the species\' facts marked for it, under a line naming the species', () => {
    const cultivar = taxon({ genus: 'Tilia', species: 'cordata', cultivar: 'Greenspire' });
    const html = page(cultivar, { extras: { facts: [], speciesFacts: [{ text: 'National tree of the Czech Republic.' }] } });
    const worth = html.slice(html.indexOf('class="worth"'), html.indexOf('</aside>'));
    expect(worth).toContain('Linden honey');
    expect(worth).toMatch(/Of the species, <i>Tilia cordata<\/i>:<\/p><ul><li>National tree of the Czech Republic\.<\/li>/);
  });
});

describe('Where it grows wild', () => {
  const wild = (t = taxon(), over: Record<string, unknown> = {}) => {
    const html = page(t, over);
    const at = html.indexOf('<h2>Where it grows wild</h2>');
    return at < 0 ? '' : html.slice(at, html.indexOf('</section>', at));
  };

  it('shows Habitat and Distribution, as a field guide does, and not the soil and zones Characteristics already lists', () => {
    const section = wild(taxon({ soil: 'Moist, well-drained', zones: '3-7' }), {
      extras: { habitat: { text: 'Mixed broadleaf forests on fertile soils.', distribution: 'Wild across most of Europe.' } },
    });
    expect(section).toContain('<h3>Habitat</h3><p>Mixed broadleaf forests on fertile soils.</p>');
    expect(section).toContain('<h3>Distribution</h3><p>Wild across most of Europe.</p>');
    expect(section.indexOf('Habitat')).toBeLessThan(section.indexOf('Distribution'));
    expect(section).not.toContain('Soil:');
    expect(section).not.toContain('Hardiness zones');
  });

  it('shows Distribution alone for a garden hybrid with no wild habitat', () => {
    const section = wild(taxon(), { extras: { habitat: { text: '', distribution: 'A garden hybrid, not found wild.' } } });
    expect(section).toContain('<h3>Distribution</h3>');
    expect(section).not.toContain('<h3>Habitat</h3>');
  });
});

describe('Ecosystem connections', () => {
  const ecology = { summary: 'Bees work its flowers.', sections: [{ heading: 'Pollinators and insects', text: 'Mining bees visit.' }, { heading: 'Wildlife food', text: 'Squirrels eat the seeds.' }] };
  const section = (html: string) => {
    const at = html.indexOf('<h2>Ecosystem connections</h2>');
    return at < 0 ? '' : html.slice(at, html.indexOf('</section>', at));
  };

  it('sits between Where it grows wild and Characteristics: the summary, then a subhead and paragraph each', () => {
    const html = page(taxon(), { extras: { habitat: { text: 'Woods.', distribution: 'Europe.' }, ecology } });
    const at = (s: string) => html.indexOf(s);
    expect(at('<h2>Ecosystem connections</h2>')).toBeGreaterThan(at('<h2>Where it grows wild</h2>'));
    expect(at('<h2>Ecosystem connections</h2>')).toBeLessThan(at('<h2>Characteristics</h2>'));
    const eco = section(html);
    expect(eco).toContain('class="wild wild--text eco"');
    expect(eco).toMatch(/<div>\s*<p>Bees work its flowers\.<\/p>\s*<h3>Pollinators and insects<\/h3><p>Mining bees visit\.<\/p>\s*<h3>Wildlife food<\/h3>/);
  });

  it('says once that a cultivar\'s are its species\'', () => {
    const cultivar = taxon({ genus: 'Tilia', species: 'cordata', cultivar: 'Greenspire' });
    expect(section(page(cultivar, { extras: { ecology: { ...ecology, inherited: true } } }))).toContain('For <i>Tilia cordata</i>, the species this was selected from.');
    expect(section(page(taxon(), { extras: { ecology } }))).not.toContain('the species this was selected from');
  });

  it('is left out where none is written', () => {
    expect(page(taxon(), { extras: {} })).not.toContain('Ecosystem connections');
  });

  it('escapes text that came from the CSV', () => {
    expect(section(page(taxon(), { extras: { ecology: { summary: 'Ants & <aphids>', sections: [] } } }))).toContain('Ants &amp; &lt;aphids&gt;');
  });

  it('lists what the page draws on at the end, once each, with no marks in the text', () => {
    const a = { name: 'Fire Effects Information System', url: 'https://www.fs.usda.gov/database/feis/x.html' };
    const b = { name: 'Smith 2001, Ecology' };
    const c = { name: 'Morton Arboretum', url: 'https://mortonarb.org/x/' };
    const cited = {
      summary: 'Bees work its flowers.', summarySources: [a, b],
      sections: [{ heading: 'Pollinators and insects', text: 'Mining bees visit.', sources: [a] }, { heading: 'Wildlife food', text: 'Squirrels eat the seeds.', sources: [b, c] }],
    };
    const html = page(taxon(), { extras: { habitat: { text: 'Woods.', distribution: 'Europe.', sources: [c] }, facts: [{ text: 'Old.', sources: [{ name: 'Smith 2001, Ecology', url: 'https://doi.org/10.1/x' }] }], ecology: cited } });
    expect(section(html)).not.toContain('<sup');
    const list = html.slice(html.indexOf('<b>This page draws on</b>'));
    const names = [...list.matchAll(/<li>(?:<a href="([^"]+)" rel="noopener">)?([^<]+)/g)].map((m) => [m[2], m[1] ?? '']);
    // Alphabetical; a name met again is not repeated, and keeps the first link it was given.
    expect(names).toEqual([['Fire Effects Information System', 'https://www.fs.usda.gov/database/feis/x.html'], ['Morton Arboretum', 'https://mortonarb.org/x/'], ['Smith 2001, Ecology', 'https://doi.org/10.1/x']]);
    expect(list).toContain('About our sources');
  });

  it('has no list where nothing is drawn on', () => {
    expect(page(taxon(), { extras: { ecology } })).not.toContain('This page draws on');
  });
});

describe('Ecosystem connections, with photos', () => {
  const flickr = { site: 'Flickr', image: 'https://live.staticflickr.com/1/123_abc_z.jpg', page: 'https://www.flickr.com/photos/someone/123/', author: 'A. Person', license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0/' };
  const ecology = {
    summary: 'Bees work its flowers.',
    sections: [{ heading: 'Pollinators and insects', text: 'Mining bees visit.' }, { heading: 'Wildlife shelter', text: 'Owls roost.' }],
    photos: [{ ...flickr, heading: 'Pollinators and insects', side: 'right', caption: 'Rosy maple moth' }, { ...flickr, heading: 'Wildlife shelter', side: 'left', caption: 'Barred owl' }],
  };
  const know = { bark: { site: 'Wikimedia Commons', image: 'https://upload.wikimedia.org/x/500px-a.jpg', page: 'https://commons.wikimedia.org/wiki/File:a.jpg', author: 'B', license: 'CC0' } };

  it('floats each photo beside its paragraph, one right and one left, captioned with just its name', () => {
    const html = page(taxon(), { extras: { ecology } });
    const eco = html.slice(html.indexOf('<h2>Ecosystem connections</h2>'), html.indexOf('<h2>Characteristics</h2>'));
    expect(eco).toMatch(/<figure class="eco-photo eco-photo--right">[\s\S]*?<figcaption>Rosy maple moth<sup class="fn">[\s\S]*?<\/figure><h3>Pollinators and insects<\/h3>/);
    expect(eco).toMatch(/<figure class="eco-photo eco-photo--left">[\s\S]*?<\/figure><h3>Wildlife shelter<\/h3>/);
    expect(eco).toContain('data-full="https://live.staticflickr.com/1/123_abc_b.jpg"');
    expect(eco).toContain('data-credit="Rosy maple moth. Photo: A. Person, CC BY 2.0, Flickr"');
  });

  it('numbers its credits after Know it by\'s, lists them at the end, and can show them full size', () => {
    const html = page(taxon(), { extras: { photos: know, ecology } });
    const eco = html.slice(html.indexOf('<h2>Ecosystem connections</h2>'), html.indexOf('<h2>Characteristics</h2>'));
    expect(eco).toContain('id="credit-ref-2"');
    expect(eco).toContain('id="credit-ref-3"');
    expect(html).toMatch(/<li id="credit-2">Rosy maple moth: <a href="https:\/\/www\.flickr\.com\/photos\/someone\/123\/"/);
    expect(page(taxon(), { extras: { ecology } })).toContain("box.className = 'lightbox'");
  });
});
