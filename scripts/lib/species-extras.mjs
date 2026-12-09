/**
 * What a species page adds by hand, species by species, in three files
 * beside taxa.csv (docs/SPECIES-PAGES.md):
 *
 * - data/crown-forms.csv: taxon_id, crown_form. The shape the drawing of the
 *   tree at maturity takes (tree-drawing.mjs's CROWN_FORMS).
 * - data/habitat.csv: taxon_id, habitat, distribution, source, source_url.
 *   Where it grows wild, as a field guide puts it: habitat, the ground, light
 *   and places it grows in; distribution, where in the world. Either may be
 *   blank, not both.
 * - data/facts.csv: taxon_id, fact, source, source_url, cultivars. One row per
 *   fact, shown in Worth knowing after the fun fact, in file order. cultivars
 *   "yes": the fact holds for the species' cultivars and varieties too, and
 *   their pages show it, after their own, as the species'.
 * - data/part-photos.csv: taxon_id, part, title, page_url, image_url, author,
 *   license, license_url, matches, of_species ("yes" when the photo is of the
 *   species a cultivar was selected from, not listed in taxa.csv). A photo of its bark, leaves, flowers or fruit
 *   (PARTS), from Wikimedia Commons under a free license, credited on the
 *   page. From Wikimedia Commons, image_url is the 500 px thumbnail on
 *   upload.wikimedia.org and page_url its Commons page; from iNaturalist, a
 *   research-grade observation's medium photo and the observation's page.
 *
 * A cultivar or variety without its own crown form, habitat or photos takes its
 * species' (the taxon of the same genus and species, with neither; photos
 * part by part, so it can replace just the part that differs): a
 * thornless honeylocust is shaped and grows wild like any other. Its facts
 * only where marked (cultivars "yes"): one about the species may not hold for
 * a selection of it (wild honeylocusts carry thorns; the planted ones do not).
 *
 * - data/know-it-by.csv: taxon_id, label, parts, text, source, source_url,
 *   cultivars ("no": the note does not hold for its cultivars, not lent).
 *   Up to four Know it by tiles, in file order, each naming the photo parts it
 *   shows (PHOTO_PARTS; two joined by + sit side by side) and a note in prose.
 *   A taxon without rows shows the four default tiles (bark, leaves, flowers,
 *   fruit) captioned from taxa.csv.
 * - data/ecology.csv: taxon_id, heading, text, source, source_url, cultivars
 *   ("no": the paragraph does not hold for its cultivars, not lent).
 *   Ecosystem connections, set as Where it grows wild is: a summary (the
 *   row with no heading), then three or four paragraphs under broad
 *   subheads, in file order (docs/ECOSYSTEM-CONNECTIONS.md).
 * - data/ecology-photos.csv: taxon_id, heading, side, caption, title,
 *   page_url, image_url, author, license, license_url, shows. Up to two
 *   photos of what the section discusses, each floated left or right beside
 *   the summary (heading blank) or one of its subheads, credited as Know it
 *   by's photos are.
 *
 * Every habitat and fact needs a source: they are checkable claims, held to
 * the fun fact's rule (docs/DATA-MODEL.md). No DOM here.
 */

import { CROWN_FORMS } from './tree-drawing.mjs';

