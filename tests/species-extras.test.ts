import { readFileSync } from 'node:fs';
import { describe, it, expect } from 'vitest';
import Papa from 'papaparse';
import { yearSummary as tsSummary, yearTable as tsTable } from '../src/fieldguide/year';
import type { Taxon } from '../src/types';
// @ts-expect-error -- plain .mjs module, intentionally untyped
import { yearSummary as mjsSummary, yearTable as mjsTable } from '../scripts/lib/year.mjs';
// @ts-expect-error -- plain .mjs module, intentionally untyped
import { BURLINGTON, SIZE, describeRange, inRange, project, rangeTouches, whereIn } from '../scripts/lib/range-map.mjs';
// @ts-expect-error -- plain .mjs module, intentionally untyped
import { CROWN_FORMS, crownForm, scaleFor, treeDrawing } from '../scripts/lib/tree-drawing.mjs';
// @ts-expect-error -- plain .mjs module, intentionally untyped
import { pairSources, sourceLinks, speciesExtras, staleGaps } from '../scripts/lib/species-extras.mjs';
// @ts-expect-error -- plain .mjs module, intentionally untyped
import { campusFrame, campusSvg } from '../scripts/lib/campus-map.mjs';
// @ts-expect-error -- plain .mjs module, intentionally untyped
import { whereSentence } from '../scripts/lib/species-pages.mjs';

const rows = Papa.parse<Record<string, string>>(readFileSync('data/taxa.csv', 'utf8'), { header: true, skipEmptyLines: true }).data;
const months = (v: string) => (v ?? '').split(/[,;\s]+/).filter(Boolean).map(Number).filter((m) => m >= 1 && m <= 12);
const token = (v: string) => (v ?? '').trim().toLowerCase().replace(/\s+/g, '-');
/** taxa.csv's rows as the calendar the year table reads, as build.mjs makes them. */
const calendars = rows.map((r) => ({
  id: r.taxon_id!, type: r.plant_type!, family: r.family!,
  flowerColor: token(r.flower_color!), flowerMonths: months(r.flower_months!),
  fruitColor: token(r.fruit_color!), fruitMonths: months(r.fruit_months!), leafColor: token(r.leaf_color!), fallColor: token(r.fall_color!),
}));

const range = (name: string) => JSON.parse(readFileSync(`data/ranges/${name}.json`, 'utf8'));
const basemap = JSON.parse(readFileSync('data/ranges/basemap.json', 'utf8'));
const vermont = basemap.states.find((s: { name: string }) => s.name === 'Vermont').polygons;

describe('the year on a species page', () => {
  it('is the field guide\'s year, for every species in taxa.csv', () => {
    // year.mjs is a copy of src/fieldguide/year.ts; this is what keeps it one.
    for (const t of calendars) {
      expect(mjsTable(t), t.id).toEqual(tsTable(t as unknown as Taxon));
      expect(mjsSummary(t), t.id).toBe(tsSummary(t as unknown as Taxon));
    }
  });
});

describe('native range maps', () => {
  it('puts Burlington inside red maple\'s range and outside baldcypress\'s', () => {
    expect(inRange(range('acer-rubrum'), BURLINGTON.lat, BURLINGTON.lng)).toBe(true);
    expect(inRange(range('taxodium-distichum'), BURLINGTON.lat, BURLINGTON.lng)).toBe(false);
  });

  it('tells the main body of a range from a patch Little drew apart from it', () => {
    const at = (name: string) => whereIn(range(name), BURLINGTON.lat, BURLINGTON.lng);
    expect(at('acer-rubrum')).toBe('main');
    expect(at('pinus-rigida')).toBe('outlier');
    expect(at('taxodium-distichum')).toBeNull();
  });

  it('describes a range by the states it covers', () => {
    expect(describeRange(range('acer-rubrum').where)).toBe('Grows wild in 32 states, from Maine west to Minnesota and south to Florida and Texas, reaching north into Canada.');
    // A range lying east to west, by its ends.
    expect(describeRange(range('picea-glauca').where)).toBe('Grows wild in 9 states, from Maine west to Montana, reaching north into Canada.');
    // A few states, named outright, west to east.
    expect(describeRange({ states: [{ name: 'Georgia', lat: 33, lng: -83, n: 9 }, { name: 'Alabama', lat: 33, lng: -87, n: 9 }] })).toBe('Grows wild in 2 states: Alabama and Georgia.');
    expect(describeRange({ states: [] })).toBe('');
  });

  it('knows a range that reaches only the south of Vermont', () => {
    const dogwood = range('cornus-florida');
    expect(inRange(dogwood, BURLINGTON.lat, BURLINGTON.lng)).toBe(false);
    expect(rangeTouches(dogwood, vermont)).toBe(true);
    expect(rangeTouches(range('taxodium-distichum'), vermont)).toBe(false);
  });

  it('draws Burlington in the top right of the map', () => {
    const [x, y] = project(BURLINGTON.lng, BURLINGTON.lat);
    expect(x).toBeGreaterThan(SIZE.width * 0.7);
    expect(x).toBeLessThan(SIZE.width);
    expect(y).toBeGreaterThan(0);
    expect(y).toBeLessThan(SIZE.height * 0.4);
  });

  it('has a map for every Vermont-native tree species in taxa.csv', () => {
    const natives = rows.filter((r) => r.origin === 'vermont-native' && /tree$/.test(r.plant_type!) && r.species && !r.cultivar && !r.infraspecific && !r.species.startsWith('x '));
    const missing = natives.map((r) => `${r.genus} ${r.species}`.toLowerCase().replace(/\s+/g, '-'))
      .filter((file) => { try { range(file); return false; } catch { return true; } });
    // Amelanchier laevis and Crataegus crus-galli are not in Little's atlas.
    expect(missing.sort()).toEqual(['amelanchier-laevis', 'crataegus-crus-galli']);
  });
});

