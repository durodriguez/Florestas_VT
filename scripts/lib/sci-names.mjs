/**
 * Scientific names in prose: written in italics, everywhere on the site.
 *
 * The prose files (Know it by, Ecosystem connections, facts, habitat, captions
 * and the descriptive columns of taxa.csv) are plain text, and plain text
 * cannot carry italics. So a name is marked in the data the way Markdown
 * marks emphasis, between asterisks:
 *
 *   the wild banana *Musa itinerans* is pollinated by ...
 *   the hybrid *Quercus* × *schuettei*; *Syringa reticulata* subsp. *pekinensis*
 *   mining bees (*Andrena*), the genus *Cedrus*
 *
 * Only the Latin is italic: a hybrid sign, a rank (subsp., var., f.) and a
 * cultivar in quotes stay upright, so each part is marked on its own.
 *
 * proseHtml() renders the markup and plainProse() strips it, for alt text,
 * meta descriptions and anything else that is not HTML. unmarkedNames() is
 * the check: it lists every known name written without the markup, and the
 * test suite runs it over every prose file (tests/sci-names.test.ts), so new
 * text cannot bring the fault back. markNames() adds the markup, for
 * scripts/italicize-names.mjs.
 *
 * Which words are names: every taxon in taxa.csv, and data/sci-names.csv for
 * the rest (other plants, and the insects, fungi, bacteria and animals the
 * ecology text names). A genus written alone is a name too, so the genus of
 * every name is known; sci-names.csv's "common" rows list the phrases where a
 * genus word is part of a common or proper name and stays upright (Magnolia
 * scale, an insect; Sequoia National Park).
 *
 * Pure and dependency-free, so the site's own code can import it as well.
 */

/** Markup for italics: text between asterisks, on one line. */
const MARKED = /\*([^*\n]+?)\*/g;
const RANKS = '(?:subsp\\.|ssp\\.|var\\.|f\\.)';
const HYBRID = '(?:×|x)';
const reEsc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** HTML for a prose value: escaped, with *marked* names in italics. */
export function proseHtml(text, esc) {
  return esc(String(text ?? '')).replace(MARKED, '<i>$1</i>');
}

/** The same value as plain text, markup removed. */
export function plainProse(text) {
  return String(text ?? '').replace(MARKED, '$1');
}

/**
 * The names to look for: from taxa.csv rows (genus, species, infraspecific)
 * and sci-names.csv rows (name, kind: species | genus | common).
 */
export function nameIndex(taxa = [], extra = []) {
  const species = new Map(); // genus -> Set of epithets
  const genera = new Set();
  const common = [];
  const add = (g, e) => {
    if (!g) return;
    genera.add(g);
    if (e) (species.get(g) ?? species.set(g, new Set()).get(g)).add(e);
  };
  for (const t of taxa) {
    // A hybrid genus (× Chitalpa) and "sp." placeholders are not epithets.
    const sp = (t.species ?? '').trim();
    add((t.genus ?? '').trim(), /^[a-z][a-z-]+$/.test(sp) ? sp : '');
  }
  for (const r of extra) {
    const name = (r.name ?? '').trim();
    if (r.kind === 'common') { common.push(name); continue; }
    const [g, e] = name.replace(/ (?:×|x) /, ' ').split(' ');
    add(g, r.kind === 'genus' ? '' : e);
  }
  const epithets = new Set([...species.values()].flatMap((s) => [...s]));
  const byLength = (a, b) => b.length - a.length || a.localeCompare(b);
  const generaAlt = [...genera].sort(byLength).map(reEsc).join('|');
  const epithetAlt = [...epithets].sort(byLength).map(reEsc).join('|');
  // One pattern finds all three shapes, longest first: Genus [×] epithet
  // [rank epithet], an abbreviated G. epithet, and a genus on its own.
  const pattern = new RegExp(
    `(?<![\\w*'’-])(?:(${generaAlt})(?: (${HYBRID}) ([a-z][a-z-]+))?(?: (${RANKS}) ([a-z][a-z-]+))?|([A-Z])\\. (${epithetAlt}))(?![\\w*-])`,
    'g',
  );
  const commonPattern = common.length
    ? new RegExp(`(?<![\\w-])(?:${common.sort(byLength).map(reEsc).join('|')})(?![\\w-])`, 'g')
    : null;
  return { species, genera, epithets, common, pattern, commonPattern };
}