const trim = (v) => (v ?? '').toString().trim();
/** As the fun fact is held to: what a phone can show in a few lines. */
// Sources belong in the source columns, not in the prose (owner, 7 December
// 2026). A named reference that opens a sentence ("NC State says ...") or
// more than ECOLOGY_NAMED_MAX named references in one section read as
// footnotes pasted into the text. Tallamy is left out: his counts are
// findings, and rules.md has them name what they count.
export const ECOLOGY_NAMED_MAX = 2;
export const SOURCE_NAMES = /NC State(?:'s)?(?: Extension)?(?: Plant Toolbox)?|Illinois Wildflowers|Silvics|Trees and Shrubs Online|Forest Service|FEIS|Fire Effects Information System|(?:EU Forest|European|Tree) Atlas|Penn State(?: Extension)?|Oregon State|Native Plant Trust|Audubon|Morton Arboretum|Lady Bird Johnson(?: Wildflower Center)?|UMass Extension|NatureServe|Rutgers|Woodland Trust|Missouri Botanical Garden|Missouri Department of Conservation|Xerces Society|IUCN|(?:Maine Cooperative|Minnesota|Maryland|Illinois|Wisconsin) Extension|Texas A&M|USDA|The Atlas(?! cedar)|Illinois records|Wisconsin's DNR|Forest Research|Florida Native Plant Society|Florida Natural Areas Inventory|Virginia Tech|World Agroforestry Database|National Invasive Species Information Center|Natural Resources Canada|Clemson|Yale/g;
// Database labels and "It lists ..." sentences whose "It" is the source, not
// the plant, mean nothing to a visitor (owner, 7 December 2026).
export const DATABASE_WORDING = /\btag(?:s|ged)\b|wildlife food source|bird friendly|bee friendly|pollinator plant|(?:^|[.;] )It (?:also )?(?:(?:lists|says|names|rates|calls|reports)\b|(?:adds|notes) that\b)/g;
// A paragraph's sources, for its footnotes: each name in the source column
// with its link from source_url (owner, 9 December 2026: attribution goes in
// footnotes and a Sources list, not in the prose). The two columns do not
// always list the same number of entries, nor in the same order, so each link
// goes to the name in its row that the link's site is most often paired with
// across the file (sourceLinks); what is left is paired in order only when it
// still pairs up, and a name left over goes unlinked rather than wrongly
// linked. Links to machine endpoints (API queries) are not shown to readers.
// A site is its host and first folder: fs.usda.gov/database is the Fire
// Effects Information System, research.fs.usda.gov/silvics is Silvics.
const siteOf = (u) => { try { const x = new URL(u); return `${x.hostname.replace(/^www\./, '')}/${x.pathname.split('/')[1] ?? ''}`; } catch { return ''; } };
const READABLE = (u) => !/\/\/api\.|eutils\.ncbi|semanticscholar\.org\/graph|[?&]fields=/.test(u);
// Names part at semicolons, but not inside brackets: "Arnold Arboretum (Arnoldia; 2019)" is one.
const sourceNames = (source) => {
  const out = [''];
  let depth = 0;
  for (const ch of trim(source)) {
    if (ch === '(') depth++;
    if (ch === ')') depth = Math.max(0, depth - 1);
    if (ch === ';' && !depth) out.push(''); else out[out.length - 1] += ch;
  }
  return out.map(trim).filter(Boolean);
};
const split = (source, sourceUrl) => [sourceNames(source), trim(sourceUrl).split(/\s+/).filter(Boolean)];
/** Votes: how often each name sits at the same place as each site, in rows whose columns number the same. */
export function sourceLinks(rows) {
  const votes = new Map();
  for (const r of rows) {
    const [names, urls] = split(r.source, r.source_url);
    if (names.length !== urls.length) continue;
    names.forEach((n, i) => {
      const site = siteOf(urls[i]);
      if (!votes.has(n)) votes.set(n, new Map());
      votes.get(n).set(site, (votes.get(n).get(site) ?? 0) + 1);
    });
  }
  return votes;
}
export function pairSources(source, sourceUrl, votes = new Map()) {
  const [names, urls] = split(source, sourceUrl);
  const got = new Map();
  const used = new Set();
  // Strongest pairings first: a name and a site it is usually linked to.
  names.flatMap((n) => urls.map((u, j) => ({ n, j, score: votes.get(n)?.get(siteOf(u)) ?? 0 })))
    .filter((x) => x.score > 0)
    .sort((x, y) => y.score - x.score || x.j - y.j)
    .forEach(({ n, j }) => { if (!got.has(n) && !used.has(j)) { got.set(n, urls[j]); used.add(j); } });
  const left = urls.filter((_, j) => !used.has(j));
  const unlinked = names.filter((n) => !got.has(n));
  // A known site not taken above is a second page of a source already linked.
  const fresh = left.filter((u) => !names.some((n) => got.has(n) && (votes.get(n)?.get(siteOf(u)) ?? 0) > 0));
  if (unlinked.length === fresh.length) unlinked.forEach((n, i) => got.set(n, fresh[i]));
  return names.map((name) => { const url = got.get(name); return url && READABLE(url) ? { name, url } : { name }; });
}
export function databaseWording(text) { return (String(text).match(DATABASE_WORDING) || []).length; }
export function namedSources(text) {
  const opens = new RegExp(`^(?:The |According to )?(?:${SOURCE_NAMES.source})`);
  const sentences = String(text).split(/(?<=[.!?])\s+/);
  return { openers: sentences.filter((x) => opens.test(x)).length, mentions: (String(text).match(SOURCE_NAMES) || []).length };
}
export const MAX_FACT = 240;
export const PARTS = ['bark', 'leaves', 'flowers', 'fruit'];
/**
 * Every part a photo can show: the four above, which a page shows by default,
 * and the others a Know it by tile in know-it-by.csv can ask for. For a
 * conifer, flowers are its pollen cones and fruit its seed cones.
 */
export const PHOTO_PARTS = [...PARTS, 'buds', 'twigs', 'thorns', 'catkins', 'seeds', 'fronds', 'fiddleheads', 'spores', 'underside', 'color', 'habit', 'roots'];
/** A Know it by note: about as long as the book's, a short paragraph on a phone. */
export const MAX_KNOW = 320;
/**
 * Ecosystem connections: a summary and at most four subheads, 1,500 to 2,000
 * characters in all (owner's decision, 30 November 2026). Plants from outside
 * North America have fewer connections here, so for them a shorter section,
 * down to 1,100 characters, is allowed (owner, 5 December 2026); the warning
 * below is for what falls outside 1,100 to 2,000.
 */
export const ECOLOGY_HEADS = 4;
export const ECOLOGY_LENGTH = [1100, 2000];
// The short form (owner, 7 December 2026, trial): a summary and at most two
// subheads, for plants with little documented ecology (foreign ornamentals,
// hybrids, cultivars with a section of their own). Three or four subheads is
// the full form and keeps ECOLOGY_LENGTH; padding a thin plant to three
// subheads is what this form is for avoiding.
export const ECOLOGY_SHORT_HEADS = 2;
export const ECOLOGY_SHORT_LENGTH = [250, 1000];
/**
 * Licenses that allow this site's use with credit: public domain, CC0, CC BY,
 * CC BY-SA, and the non-commercial CC BY-NC and CC BY-NC-SA, which fit a free
 * educational site (docs/SPECIES-PAGES.md, "Licenses"). Not CC BY-ND or
 * BY-NC-ND (no derivatives), nor all rights reserved.
 */
const FREE = /^(public domain|pd|cc0( 1\.0)?|cc by(-nc)?(-sa)? \d\.\d( [a-z]+)?)$/i;
const PHOTO_SOURCES = 'needs a Commons 500px thumbnail and its File: page, an iNaturalist medium photo and its observation page, or a Flickr 640px (_z) or 500px image and its photo page';
/**
 * Where a photo row's image comes from, by its two addresses, or null when
 * they are not a pair the pages know how to show and credit: a Commons 500px
 * thumbnail and its File: page; an iNaturalist research-grade observation's
 * medium photo and the observation; or (since November 2026, for a photo the
 * owner chose there) a 640px live.staticflickr.com image, linked back to its
 * photo page as Flickr's terms ask.
 */
function photoSite(r) {
  const image = trim(r.image_url);
  const page = trim(r.page_url);
  if (/^https:\/\/upload\.wikimedia\.org\/.+\/500px-[^/]+$/.test(image) && /^https:\/\/commons\.wikimedia\.org\/wiki\/File:/.test(page)) return 'Wikimedia Commons';
  if (/^https:\/\/inaturalist-open-data\.s3\.amazonaws\.com\/photos\/\d+\/medium\.(jpe?g|png)$/i.test(image) && /^https:\/\/www\.inaturalist\.org\/observations\/\d+$/.test(page)) return 'iNaturalist';
  if (/^https:\/\/live\.staticflickr\.com\/\d+\/\d+_[0-9a-f]+(_z)?\.jpg$/.test(image) && /^https:\/\/www\.flickr\.com\/photos\/[^/]+\/\d+\/$/.test(page)) return 'Flickr';
  return null;
}
/** Photos beside an Ecosystem connections section: one right, one left, as the owner chose (30 November 2026). */
export const ECOLOGY_PHOTOS = 2;

/**
 * @param {object} args  crownRows, habitatRows, factRows (parsed CSV rows),
 *   taxa (the built dataset's taxa: id, genus, species, infra, cultivar, and
 *   flowerColor and fruitColor where known).
 * @returns {{ extras: Map<string, { crownForm: string|null, habitat: object|null, facts: object[] }>, errors: string[], warnings: string[] }}
 */
export function speciesExtras({ crownRows = [], habitatRows = [], factRows = [], photoRows = [], knowRows = [], ecologyRows = [], ecologyPhotoRows = [], taxa }) {
  const errors = [];
  const warnings = [];
  const ids = new Set(taxa.map((t) => t.id));
  const known = (file, i, id) => {
    if (ids.has(id)) return true;
    errors.push(`${file} row ${i + 2}: no taxon "${id}" in taxa.csv`);
    return false;
  };
  // Which site each source name is usually linked to, across every file with
  // sources, for pairing names and links (pairSources).
  const votes = sourceLinks([...habitatRows, ...factRows, ...knowRows, ...ecologyRows]);
  const sourcesOf = (r) => pairSources(r.source, r.source_url, votes);
  const sourced = (file, i, r) => {
    if (trim(r.source) && /^https?:\/\//.test(trim(r.source_url))) return true;
    errors.push(`${file} row ${i + 2}: needs a source and a source_url (http…)`);
    return false;
  };

  const forms = new Map();
  crownRows.forEach((r, i) => {
    const id = trim(r.taxon_id);
    const form = trim(r.crown_form);
    if (!known('crown-forms.csv', i, id)) return;
    if (!CROWN_FORMS.includes(form)) return errors.push(`crown-forms.csv row ${i + 2}: crown_form must be one of ${CROWN_FORMS.join(', ')}, got "${form}"`);
    if (forms.has(id)) return errors.push(`crown-forms.csv row ${i + 2}: ${id} is listed twice`);
    forms.set(id, form);
  });

  const habitats = new Map();
  habitatRows.forEach((r, i) => {
    const id = trim(r.taxon_id);
    if (!known('habitat.csv', i, id) || !sourced('habitat.csv', i, r)) return;
    if (!trim(r.habitat) && !trim(r.distribution)) return errors.push(`habitat.csv row ${i + 2}: habitat and distribution are both empty`);
    if (habitats.has(id)) return errors.push(`habitat.csv row ${i + 2}: ${id} is listed twice`);
    habitats.set(id, { text: trim(r.habitat), distribution: trim(r.distribution), source: trim(r.source), url: trim(r.source_url), sources: sourcesOf(r) });
  });

  const facts = new Map();
  factRows.forEach((r, i) => {
    const id = trim(r.taxon_id);
    if (!known('facts.csv', i, id) || !sourced('facts.csv', i, r)) return;
    const text = trim(r.fact);
    if (!text) return errors.push(`facts.csv row ${i + 2}: fact is empty`);
    if (text.length > MAX_FACT) warnings.push(`facts.csv row ${i + 2}: ${id}'s fact runs to ${text.length} characters (keep it under ${MAX_FACT})`);
    if (!facts.has(id)) facts.set(id, []);
    const forCultivars = trim(r.cultivars);
    if (forCultivars && !/^(yes|no)$/i.test(forCultivars)) return errors.push(`facts.csv row ${i + 2}: cultivars must be yes, no or blank, got "${forCultivars}"`);
    facts.get(id).push({ text, source: trim(r.source), url: trim(r.source_url), sources: sourcesOf(r), ...(/^yes$/i.test(forCultivars) && { forCultivars: true }) });
  });

  const byIdAll = new Map(taxa.map((t) => [t.id, t]));
  const photos = new Map();
  photoRows.forEach((r, i) => {
    const where = `part-photos.csv row ${i + 2}`;
    const id = trim(r.taxon_id);
    const part = trim(r.part);
    if (!known('part-photos.csv', i, id)) return;
    if (!PHOTO_PARTS.includes(part)) return errors.push(`${where}: part must be one of ${PHOTO_PARTS.join(', ')}, got "${part}"`);
    const site = photoSite(r);
    if (!site) return errors.push(`${where}: ${PHOTO_SOURCES}`);
    const inat = site === 'iNaturalist';
    const flickr = site === 'Flickr';
    if (!FREE.test(trim(r.license))) return errors.push(`${where}: license "${trim(r.license)}" is not one that allows reuse with credit`);
    if (!trim(r.author)) return errors.push(`${where}: author is empty; credit is a condition of the license`);
    // What the photo shows that agrees with taxa.csv's record of that part:
    // written when the photo is chosen, so no photo goes in on its label
    // alone (docs/SPECIES-PAGES.md, "Choosing a photo").
    if (!trim(r.matches)) return errors.push(`${where}: matches is empty; say what the photo shows that agrees with taxa.csv for this part`);
    if (!photos.has(id)) photos.set(id, {});
    if (photos.get(id)[part]) return errors.push(`${where}: ${id} already has a ${part} photo`);
    // of_species: the photo is of the species a cultivar was selected from,
    // which taxa.csv does not list, so it cannot be borrowed from the
    // species' own page. Shown with the same "of the species" note.
    const ofSpecies = /^(yes|y|true)$/i.test(trim(r.of_species));
    if (ofSpecies) {
      const t = byIdAll.get(id);
      if (!t?.species || !(t.cultivar || t.infra)) return errors.push(`${where}: of_species is only for a cultivar or variety of a named species`);
    }
    photos.get(id)[part] = {
      title: trim(r.title), page: trim(r.page_url), image: trim(r.image_url), site,
      author: trim(r.author), license: trim(r.license), licenseUrl: trim(r.license_url),
      ...(ofSpecies && { inherited: true }),
    };
  });

  // Know it by, written: up to four tiles, each a label, the parts its photos
  // show (one, or two side by side: "flowers+fruit"), and a note in prose on
  // what tells the species apart by them. In file order.
  const knows = new Map();
  knowRows.forEach((r, i) => {
    const where = `know-it-by.csv row ${i + 2}`;
    const id = trim(r.taxon_id);
    if (!known('know-it-by.csv', i, id) || !sourced('know-it-by.csv', i, r)) return;
    const label = trim(r.label);
    const parts = trim(r.parts).split('+').map(trim).filter(Boolean);
    const text = trim(r.text);
    if (!label || !text) return errors.push(`${where}: label and text are both needed`);
    if (!parts.length || parts.length > 2) return errors.push(`${where}: parts must name one part or two joined by +, got "${trim(r.parts)}"`);
    const bad = parts.find((p) => !PHOTO_PARTS.includes(p));
    if (bad) return errors.push(`${where}: part must be one of ${PHOTO_PARTS.join(', ')}, got "${bad}"`);
    if (text.length > MAX_KNOW) warnings.push(`${where}: ${id}'s ${label.toLowerCase()} note runs to ${text.length} characters (keep it under ${MAX_KNOW})`);
    if (!knows.has(id)) knows.set(id, []);
    const forCultivars = trim(r.cultivars);
    if (forCultivars && !/^(yes|no|only)$/i.test(forCultivars)) return errors.push(`${where}: cultivars must be yes, no, only or blank, got "${forCultivars}"`);
    const onlyCultivars = /^only$/i.test(forCultivars);
    if (!onlyCultivars && knows.get(id).filter((k) => !k.onlyCultivars).length >= 4) return errors.push(`${where}: ${id} already has four Know it by tiles`);
    knows.get(id).push({ label, parts, text, source: trim(r.source), url: trim(r.source_url), sources: sourcesOf(r), ...(/^no$/i.test(forCultivars) && { notForCultivars: true }), ...(onlyCultivars && { onlyCultivars: true }) });
  });
  for (const [id, tiles] of knows) {
    for (const k of tiles) {
      const missing = k.parts.filter((p) => !photos.get(id)?.[p]);
      if (missing.length) warnings.push(`know-it-by.csv: ${id}'s ${k.label.toLowerCase()} tile has no ${missing.join(' or ')} photo of its own in part-photos.csv`);
    }
  }

  // Ecosystem connections: one summary (no heading), then the subheads in
  // file order. A paragraph marked cultivars "no" is not lent; a summary
  // marked "no" means none of it is.
  const ecology = new Map();
  ecologyRows.forEach((r, i) => {
    const where = `ecology.csv row ${i + 2}`;
    const id = trim(r.taxon_id);
    if (!known('ecology.csv', i, id) || !sourced('ecology.csv', i, r)) return;
    const heading = trim(r.heading);
    const text = trim(r.text);
    if (!text) return errors.push(`${where}: text is empty`);
    const forCultivars = trim(r.cultivars);
    if (forCultivars && !/^(yes|no)$/i.test(forCultivars)) return errors.push(`${where}: cultivars must be yes, no or blank, got "${forCultivars}"`);
    if (!ecology.has(id)) ecology.set(id, { summary: null, sections: [] });
    const e = ecology.get(id);
    const notForCultivars = /^no$/i.test(forCultivars);
    if (!heading) {
      if (e.summary) return errors.push(`${where}: ${id} already has a summary (the row with no heading)`);
      e.summary = text;
      e.summarySources = sourcesOf(r);
      if (notForCultivars) e.notForCultivars = true;
      return;
    }
    if (e.sections.some((x) => x.heading.toLowerCase() === heading.toLowerCase())) return errors.push(`${where}: ${id} already has a "${heading}" paragraph`);
    if (e.sections.length >= ECOLOGY_HEADS) return errors.push(`${where}: ${id} already has ${ECOLOGY_HEADS} subheads`);
    e.sections.push({ heading, text, sources: sourcesOf(r), ...(notForCultivars && { notForCultivars: true }) });
  });
  for (const [id, e] of ecology) {
    if (!e.summary) { errors.push(`ecology.csv: ${id} has no summary (a row with no heading)`); ecology.delete(id); continue; }
    const length = e.summary.length + e.sections.reduce((n, x) => n + x.text.length, 0);
    const short = e.sections.length <= ECOLOGY_SHORT_HEADS;
    const [min, max] = short ? ECOLOGY_SHORT_LENGTH : ECOLOGY_LENGTH;
    if (length < min || length > max) warnings.push(`ecology.csv: ${id}'s ecosystem connections run to ${length} characters (keep them to ${min}–${max}${short ? ' for the short form, a summary and up to two subheads; three or four subheads is the full form' : ''})`);
    const named = [e.summary, ...e.sections.map((x) => x.text)].map(namedSources).reduce((a, b) => ({ openers: a.openers + b.openers, mentions: a.mentions + b.mentions }), { openers: 0, mentions: 0 });
    const wording = [e.summary, ...e.sections.map((x) => x.text)].reduce((n, t) => n + databaseWording(t), 0);
    if (wording) warnings.push(`ecology.csv: ${id} uses database wording (${wording}: "tagged", "wildlife food source", "bee friendly", or "It lists/says ..." for a source); say what is known, or that it is not recorded`);
    if (named.openers || named.mentions > ECOLOGY_NAMED_MAX) warnings.push(`ecology.csv: ${id} names its sources in the text (${named.openers} sentence(s) open with one, ${named.mentions} mention(s); sources go in the source columns, see ECOSYSTEM-CONNECTIONS.md)`);
  }
  // Their photos: beside the summary (no heading) or a subhead the section
  // has, left or right, up to ECOLOGY_PHOTOS a species, sourced and licensed
  // as part photos are, each saying what it shows.
  ecologyPhotoRows.forEach((r, i) => {
    const where = `ecology-photos.csv row ${i + 2}`;
    const id = trim(r.taxon_id);
    if (!known('ecology-photos.csv', i, id)) return;
    const e = ecology.get(id);
    if (!e) return errors.push(`${where}: ${id} has no ecosystem connections in ecology.csv for it to sit beside`);
    const heading = trim(r.heading);
    if (heading && !e.sections.some((x) => x.heading === heading)) return errors.push(`${where}: ${id} has no "${heading}" subhead (blank puts it beside the summary)`);
    const side = trim(r.side).toLowerCase();
    if (!['left', 'right'].includes(side)) return errors.push(`${where}: side must be left or right, got "${trim(r.side)}"`);
    const caption = trim(r.caption);
    if (!caption) return errors.push(`${where}: caption is empty; name what the photo shows`);
    if (caption.length > 40) warnings.push(`${where}: caption "${caption}" is long; just the name of what it shows`);
    const site = photoSite(r);
    if (!site) return errors.push(`${where}: ${PHOTO_SOURCES}`);
    if (!FREE.test(trim(r.license))) return errors.push(`${where}: license "${trim(r.license)}" is not one that allows reuse with credit`);
    if (!trim(r.author)) return errors.push(`${where}: author is empty; credit is a condition of the license`);
    if (!trim(r.shows)) return errors.push(`${where}: shows is empty; say what the photo shows and how it was checked`);
    e.photos ??= [];
    if (e.photos.length >= ECOLOGY_PHOTOS) return errors.push(`${where}: ${id} already has ${ECOLOGY_PHOTOS} photos`);
    e.photos.push({ heading, side, caption, title: trim(r.title), page: trim(r.page_url), image: trim(r.image_url), site, author: trim(r.author), license: trim(r.license), licenseUrl: trim(r.license_url) });
  });
  const ecologyFor = (own, species) => {
    if (own) return { summary: own.summary, summarySources: own.summarySources, sections: own.sections, photos: own.photos ?? [] };
    if (!species || species.notForCultivars) return null;
    const sections = species.sections.filter((x) => !x.notForCultivars);
    // A photo goes with its paragraph: not lent where the paragraph is not.
    const photos = (species.photos ?? []).filter((p) => !p.heading || sections.some((x) => x.heading === p.heading));
    return { summary: species.summary, summarySources: species.summarySources, sections, photos, inherited: true };
  };

  // A cultivar's or variety's species: same genus and species, neither of its own.
  const speciesKey = (t) => `${t.genus}|${t.species}`;
  const speciesOf = new Map(taxa.filter((t) => t.species && !t.cultivar && !t.infra).map((t) => [speciesKey(t), t.id]));

  const byId = new Map(taxa.map((t) => [t.id, t]));
  // A part whose recorded color the cultivar changes (Crimson Cloud's red
  // flowers, where the species' are white) is not the species' to lend.
  // Compared by broad group, so "tan" and "brown" fruit, or "pink" and
  // "purple" redbud flowers, are the same thing described twice.
  const unlike = (t, species) => !species ? [] : [['flowers', 'flowerColor'], ['fruit', 'fruitColor']]
    .filter(([, key]) => t[key] && species[key] && !sameColor(t[key], species[key])).map(([part]) => part);

  const extras = new Map();
  for (const t of taxa) {
    const parent = t.cultivar || t.infra ? speciesOf.get(speciesKey(t)) : undefined;
    const habitat = habitats.get(t.id) ?? (parent && habitats.has(parent) ? { ...habitats.get(parent), inherited: true } : null);
    extras.set(t.id, {
      crownForm: forms.get(t.id) ?? (parent ? forms.get(parent) ?? null : null),
      habitat,
      facts: facts.get(t.id) ?? [],
      // The species' facts that hold for its cultivars too, shown after the cultivar's own.
      speciesFacts: parent ? (facts.get(parent) ?? []).filter((f) => f.forCultivars) : [],
      photos: partPhotos(photos.get(t.id), parent ? photos.get(parent) : undefined, unlike(t, byId.get(parent))),
      // Its own Know it by, or its species', marked inherited: a tile of the
      // species' is shown on a cultivar's page only where the cultivar shows
      // the species' photos of those parts (the page checks).
      // Not a tile marked cultivars "no": thorns on honeylocust, which its
      // planted cultivars lack.
      know: knowFor(knows.get(t.id), parent ? knows.get(parent) : undefined),
      // Its own Ecosystem connections, or its species' (marked inherited),
      // without the paragraphs marked not to hold for cultivars.
      ecology: ecologyFor(ecology.get(t.id), parent ? ecology.get(parent) : undefined),
    });
  }
  // A taxon named only to genus ("Ulmus sp.") shows a leaf of each species or
  // hybrid of that genus in the collection, most planted first, so a reader can
  // work out which one is in front of them. Each says whose leaf it is. A genus
  // with neither (forsythia: only a cultivar) shows its cultivars instead.
  const leafOf = (k) => ({ k, photo: extras.get(k.id)?.photos?.leaves });
  for (const t of taxa) {
    if (t.species || !t.genus || t.cultivar || !/\bspp?\.?$/.test(t.sci ?? "")) continue;
    const named = taxa.filter((k) => k.genus === t.genus && k.id !== t.id);
    const pick = (ks, ownOnly) => ks
      .map((k) => leafOf(k))
      .filter(({ photo }) => photo && !(ownOnly && photo.inherited))
      .sort((a, b) => (b.k.count ?? 0) - (a.k.count ?? 0) || a.k.id.localeCompare(b.k.id))
      .slice(0, 8);
    const species = named.filter((k) => k.species && !k.cultivar && !k.infra);
    const chosen = species.length ? pick(species, true) : pick(named, false);
    const kin = chosen.map(({ k, photo }) => ({
      id: k.id, common: k.common, count: k.count ?? 0, photo,
      sci: k.sci || `${k.genus} ${k.species}`,
    }));
    if (kin.length) extras.get(t.id).kin = kin;
  }
  return { extras, errors, warnings };
}

/**
 * A taxon's Know it by tiles. A species shows its own, but not those marked
 * cultivars "only" (spares for its cultivars: honeylocust's flowers, shown
 * where its thorns tile, marked "no", is not). A cultivar shows its own tiles
 * first, for the parts it differs in, then its species' (marked inherited)
 * for the parts its own do not cover, never those marked "no".
 */
function knowFor(own = [], species = []) {
  const mine = own.filter((k) => !k.onlyCultivars);
  if (!species.length) return mine.length ? mine : null;
  // In the species' order, each of its tiles replaced by the cultivar's own
  // for the same part; the cultivar's tiles for other parts come last.
  const all = [];
  const used = new Set();
  for (const k of species.filter((x) => !x.notForCultivars)) {
    const mineHere = mine.find((m) => !used.has(m) && m.parts.some((p) => k.parts.includes(p)));
    if (mineHere) { all.push(mineHere); used.add(mineHere); } else all.push({ ...k, inherited: true });
  }
  all.push(...mine.filter((m) => !used.has(m)));
  return all.length ? all : null;
}

const COLOR_GROUPS = [
  ['white', 'cream'],
  ['yellow', 'green', 'gold'],
  ['red', 'pink', 'purple', 'magenta', 'crimson'],
  ['brown', 'tan', 'bronze', 'black', 'blue', 'gray'],
  ['orange'],
  ['none'],
];
/** Whether two recorded colors ("yellow-green", "pink-purple") fall in a common group. */
function sameColor(a, b) {
  const groups = (c) => new Set(c.toLowerCase().split(/[-\s]+/).map((w) => COLOR_GROUPS.findIndex((g) => g.includes(w))).filter((i) => i >= 0));
  const ga = groups(a);
  return [...groups(b)].some((i) => ga.has(i)) || a === b;
}

/**
 * A taxon's photos, part by part: its own where it has one, else its
 * species' (marked inherited), so a cultivar that differs in one part, such as
 * Crimson King's purple leaves, needs only that part's photo. `inherited` on
 * the whole is true when every part shown is the species'. Not a part in
 * `unlike`: one whose recorded color the cultivar changes.
 */
function partPhotos(own = {}, species = {}, unlike = []) {
  const out = {};
  for (const part of PHOTO_PARTS) {
    if (own[part]) out[part] = own[part];
    else if (species[part] && !unlike.includes(part)) out[part] = { ...species[part], inherited: true };
  }
  const shown = PHOTO_PARTS.filter((p) => out[p]);
  if (!shown.length) return null;
  if (shown.every((p) => out[p].inherited)) out.inherited = true;
  return out;
}

/**
 * docs/PHOTO-GAPS.md lists the part photos still wanted, one unticked line
 * each, naming the taxon and part as (`taxon-id`, part). Returns a warning
 * for every line still unticked whose photo is now in part-photos.csv.
 */
export function staleGaps(markdown, extras) {
  const warnings = [];
  for (const m of String(markdown ?? '').matchAll(/^- \[ \] .*?\(`([a-z0-9-]+)`, (bark|leaves|flowers|fruit)\)/gms)) {
    const photos = extras.get(m[1])?.photos;
    if (photos?.[m[2]] && !photos[m[2]].inherited) {
      warnings.push(`docs/PHOTO-GAPS.md: ${m[1]} now has a ${m[2]} photo; tick its line off`);
    }
  }
  return warnings;
}