describe('the drawing of a plant at maturity', () => {
  const tree = { id: 'acer-rubrum', common: 'Red maple', family: 'Sapindaceae', type: 'deciduous-tree', matureHeightFt: 60, matureSpreadFt: 40 };

  it('is the same on every build', () => {
    expect(treeDrawing(tree)).toBe(treeDrawing(tree));
    expect(treeDrawing(tree)).not.toBe(treeDrawing({ ...tree, id: 'acer-saccharum' }));
  });

  it('draws every tree at the same scale, so a taller tree has a taller frame', () => {
    const height = (svg: string) => Number(/viewBox="0 0 \d+ (\d+)"/.exec(svg)![1]);
    expect(height(treeDrawing({ ...tree, matureHeightFt: 25 }))).toBeLessThan(height(treeDrawing(tree)));
    expect(treeDrawing(tree)).toContain('60 ft tall and 40 ft wide');
  });

  it('draws anything with a height and a spread on file, or a stand-in size', () => {
    for (const type of ['shrub', 'perennial', 'grass', 'vine']) expect(treeDrawing({ ...tree, type })).toContain('<svg');
    expect(treeDrawing({ ...tree, matureSpreadFt: null })).toBe('');
    const genus = { ...tree, id: 'acer-sp', common: 'Maple', matureHeightFt: null, matureSpreadFt: null };
    expect(treeDrawing(genus)).toBe('');
    expect(treeDrawing(genus, { typical: { heightFt: 48, spreadFt: 33, of: 30 } })).toContain('a typical maple at maturity, about 48 ft tall');
  });

  it('draws a plant under 16 ft that is not a tree closer, and the person with it', () => {
    const fern = { id: 'adiantum-pedatum', common: 'Northern maidenhair fern', family: 'Pteridaceae', type: 'perennial', matureHeightFt: 2, matureSpreadFt: 2 };
    expect(scaleFor(2, false)).toEqual({ px: 17, frameFt: 8, step: 2 });
    expect(scaleFor(12, false).frameFt).toBe(16);
    expect(scaleFor(12, true)).toEqual({ px: 3.4, frameFt: 40, step: 20 });
    expect(scaleFor(30, false)).toEqual(scaleFor(30, true));
    expect(treeDrawing(fern)).toContain('>8 ft</text>');
    expect(treeDrawing(fern)).toMatch(/class="td-person" transform="matrix\(5\.0 /);
    expect(treeDrawing(tree)).toContain('<g class="td-person"><circle');
  });

  it('gives each kind of plant its own form', () => {
    expect(crownForm({ type: 'shrub', family: 'Oleaceae' })).toBe('mounded');
    expect(crownForm({ type: 'shrub', family: 'Fabaceae', crownForm: 'vase' })).toBe('vase');
    expect(crownForm({ type: 'perennial', family: 'Dryopteridaceae' })).toBe('fronds');
    expect(crownForm({ type: 'perennial', family: 'Musaceae' })).toBe('paddle');
    expect(crownForm({ type: 'perennial', family: 'Iridaceae' })).toBe('sword');
    expect(crownForm({ type: 'grass', family: 'Poaceae' })).toBe('fountain');
    expect(crownForm({ type: 'vine', family: 'Vitaceae' })).toBe('climbing');
    // A tree cannot take a fern's form from crown-forms.csv.
    expect(crownForm({ type: 'deciduous-tree', family: 'Sapindaceae', crownForm: 'fronds' })).toBe('oval');
    const vine = { id: 'hedera-helix', common: 'English ivy', family: 'Araliaceae', type: 'vine', matureHeightFt: 50, matureSpreadFt: 15 };
    expect(treeDrawing(vine)).toContain('class="td-wall"');
    expect(treeDrawing(vine)).toContain('climbing a wall');
  });

  it('gives conifers a cone and other trees an oval, for now', () => {
    expect(crownForm({ family: 'Pinaceae' })).toBe('conical');
    expect(crownForm({ family: 'Cupressaceae' })).toBe('conical');
    expect(crownForm({ family: 'Sapindaceae' })).toBe('oval');
  });
});

describe('the campus on a species page', () => {
  const trees = [
    { id: 'UVM-0001', lat: 44.478, lng: -73.199, dbh: 20, campus: 'Central Campus' },
    { id: 'UVM-0002', lat: 44.471, lng: -73.199, dbh: 20, campus: 'Redstone Campus' },
    { id: 'UVM-0003', lat: 44.471, lng: -73.198, dbh: 12, campus: 'Redstone Campus' },
    { id: 'UVM-0004', lat: 44.470, lng: -73.198, dbh: null, campus: 'Redstone Campus' },
  ];

  it('says where they are, the largest share first', () => {
    expect(whereSentence(trees)).toBe('4 trees mapped on campus: 3 on Redstone Campus and 1 on Central Campus.');
    expect(whereSentence(trees.slice(1, 3))).toBe('2 trees mapped on campus, both on Redstone Campus.');
    expect(whereSentence(trees.slice(0, 1))).toBe('1 tree mapped on campus, on Central Campus.');
  });

  it('draws each tree as a link to it on the map', () => {
    const frame = campusFrame(trees);
    const svg = campusSvg(frame, trees.slice(0, 1), '/Florestas_VT/');
    expect(svg).toContain('<a href="/Florestas_VT/explorer/?plant=UVM-0001">');
    for (const t of trees) {
      const [x, y] = frame.xy(t.lng, t.lat);
      expect(x).toBeGreaterThanOrEqual(0);
      expect(x).toBeLessThanOrEqual(frame.width);
      expect(y).toBeGreaterThanOrEqual(0);
      expect(y).toBeLessThanOrEqual(frame.height);
    }
  });
});


describe('what species pages add by hand', () => {
  const taxa = [
    { id: 'gleditsia-triacanthos', genus: 'Gleditsia', species: 'triacanthos', infra: '', cultivar: '' },
    { id: 'gleditsia-triacanthos-inermis', genus: 'Gleditsia', species: 'triacanthos', infra: 'var. inermis', cultivar: '' },
    { id: 'gleditsia-triacanthos-inermis-skyline', genus: 'Gleditsia', species: 'triacanthos', infra: 'var. inermis', cultivar: 'Skyline' },
  ];
  const src = { source: 'Silvics', source_url: 'https://example.org/s' };

  it('gives a cultivar or variety its species\' crown form and habitat, but not its facts', () => {
    const { extras, errors } = speciesExtras({
      crownRows: [{ taxon_id: 'gleditsia-triacanthos', crown_form: 'spreading' }],
      habitatRows: [{ taxon_id: 'gleditsia-triacanthos', habitat: 'River bottoms.', ...src }],
      factRows: [{ taxon_id: 'gleditsia-triacanthos', fact: 'Wild trees carry thorns.', ...src }],
      taxa,
    });
    expect(errors).toEqual([]);
    const skyline = extras.get('gleditsia-triacanthos-inermis-skyline');
    expect(skyline.crownForm).toBe('spreading');
    expect(skyline.habitat).toMatchObject({ text: 'River bottoms.', inherited: true });
    expect(skyline.facts).toEqual([]);
    expect(extras.get('gleditsia-triacanthos').facts.map((f: { text: string }) => f.text)).toEqual(['Wild trees carry thorns.']);
    expect(extras.get('gleditsia-triacanthos').habitat.inherited).toBeUndefined();
  });

  describe('ecosystem connections', () => {
    const para = (n: number) => 'x'.repeat(n);
    const row = (heading: string, text: string, over: Record<string, string> = {}) => ({ taxon_id: 'gleditsia-triacanthos', heading, text, ...src, ...over });
    const read = (ecologyRows: object[]) => speciesExtras({ crownRows: [], habitatRows: [], factRows: [], ecologyRows, taxa });
    // A summary and three subheads, 1,600 characters in all.
    const good = [row('Wildlife food', para(400)), row('', para(400)), row('Wildlife shelter', para(400)), row('Soil and nutrient cycling', para(400))];

    it('takes the row with no heading as the summary, and the subheads in file order', () => {
      const { extras, errors, warnings } = read(good);
      expect(errors).toEqual([]);
      expect(warnings).toEqual([]);
      const e = extras.get('gleditsia-triacanthos').ecology;
      expect(e.summary).toHaveLength(400);
      expect(e.sections.map((x: { heading: string }) => x.heading)).toEqual(['Wildlife food', 'Wildlife shelter', 'Soil and nutrient cycling']);
      expect(e.inherited).toBeUndefined();
    });

    it('warns when a source name opens a sentence or a section names more than two, but not for Tallamy or a single study', () => {
      const withText = (text: string) => read([row('Wildlife food', para(400)), row('', para(400)), row('Wildlife shelter', text + ' ' + para(400)), row('Soil and nutrient cycling', para(400))]);
      expect(withText('NC State says the seed is not viable.').warnings.join()).toMatch(/names its sources in the text \(1 sentence/);
      expect(withText('Seed is not viable. Silvics and FEIS and Illinois Wildflowers agree.').warnings.join()).toMatch(/3 mention/);
      expect(withText('Tallamy counts about 285 kinds of caterpillars on maples as a group.').warnings).toEqual([]);
      expect(withText('In one Forest Service study, mice ate most of the acorns.').warnings).toEqual([]);
    });

    it('warns on database wording ("tagged for", "wildlife food source", "It lists ..." for a source)', () => {
      const withText = (text: string) => read([row('Wildlife food', para(400)), row('', para(400)), row('Wildlife shelter', text + ' ' + para(400)), row('Soil and nutrient cycling', para(400))]);
      expect(withText('The flowers are tagged for bees.').warnings.join()).toMatch(/database wording/);
      expect(withText('The plant is a wildlife food source.').warnings.join()).toMatch(/database wording/);
      expect(withText('Seeds ripen. It lists the tree as deer resistant.').warnings.join()).toMatch(/database wording/);
      expect(withText('Bees are reported to visit it, though which kinds is not recorded.').warnings).toEqual([]);
      expect(withText('It adds nitrogen to the soil.').warnings).toEqual([]);
    });

    it('lends a cultivar its species\' section, without the paragraphs marked cultivars "no"', () => {
      const { extras } = read([...good.slice(0, 3), row('Soil and nutrient cycling', para(400), { cultivars: 'no' })]);
      const skyline = extras.get('gleditsia-triacanthos-inermis-skyline').ecology;
      expect(skyline.inherited).toBe(true);
      expect(skyline.sections.map((x: { heading: string }) => x.heading)).toEqual(['Wildlife food', 'Wildlife shelter']);
      expect(extras.get('gleditsia-triacanthos').ecology.sections).toHaveLength(3);
      // A summary marked "no": none of it is lent.
      const none = read([row('', para(400), { cultivars: 'no' }), ...good.filter((r) => r.heading)]);
      expect(none.extras.get('gleditsia-triacanthos-inermis-skyline').ecology).toBeNull();
    });

    it('refuses a row without a source, a second summary, a fifth subhead, and a section with no summary', () => {
      expect(read([...good, row('Forest structure', 'y', { source: '' })]).errors[0]).toMatch(/row 6: needs a source/);
      expect(read([...good, row('', 'again')]).errors[0]).toMatch(/already has a summary/);
      expect(read([...good, row('Forest structure', 'y'), row('Light and competition', 'y')]).errors[0]).toMatch(/already has 4 subheads/);
      const { errors, extras } = read(good.filter((r) => r.heading));
      expect(errors[0]).toMatch(/has no summary/);
      expect(extras.get('gleditsia-triacanthos').ecology).toBeNull();
    });

    const photo = (over: Record<string, string> = {}) => ({
      taxon_id: 'gleditsia-triacanthos', heading: 'Wildlife food', side: 'right', caption: 'Rosy maple moth', title: 'Moth',
      page_url: 'https://www.flickr.com/photos/someone/123/', image_url: 'https://live.staticflickr.com/1/123_abc_z.jpg',
      author: 'A. Person', license: 'CC BY 2.0', license_url: 'https://creativecommons.org/licenses/by/2.0/', shows: 'The moth, as titled.', ...over,
    });
    const withPhotos = (ecologyPhotoRows: object[], ecologyRows: object[] = good) => speciesExtras({ crownRows: [], habitatRows: [], factRows: [], ecologyRows, ecologyPhotoRows, taxa });

    it('places photos beside the summary or a subhead, and lends them with their paragraphs', () => {
      const { extras, errors } = withPhotos([photo(), photo({ heading: '', side: 'left', caption: 'Seeds' })]);
      expect(errors).toEqual([]);
      const e = extras.get('gleditsia-triacanthos').ecology;
      expect(e.photos.map((p: { heading: string; side: string; site: string }) => [p.heading, p.side, p.site])).toEqual([['Wildlife food', 'right', 'Flickr'], ['', 'left', 'Flickr']]);
      expect(extras.get('gleditsia-triacanthos-inermis-skyline').ecology.photos).toHaveLength(2);
      // A photo beside a paragraph not lent to cultivars is not lent either.
      const notLent = withPhotos([photo()], [...good.slice(0, 3), row('Wildlife food', para(400), { cultivars: 'no' }), row('Forest structure', para(400))].filter((_r, i) => i !== 0));
      expect(notLent.extras.get('gleditsia-triacanthos-inermis-skyline').ecology.photos).toEqual([]);
    });

    it('refuses a photo beside a subhead the section lacks, a third photo, a bad side, an unknown source or license, and one without saying what it shows', () => {
      expect(withPhotos([photo({ heading: 'Roosts' })]).errors[0]).toMatch(/no "Roosts" subhead/);
      expect(withPhotos([photo(), photo(), photo()]).errors[0]).toMatch(/already has 2 photos/);
      expect(withPhotos([photo({ side: 'middle' })]).errors[0]).toMatch(/side must be left or right/);
      expect(withPhotos([photo({ image_url: 'https://example.org/moth.jpg' })]).errors[0]).toMatch(/Commons 500px thumbnail/);
      expect(withPhotos([photo({ license: 'CC BY-ND 2.0' })]).errors[0]).toMatch(/not one that allows reuse/);
      expect(withPhotos([photo({ shows: '' })]).errors[0]).toMatch(/shows is empty/);
      expect(withPhotos([photo()], []).errors[0]).toMatch(/has no ecosystem connections/);
    });

    it('lets length follow the material, warning only at the extremes (200 to 2,200 characters)', () => {
      expect(read([row('', para(600))]).warnings).toEqual([]);
      expect(read(good.slice(0, 2)).warnings).toEqual([]);
      // no floor to pad towards: four short subheads are fine
      const thin = [row('', para(200)), row('Wildlife food', para(200)), row('Wildlife shelter', para(200)), row('Soil and nutrient cycling', para(200))];
      expect(read(thin).warnings).toEqual([]);
      expect(read([row('', para(100))]).warnings.join(' ')).toMatch(/100 characters, outside the sanity range 200.2200/);
      expect(read([...good, row('Forest structure', para(900))]).warnings.join(' ')).toMatch(/characters, outside the sanity range/);
    });
  });

  it('gives a cultivar the species\' facts marked as holding for it, and only those', () => {
    const { extras, errors } = speciesExtras({
      crownRows: [], habitatRows: [],
      factRows: [
        { taxon_id: 'gleditsia-triacanthos', fact: 'Wild trees carry thorns.', ...src, cultivars: '' },
        { taxon_id: 'gleditsia-triacanthos', fact: 'In the pea family.', ...src, cultivars: 'yes' },
      ],
      taxa,
    });
    expect(errors).toEqual([]);
    const skyline = extras.get('gleditsia-triacanthos-inermis-skyline');
    expect(skyline.facts).toEqual([]);
    expect(skyline.speciesFacts.map((f: { text: string }) => f.text)).toEqual(['In the pea family.']);
    expect(extras.get('gleditsia-triacanthos').speciesFacts).toEqual([]);
    const bad = speciesExtras({ crownRows: [], habitatRows: [], factRows: [{ taxon_id: 'gleditsia-triacanthos', fact: 'x', ...src, cultivars: 'maybe' }], taxa });
    const empty = speciesExtras({ crownRows: [], habitatRows: [{ taxon_id: 'gleditsia-triacanthos', habitat: '', distribution: '', ...src }], factRows: [], taxa });
    expect(empty.errors[0]).toContain('habitat and distribution are both empty');
    const split = speciesExtras({ crownRows: [], habitatRows: [{ taxon_id: 'gleditsia-triacanthos', habitat: 'River bottoms.', distribution: 'Central United States.', ...src }], factRows: [], taxa });
    expect(split.extras.get('gleditsia-triacanthos-inermis').habitat).toMatchObject({ text: 'River bottoms.', distribution: 'Central United States.', inherited: true });
    expect(bad.errors[0]).toContain('cultivars must be yes, no or blank');
  });

  it('lets a cultivar have a crown form of its own', () => {
    const { extras } = speciesExtras({
      crownRows: [
        { taxon_id: 'gleditsia-triacanthos', crown_form: 'spreading' },
        { taxon_id: 'gleditsia-triacanthos-inermis-skyline', crown_form: 'pyramidal' },
      ],
      taxa,
    });
    expect(extras.get('gleditsia-triacanthos-inermis-skyline').crownForm).toBe('pyramidal');
    expect(extras.get('gleditsia-triacanthos-inermis').crownForm).toBe('spreading');
  });

  it('refuses an unknown taxon, an unknown form, a row twice, and a claim without a source', () => {
    const { errors } = speciesExtras({
      crownRows: [
        { taxon_id: 'nope', crown_form: 'oval' },
        { taxon_id: 'gleditsia-triacanthos', crown_form: 'blobby' },
        { taxon_id: 'gleditsia-triacanthos-inermis', crown_form: 'oval' },
        { taxon_id: 'gleditsia-triacanthos-inermis', crown_form: 'oval' },
      ],
      factRows: [{ taxon_id: 'gleditsia-triacanthos', fact: 'Unsourced.', source: '', source_url: '' }],
      taxa,
    });
    expect(errors).toHaveLength(4);
    expect(errors.join('\n')).toMatch(/no taxon "nope"/);
    expect(errors.join('\n')).toMatch(/crown_form must be one of/);
    expect(errors.join('\n')).toMatch(/listed twice/);
    expect(errors.join('\n')).toMatch(/needs a source/);
  });

  it('reads written Know it by tiles, checks them, and lends them to cultivars', () => {
    const row = { taxon_id: 'gleditsia-triacanthos', label: 'Thorns', parts: 'thorns', text: 'Branched thorns on the trunk.', source: 'NC State', source_url: 'https://plants.ces.ncsu.edu/' };
    const ok = speciesExtras({ knowRows: [row, { ...row, label: 'Flowers and fruit', parts: 'flowers+fruit' }], taxa });
    expect(ok.errors).toEqual([]);
    expect(ok.extras.get('gleditsia-triacanthos').know[1]).toMatchObject({ label: 'Flowers and fruit', parts: ['flowers', 'fruit'] });
    expect(ok.extras.get('gleditsia-triacanthos-inermis-skyline').know[0]).toMatchObject({ label: 'Thorns', inherited: true });
    const bad = speciesExtras({ knowRows: [{ ...row, parts: 'trunk' }, { ...row, parts: 'a+b+c' }, { ...row, text: '' }, { ...row, source_url: '' }], taxa });
    expect(bad.errors.join('\n')).toMatch(/part must be one of/);
    expect(bad.errors.join('\n')).toMatch(/one part or two/);
    expect(bad.errors.join('\n')).toMatch(/label and text/);
    expect(bad.errors.join('\n')).toMatch(/needs a source/);
    const thornless = speciesExtras({ knowRows: [{ ...row, cultivars: 'no' }], taxa });
    expect(thornless.extras.get('gleditsia-triacanthos').know).toHaveLength(1);
    expect(thornless.extras.get('gleditsia-triacanthos-inermis-skyline').know).toBeNull();
    // A spare marked "only": not on the species' page, lent to its cultivars.
    const spare = speciesExtras({ knowRows: [{ ...row, cultivars: 'no' }, { ...row, label: 'Flowers', parts: 'flowers', cultivars: 'only' }], taxa });
    expect(spare.extras.get('gleditsia-triacanthos').know.map((k: { label: string }) => k.label)).toEqual(['Thorns']);
    expect(spare.extras.get('gleditsia-triacanthos-inermis-skyline').know.map((k: { label: string }) => k.label)).toEqual(['Flowers']);
    // A cultivar's own tile for a part replaces its species' tile for that part.
    const own = speciesExtras({ knowRows: [{ ...row, label: 'Pods', parts: 'fruit' }, { ...row, label: 'Leaves', parts: 'leaves' }, { ...row, taxon_id: 'gleditsia-triacanthos-inermis-skyline', label: 'Golden leaves', parts: 'leaves' }], taxa });
    expect(own.extras.get('gleditsia-triacanthos-inermis-skyline').know.map((k: { label: string; inherited?: boolean }) => `${k.label}${k.inherited ? '*' : ''}`)).toEqual(['Pods*', 'Golden leaves']);
    const five = speciesExtras({ knowRows: Array(5).fill(row), taxa });
    expect(five.errors.join('\n')).toMatch(/already has four/);
  });

  it('takes a Commons photo under a free license, credited, and gives it to cultivars', () => {
    const photo = {
      taxon_id: 'gleditsia-triacanthos', part: 'bark', title: 'File:Bark.jpg',
      page_url: 'https://commons.wikimedia.org/wiki/File:Bark.jpg',
      image_url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/ab/Bark.jpg/500px-Bark.jpg',
      author: 'A. Photographer', license: 'CC BY-SA 4.0', license_url: 'https://creativecommons.org/licenses/by-sa/4.0', matches: 'gray, furrowed, as taxa.csv',
    };
    const ok = speciesExtras({ photoRows: [photo], taxa });
    expect(ok.errors).toEqual([]);
    expect(ok.extras.get('gleditsia-triacanthos').photos.bark.author).toBe('A. Photographer');
    expect(ok.extras.get('gleditsia-triacanthos-inermis-skyline').photos).toMatchObject({ inherited: true, bark: { title: 'File:Bark.jpg' } });

    const bad = speciesExtras({
      photoRows: [
        { ...photo, license: 'CC BY-ND 4.0' },
        { ...photo, author: '' },
        { ...photo, part: 'trunk' },
        { ...photo, image_url: 'https://example.org/bark.jpg' },
        { ...photo, matches: '' },
      ],
      taxa,
    });
    expect(bad.errors.join('\n')).toMatch(/not one that allows reuse/);
    expect(bad.errors.join('\n')).toMatch(/author is empty/);
    expect(bad.errors.join('\n')).toMatch(/part must be one of/);
    expect(bad.errors.join('\n')).toMatch(/Commons 500px thumbnail/);
    expect(bad.errors.join('\n')).toMatch(/matches is empty/);
    // Non-commercial licenses fit a free educational site; no-derivatives and all-rights-reserved do not.
    for (const license of ['CC BY-NC 4.0', 'CC BY-NC-SA 4.0', 'CC BY-NC 2.0']) expect(speciesExtras({ photoRows: [{ ...photo, license }], taxa }).errors, license).toEqual([]);
    for (const license of ['CC BY-NC-ND 4.0', 'All rights reserved']) expect(speciesExtras({ photoRows: [{ ...photo, license }], taxa }).errors.join(''), license).toMatch(/not one that allows reuse/);
    const flickr = speciesExtras({ photoRows: [{ ...photo, image_url: 'https://live.staticflickr.com/2859/13415818594_ac3e6d14df_z.jpg', page_url: 'https://www.flickr.com/photos/121380246@N08/13415818594/', license: 'CC BY-NC-SA 2.0' }], taxa });
    expect(flickr.errors).toEqual([]);
    expect(flickr.extras.get('gleditsia-triacanthos').photos.bark.site).toBe('Flickr');
    expect(speciesExtras({ photoRows: [{ ...photo, image_url: 'https://live.staticflickr.com/2859/13415818594_ac3e6d14df_o.jpg', page_url: 'https://www.flickr.com/photos/121380246@N08/13415818594/' }], taxa }).errors.join('')).toMatch(/Flickr 640px \(_z\) or 500px/);
    const inat = speciesExtras({ photoRows: [{ ...photo, image_url: 'https://inaturalist-open-data.s3.amazonaws.com/photos/757919298/medium.jpg', page_url: 'https://www.inaturalist.org/observations/411951899', license: 'CC BY 4.0' }], taxa });
    expect(inat.errors).toEqual([]);
    expect(inat.extras.get('gleditsia-triacanthos').photos.bark.site).toBe('iNaturalist');
  });

  it("lets a cultivar replace one part's photo and keep its species' others", () => {
    const photo = (taxon_id: string, part: string, name: string) => ({
      taxon_id, part, title: `File:${name}.jpg`,
      page_url: `https://commons.wikimedia.org/wiki/File:${name}.jpg`,
      image_url: `https://upload.wikimedia.org/wikipedia/commons/thumb/a/ab/${name}.jpg/500px-${name}.jpg`,
      author: 'A. Photographer', license: 'CC BY 4.0', license_url: 'https://creativecommons.org/licenses/by/4.0/', matches: 'as recorded',
    });
    const { errors, extras } = speciesExtras({
      photoRows: [
        photo('gleditsia-triacanthos', 'bark', 'Bark'),
        photo('gleditsia-triacanthos', 'leaves', 'Green'),
        photo('gleditsia-triacanthos-inermis-skyline', 'leaves', 'Gold'),
      ],
      taxa,
    });
    expect(errors).toEqual([]);
    const own = extras.get('gleditsia-triacanthos-inermis-skyline').photos;
    expect(own.inherited).toBeUndefined();
    expect(own.leaves).toMatchObject({ title: 'File:Gold.jpg' });
    expect(own.leaves.inherited).toBeUndefined();
    expect(own.bark).toMatchObject({ title: 'File:Bark.jpg', inherited: true });
    expect(extras.get('gleditsia-triacanthos').photos.inherited).toBeUndefined();

    // Not a flower photo when the cultivar's flowers are another color.
    const hawthorns = [
      { id: 'crataegus-laevigata', genus: 'Crataegus', species: 'laevigata', infra: '', cultivar: '', flowerColor: 'white', fruitColor: 'red' },
      { id: 'crataegus-laevigata-crimson-cloud', genus: 'Crataegus', species: 'laevigata', infra: '', cultivar: 'Crimson Cloud', flowerColor: 'red', fruitColor: 'red' },
    ];
    const red = speciesExtras({ photoRows: [photo('crataegus-laevigata', 'flowers', 'White'), photo('crataegus-laevigata', 'fruit', 'Haws')], taxa: hawthorns });
    expect(red.extras.get('crataegus-laevigata-crimson-cloud').photos).toEqual({ inherited: true, fruit: expect.objectContaining({ title: 'File:Haws.jpg' }) });

    // A photo of the species, filed under a cultivar whose species has no page of its own.
    const rose = [{ id: 'hibiscus-syriacus-blue-bird', genus: 'Hibiscus', species: 'syriacus', infra: '', cultivar: 'Blue Bird' }];
    const ofSp = speciesExtras({ photoRows: [{ ...photo('hibiscus-syriacus-blue-bird', 'leaves', 'Leaf'), of_species: 'yes' }], taxa: rose });
    expect(ofSp.errors).toEqual([]);
    expect(ofSp.extras.get('hibiscus-syriacus-blue-bird').photos).toMatchObject({ inherited: true, leaves: { title: 'File:Leaf.jpg', inherited: true } });
    expect(staleGaps('- [ ] **Blue Bird**, leaves (`hibiscus-syriacus-blue-bird`, leaves).', ofSp.extras)).toEqual([]);
    const notCultivar = speciesExtras({ photoRows: [{ ...photo('gleditsia-triacanthos', 'leaves', 'Leaf'), of_species: 'yes' }], taxa });
    expect(notCultivar.errors).toEqual([expect.stringContaining('of_species is only for a cultivar')]);

    const doc = '- [ ] **Skyline**, bark (`gleditsia-triacanthos-inermis-skyline`, bark).\n- [ ] **Skyline**, leaves (`gleditsia-triacanthos-inermis-skyline`, leaves).';
    expect(staleGaps(doc, extras)).toEqual(['docs/PHOTO-GAPS.md: gleditsia-triacanthos-inermis-skyline now has a leaves photo; delete its line']);
  });

  it('passes the files in data/', () => {
    const read = (f: string) => Papa.parse<Record<string, string>>(readFileSync(`data/${f}`, 'utf8'), { header: true, skipEmptyLines: true }).data;
    const all = rows.map((r) => ({ id: r.taxon_id, genus: r.genus, species: r.species, infra: r.infraspecific, cultivar: r.cultivar }));
    const { errors, warnings } = speciesExtras({ crownRows: read('crown-forms.csv'), habitatRows: read('habitat.csv'), factRows: read('facts.csv'), photoRows: read('part-photos.csv'), taxa: all });
    expect(errors).toEqual([]);
    expect(warnings).toEqual([]);
  });

  it('draws every crown form', () => {
    for (const form of CROWN_FORMS) {
      const svg = treeDrawing({ id: `t-${form}`, common: 'Tree', family: 'Fagaceae', type: 'deciduous-tree', matureHeightFt: 50, matureSpreadFt: 30, crownForm: form });
      expect(svg, form).toMatch(/<ellipse cx=|<path d=/);
      expect(svg, form).not.toContain('NaN');
      // And on a small plant that is not a tree, which may take any form.
      const small = treeDrawing({ id: `p-${form}`, common: 'Plant', family: 'Iridaceae', type: 'perennial', matureHeightFt: 4, matureSpreadFt: 3, crownForm: form });
      expect(small, form).toMatch(/<ellipse cx=|<path d=/);
      expect(small, form).not.toContain('NaN');
    }
  });

  it('warns about a missing-photo line whose photo has been added, so it can be deleted', () => {
    const extras = new Map([['oak', { photos: { bark: {} } }], ['elm', { photos: null }]]);
    const doc = '- **Oak**, bark (`oak`, bark). Any time.\n- **Elm**, leaves (`elm`, leaves).\n- [x] **Oak**, bark (`oak`, bark).';
    expect(staleGaps(doc, extras)).toEqual(['docs/PHOTO-GAPS.md: oak now has a bark photo; delete its line']);
    // An old-style unticked box still counts, and a wrapped line is read to its taxon.
    expect(staleGaps('- [ ] **Oak**, bark\n  (`oak`, bark).', extras)).toHaveLength(1);
    // Other bullets, such as how-to notes with brackets, are not entries.
    expect(staleGaps('- **iNaturalist** is easier (Account settings).\n- **Elm**, leaves (`elm`, leaves).', extras)).toEqual([]);
  });

  it('lists in docs/PHOTO-GAPS.md only photos that are still missing', () => {
    const read = (f: string) => Papa.parse<Record<string, string>>(readFileSync(`data/${f}`, 'utf8'), { header: true, skipEmptyLines: true }).data;
    const all = rows.map((r) => ({ id: r.taxon_id, genus: r.genus, species: r.species, infra: r.infraspecific, cultivar: r.cultivar }));
    const { extras } = speciesExtras({ photoRows: read('part-photos.csv'), taxa: all });
    expect(staleGaps(readFileSync('docs/PHOTO-GAPS.md', 'utf8'), extras)).toEqual([]);
  });
});

describe('a taxon named only to genus', () => {
  it('shows a leaf of each species of the genus, most planted first, and not for a cultivar', () => {
    const leaf = (taxon_id: string) => ({
      taxon_id, part: 'leaves', title: `File:${taxon_id}.jpg`,
      page_url: `https://commons.wikimedia.org/wiki/File:${taxon_id}.jpg`,
      image_url: `https://upload.wikimedia.org/wikipedia/commons/thumb/a/ab/${taxon_id}.jpg/500px-${taxon_id}.jpg`,
      author: 'A. Photographer', license: 'CC BY 4.0', license_url: '', matches: 'as recorded',
    });
    const taxa = [
      { id: 'ulmus-sp', sci: 'Ulmus sp.', genus: 'Ulmus', species: '', infra: '', cultivar: '', common: 'Elm', count: 89 },
      { id: 'ulmus-rubra', sci: 'Ulmus rubra', genus: 'Ulmus', species: 'rubra', infra: '', cultivar: '', common: 'Slippery elm', count: 0 },
      { id: 'ulmus-americana', sci: 'Ulmus americana', genus: 'Ulmus', species: 'americana', infra: '', cultivar: '', common: 'American elm', count: 3 },
      { id: 'ulmus-morton', sci: "Ulmus 'Morton'", genus: 'Ulmus', species: '', infra: '', cultivar: 'Morton', common: 'Accolade elm', count: 1 },
    ];
    const { extras } = speciesExtras({ photoRows: [leaf('ulmus-rubra'), leaf('ulmus-americana')], taxa });
    expect(extras.get('ulmus-sp').kin.map((k: { id: string }) => k.id)).toEqual(['ulmus-americana', 'ulmus-rubra']);
    expect(extras.get('ulmus-morton').kin).toBeUndefined();
  });

  it('includes hybrids, and falls back to cultivars when a genus has no species', () => {
    const leaf = (taxon_id: string, extra = {}) => ({
      taxon_id, part: 'leaves', title: `File:${taxon_id}.jpg`,
      page_url: `https://commons.wikimedia.org/wiki/File:${taxon_id}.jpg`,
      image_url: `https://upload.wikimedia.org/wikipedia/commons/thumb/a/ab/${taxon_id}.jpg/500px-${taxon_id}.jpg`,
      author: 'A. Photographer', license: 'CC BY 4.0', license_url: '', matches: 'as recorded', ...extra,
    });
    const taxa = [
      { id: 'acer-sp', sci: 'Acer sp.', genus: 'Acer', species: '', infra: '', cultivar: '', common: 'Maple', count: 5 },
      { id: 'acer-x-freemanii', sci: 'Acer x freemanii', genus: 'Acer', species: 'x freemanii', infra: '', cultivar: '', common: 'Freeman maple', count: 67 },
      { id: 'acer-x-freemanii-armstrong', sci: "Acer x freemanii 'Armstrong'", genus: 'Acer', species: 'x freemanii', infra: '', cultivar: 'Armstrong', common: 'Armstrong maple', count: 0 },
      { id: 'forsythia-sp', sci: 'Forsythia sp.', genus: 'Forsythia', species: '', infra: '', cultivar: '', common: 'Forsythia', count: 2 },
      { id: 'forsythia-x-intermedia-mindor', sci: "Forsythia x intermedia 'Mindor'", genus: 'Forsythia', species: 'x intermedia', infra: '', cultivar: 'Mindor', common: 'Show Off forsythia', count: 0 },
    ];
    const { errors, extras } = speciesExtras({ photoRows: [leaf('acer-x-freemanii'), leaf('forsythia-x-intermedia-mindor', { of_species: 'yes' })], taxa });
    expect(errors).toEqual([]);
    expect(extras.get('acer-sp').kin.map((k: { id: string }) => k.id)).toEqual(['acer-x-freemanii']);
    expect(extras.get('forsythia-sp').kin).toMatchObject([{ id: 'forsythia-x-intermedia-mindor', sci: "Forsythia x intermedia 'Mindor'" }]);
  });
});

describe('pairSources', () => {
  const feis = 'https://www.fs.usda.gov/database/feis/plants/tree/acerub/all.html';
  const silvics = 'https://research.fs.usda.gov/silvics/red-maple';
  const morton = 'https://mortonarb.org/plant-and-protect/trees-and-plants/red-maple/';
  const votes = sourceLinks([
    { source: 'Fire Effects Information System; Silvics of North America', source_url: `${feis} ${silvics}` },
    { source: 'Fire Effects Information System; Morton Arboretum', source_url: `${feis} ${morton}` },
    { source: 'Silvics of North America', source_url: silvics },
  ]);

  it('pairs names and links in order when nothing is known of their sites', () => {
    expect(pairSources('A; B', 'https://a.org/1 https://b.org/2')).toEqual([{ name: 'A', url: 'https://a.org/1' }, { name: 'B', url: 'https://b.org/2' }]);
  });

  it('pairs by site when the columns list them in different orders or numbers', () => {
    expect(pairSources('Silvics of North America; Fire Effects Information System', `${feis} ${silvics}`, votes))
      .toEqual([{ name: 'Silvics of North America', url: silvics }, { name: 'Fire Effects Information System', url: feis }]);
    // A second FEIS page is not handed to the study.
    expect(pairSources('Fire Effects Information System; Smith 2001, Ecology', `${feis} ${feis.replace('acerub', 'acesah')}`, votes))
      .toEqual([{ name: 'Fire Effects Information System', url: feis }, { name: 'Smith 2001, Ecology' }]);
    // A study with its own link, left over once the known sites are taken.
    expect(pairSources('Morton Arboretum; Smith 2001, Ecology; Fire Effects Information System', `${feis} https://doi.org/10.1/x ${morton}`, votes))
      .toEqual([{ name: 'Morton Arboretum', url: morton }, { name: 'Smith 2001, Ecology', url: 'https://doi.org/10.1/x' }, { name: 'Fire Effects Information System', url: feis }]);
  });

  it('leaves a name unlinked rather than guess, and hides API links', () => {
    expect(pairSources('A; B; C', 'https://a.org/1 https://b.org/2')).toEqual([{ name: 'A' }, { name: 'B' }, { name: 'C' }]);
    expect(pairSources('Smith 2001', 'https://api.crossref.org/works?query=x')).toEqual([{ name: 'Smith 2001' }]);
  });
});
