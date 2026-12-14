/**
 * The illustration at the top of every species page (since December 2026):
 * one watercolour plate per taxon, kept out of the repository in a public
 * Cloudflare R2 bucket and named by taxon id.
 *
 * - <base>/<id>.png: the original plate, 1752 x 2336, the plant above its
 *   name and scientific name lettered at the foot. About 3.5 MB each.
 * - <base>/webp/<id>.webp: what the page loads. The plate cut square above
 *   its lettering (the page sets the name itself) and padded either side
 *   with the paper's colour, 1200 px, about 150 KB. Made by
 *   scripts/illustrations-webp.py and uploaded by hand.
 *
 * Until a WebP is uploaded the page falls back to the PNG, cropped to the
 * same square by CSS (.plate--png): heavier, and a tall tree's tip can be
 * clipped, but never a broken image. If the PNG is missing too (a taxon just
 * added to taxa.csv, its plate not yet painted), the plate is hidden
 * (.plate--none) and the card shows only the sizes.
 */
export const ILLUSTRATION_BASE = 'https://pub-343a19a2ab5a4b75a5b09e578c0d73fd.r2.dev';

/** The paper colour of the plates, which the band behind them matches. */
export const PLATE_PAPER = '#f7f4ec';

export function illustrationUrls(id, base = ILLUSTRATION_BASE) {
  const slug = encodeURIComponent(id);
  return { webp: `${base}/webp/${slug}.webp`, png: `${base}/${slug}.png` };
}