/** Spans of text that must be left alone: existing markup and common names. */
function skipSpans(text, index) {
  const spans = [];
  for (const m of text.matchAll(MARKED)) spans.push([m.index, m.index + m[0].length]);
  if (index.commonPattern) for (const m of text.matchAll(index.commonPattern)) spans.push([m.index, m.index + m[0].length]);
  return spans;
}

/** Every name in the text, as matches with what to italicize. */
function findNames(text, index) {
  const skip = skipSpans(text, index);
  const inSkip = (a, b) => skip.some(([s, e]) => a < e && b > s);
  const out = [];
  for (const m of text.matchAll(index.pattern)) {
    const [whole, genus, hybrid, epithet, rank, infra, initial, abbrEpithet] = m;
    const start = m.index;
    const end = start + whole.length;
    if (inSkip(start, end)) continue;
    if (initial) {
      // G. epithet: only where a genus with that initial has the epithet.
      const ok = [...index.species].some(([g, eps]) => g[0] === initial && eps.has(abbrEpithet));
      if (ok) out.push({ start, end, text: whole, parts: [[`${initial}. ${abbrEpithet}`]] });
      continue;
    }
    const known = index.species.get(genus);
    // A lowercase word after a genus is an epithet only when it is one we
    // know (Musa itinerans); otherwise the genus stands alone and the next
    // word is English (Andrena bees), which the pattern's lookahead allows.
    if (epithet && hybrid && !known?.has(epithet)) {
      out.push({ start, end: start + genus.length, text: genus, parts: [[genus]] });
      continue;
    }
    const parts = [];
    let shown = genus;
    if (hybrid) { parts.push([genus], [` ${hybrid} `, false], [epithet]); shown += ` ${hybrid} ${epithet}`; }
    if (rank) { parts.push([` ${rank} `, false], [infra]); shown += ` ${rank} ${infra}`; }
    out.push({ start, end: start + shown.length, text: shown, parts: parts.length ? parts : [[shown]] });
  }
  // The pattern stops at the genus when a plain epithet follows; take the
  // epithet too when it is one of that genus's.
  for (const n of out) {
    if (n.parts.length !== 1 || n.text.includes(' ')) continue;
    const after = text.slice(n.end).match(new RegExp(`^ ([a-z][a-z-]+)(?: (${RANKS}) ([a-z][a-z-]+))?(?![\\w*-])`));
    if (!after || !index.species.get(n.text)?.has(after[1])) continue;
    const binomial = `${n.text} ${after[1]}`;
    if (after[2] && !inSkip(n.end, n.end + after[0].length)) {
      n.parts = [[binomial], [` ${after[2]} `, false], [after[3]]];
      n.text = `${binomial} ${after[2]} ${after[3]}`;
    } else {
      n.parts = [[binomial]];
      n.text = binomial;
    }
    n.end = n.start + n.text.length;
  }
  return out;
}

/** Names written without markup: [{ text, start }]. Empty when all is well. */
export function unmarkedNames(text, index) {
  return findNames(String(text ?? ''), index).map((n) => ({ text: n.text, start: n.start }));
}

/** The text with every unmarked name marked. Leaves marked names alone. */
export function markNames(text, index) {
  const s = String(text ?? '');
  let out = '';
  let at = 0;
  for (const n of findNames(s, index)) {
    out += s.slice(at, n.start) + n.parts.map(([p, italic = true]) => (italic ? `*${p}*` : p)).join('');
    at = n.end;
  }
  return out + s.slice(at);
}

/**
 * The prose columns that are shown on the site, file by file. A column added
 * to a page belongs here too, so the check covers it.
 */
export const PROSE_COLUMNS = {
  'taxa.csv': ['description', 'fun_fact', 'bark_profile', 'pest_resistance', 'soil_preference', 'lifespan'],
  'know-it-by.csv': ['text', 'source'],
  'facts.csv': ['fact', 'source'],
  'habitat.csv': ['habitat', 'distribution', 'source'],
  'ecology.csv': ['text', 'source'],
  'ecology-photos.csv': ['caption'],
  'tours.csv': ['description'],
  'tour-stops.csv': ['note'],
};
