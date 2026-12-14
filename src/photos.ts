/**
 * Where a photo actually lives.
 *
 * Photos are the one part of this project with no ceiling: every tree wants at
 * least one, many want several, and re-photographing is something you do
 * forever. A repository is the wrong container for that — it keeps every
 * version of every file permanently, so it grows by the size of every photo
 * there has *ever* been, and a published GitHub Pages site stops at 1 GB.
 *
 * So the address is configurable. Leave `photoBaseUrl` blank and photos come
 * from the site's own `photos/` folder, which is what happens today. Set it to
 * UVM web space or object storage and they come from there instead, at which
 * point the repository holds only filenames — about thirty characters each —
 * and stops growing however many photos exist.
 *
 * Moving them later is one line in data/config.json, not a migration.
 */

/** A photo already given as a full address is used as it stands. */
const ABSOLUTE = /^https?:\/\//i;

export function photoUrl(file: string, base: string, photoBaseUrl = ''): string {
  if (!file) return '';
  // Lets one collection mix sources — a species photo hosted elsewhere
  // alongside survey photos from the configured home.
  if (ABSOLUTE.test(file)) return file;
  const root = photoBaseUrl ? photoBaseUrl.replace(/\/+$/, '') + '/' : `${base}photos/`;
  return root + encodeURIComponent(file);
}

const MONTHS = ['', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/**
 * "2026-09-01" as "Sep 2026", for the line under a photo.
 *
 * The month is as precise as this wants to be. A reader wants to know how old
 * the picture is, not which Tuesday it was taken on — and a photo with no
 * date gets no line rather than a guess, because a caption is the one place a
 * guess would be invisible.
 *
 * The date is the survey's, which is the photo's. A later survey that took no
 * photo does not hide an earlier one, but the caption keeps the earlier
 * survey's date (`photoOn`), never the newer one's.
 *
 * Mirrored by photoTaken() in scripts/lib/species-pages.mjs, which cannot
 * import this — src/ is TypeScript compiled by Vite, scripts/ is plain .mjs.
 */
export function photoTaken(date: string | null): string {
  const m = /^(\d{4})-(\d{2})/.exec(date ?? '');
  if (!m) return '';
  const month = MONTHS[Number(m[2])];
  return month ? `${month} ${m[1]}` : '';
}

/**
 * Every photo of a plant, newest first, each with the visit that took it.
 * The panel shows a strip of them under the main photo once there are two or
 * more; the newest is the one already shown.
 */
export function photoSeries(
  plant: { photo: string | null; photoOn: string | null; surveyedOn: string | null; history: Array<{ photo: string | null; surveyedOn: string }> },
): Array<{ file: string; on: string | null }> {
  const seen = new Set<string>();
  const out: Array<{ file: string; on: string | null }> = [];
  for (const o of [...plant.history].reverse()) {
    if (o.photo && !seen.has(o.photo)) {
      seen.add(o.photo);
      out.push({ file: o.photo, on: o.surveyedOn });
    }
  }
  // A plant with a single visit carries no history; its photo is still one.
  if (plant.photo && !seen.has(plant.photo)) out.unshift({ file: plant.photo, on: plant.photoOn ?? plant.surveyedOn });
  return out;
}

/** the species plate, standing in for a tree with no photo of its own. */
export const ILLUSTRATION_BASE = 'https://pub-343a19a2ab5a4b75a5b09e578c0d73fd.r2.dev';
export function plateUrl(taxonId: string): { webp: string; png: string } {
  const slug = encodeURIComponent(taxonId);
  return { webp: `${ILLUSTRATION_BASE}/webp/${slug}.webp`, png: `${ILLUSTRATION_BASE}/${slug}.png` };
}

/**
 * The image a full-size viewer shows for `small`. A plate's WebP is cropped
 * square and leaves off the names lettered at its foot, so a plate carries
 * the whole PNG in data-full: the viewer shows the WebP at once and swaps in
 * the PNG, names and all, once it has loaded (as the species pages do).
 */
export function showFull(big: HTMLImageElement, small: HTMLImageElement): void {
  big.src = small.currentSrc || small.src;
  const full = small.dataset.full;
  if (!full || full === big.src) return;
  const loader = new Image();
  loader.onload = () => { if (big.isConnected) big.src = full; };
  loader.src = full;
}
