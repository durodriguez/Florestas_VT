/**
 * The UVM Trees landing page, at the top of the site (/uvmtrees/ on Pages,
 * December 2026): what the inventory is and a card for each way into it, the
 * map explorer, the field guide, the species pages and the walks. Generated
 * by `npm run data` beside the species pages, sharing their header and
 * stylesheet, so its counts come from the data rather than being typed in.
 *
 * Every link is relative, so the page works under any base path.
 */

import { esc, shell } from './species-pages.mjs';

/**
 * The four photos across the top: campus trees, from the survey photos in
 * public/photos/, cut down to 360 px wide in public/landing/ so the front page
 * stays light. Each links to its species page. The cards' pictures are in the
 * same folder, 1080 x 675 (16:10) screenshots of each tool: the explorer
 * with a ginkgo open (UVM-0778), the red maple species page, and for the field
 * guide and walks two phone screens each (Around you and a tree; the walks
 * list and a stop on Giants of the Green), framed on a pale green ground.
 */
export const LANDING_PHOTOS = [
  { file: 'red-maple.webp', taxon: 'acer-rubrum', name: 'Red maple', plant: 'UVM-1736' },
  { file: 'swamp-white-oak.webp', taxon: 'quercus-bicolor', name: 'Swamp white oak', plant: 'UVM-1099' },
  { file: 'honeylocust.webp', taxon: 'gleditsia-triacanthos-inermis', name: 'Thornless honeylocust', plant: 'UVM-0621' },
  { file: 'white-pine.webp', taxon: 'pinus-strobus', name: 'Eastern white pine', plant: 'UVM-2777' },
];

const n = (x) => Number(x).toLocaleString('en-US');

/**
 * A link to a tree at the top of the site goes to the map. The QR labels
 * encode publicUrl + "?plant=UVM-0058", and wherever the site's top is (the
 * landing page here, or a forwarding page on GitHub Pages), that has to keep
 * opening the tree. Tracking parameters a link-shortener adds do not count.
 */
const FORWARD = `<script>
  (function () {
    var q = new URLSearchParams(location.search);
    var mine = [];
    q.forEach(function (v, k) { if (!/^(utm_|fbclid$|gclid$)/.test(k)) mine.push(k); });
    if (mine.length) location.replace('explorer/' + location.search + location.hash);
  })();
</script>
`;

const CSS = `<style>
  .lp-hero { background: var(--band); border-bottom: 1px solid var(--border); }
  .lp-hero-in { max-width: 1040px; margin: 0 auto; padding: 44px 24px 36px; display: grid; grid-template-columns: 1.25fr 1fr; gap: 32px; align-items: center; }
  .lp-hero .eyebrow { font-size: 12px; letter-spacing: .08em; text-transform: uppercase; color: var(--dim); margin: 0 0 8px; }
  .lp-hero h1 { padding: 0; border: 0; font-size: 44px; line-height: 1.05; margin: 0 0 14px; }
  .lp-hero .lede { font-size: 19px; line-height: 1.5; margin: 0 0 22px; }
  .lp-stats { display: flex; gap: 10px; flex-wrap: wrap; margin: 0; padding: 0; list-style: none; }
  .lp-stats li { background: var(--bg); border: 1px solid var(--border); border-radius: 10px; padding: 8px 14px; text-align: center; }
  .lp-stats b { display: block; font-size: 20px; }
  .lp-stats span { font-size: 13px; color: var(--dim); }
  .lp-stats b.inf { font-size: 28px; line-height: 31px; }
  .lp-photos { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; }
  .lp-photos a { display: block; border-radius: 10px; overflow: hidden; background: var(--sunk); }
  .lp-photos img { display: block; width: 100%; height: auto; aspect-ratio: 3/4; object-fit: cover; }
  .lp-why { max-width: 1040px; margin: 0 auto; padding: 36px 24px 0; }
  .lp-why h2 { font-size: 24px; margin: 0 0 12px; padding: 0; border: 0; background: none; text-transform: none; letter-spacing: 0; color: var(--ink); }
  .lp-why .cols { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
  .lp-why p { margin: 0; line-height: 1.6; }
  .lp-wrap { max-width: 1040px; margin: 0 auto; padding: 36px 24px 48px; }
  .lp-wrap h2 { font-size: 24px; margin: 0 0 6px; padding: 0; border: 0; background: none; text-transform: none; letter-spacing: 0; color: var(--ink); }
  .lp-wrap > p.sub { color: var(--dim); margin: 0 0 22px; }
  .lp-tools { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; list-style: none; margin: 0; padding: 0; }
  .lp-tool { position: relative; display: flex; flex-direction: column; height: 100%; box-sizing: border-box; border: 1px solid var(--border); border-radius: 14px; overflow: hidden; background: var(--bg); transition: box-shadow .15s, transform .15s; }
  .lp-tool:hover { box-shadow: 0 6px 22px rgba(0,0,0,.08); transform: translateY(-1px); }
  .lp-tool .shot { aspect-ratio: 16 / 10; background: var(--sunk) center top/cover no-repeat; border-bottom: 1px solid var(--border); }
  .lp-tool .body { padding: 16px 18px 18px; display: flex; flex-direction: column; gap: 8px; flex: 1; }
  .lp-tool h3 { margin: 0; font-size: 20px; display: flex; align-items: baseline; gap: 10px; }
  .lp-tool .tag { font-size: 12px; font-weight: 600; color: var(--green); background: var(--mint); border-radius: 999px; padding: 2px 9px; }
  .lp-tool p { margin: 0; line-height: 1.5; }
  .lp-tool .walks { margin: 2px 0 0; padding: 0; list-style: none; font-size: 14px; color: var(--dim); position: relative; z-index: 1; }
  .lp-tool .walks li::before { content: "•"; color: var(--gold); margin-right: 7px; font-weight: 700; }
  .lp-tool .walks a { color: inherit; }
  /* The card's main link covers the whole card; the walk links sit above it. */
  .lp-tool .go { margin-top: auto; padding-top: 6px; font-weight: 600; color: var(--green); text-decoration: none; }
  .lp-tool .go::after { content: ""; position: absolute; inset: 0; }
  html.dark .lp-tool .go { color: #8fd1ab; }
  .lp-about { margin-top: 36px; display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
  .lp-about > div { background: var(--note); border-radius: 12px; padding: 18px 20px; }
  .lp-about h3 { margin: 0 0 6px; font-size: 13px; letter-spacing: .08em; text-transform: uppercase; color: var(--note-ink); }
  .lp-about p { margin: 0; line-height: 1.5; }
  .lp-about a { color: var(--green); }
  .lp-foot { border-top: 1px solid var(--border); color: var(--dim); font-size: 14px; }
  .lp-foot div { max-width: 1040px; margin: 0 auto; padding: 18px 24px 28px; }
  @media (max-width: 760px) {
    .lp-hero-in { grid-template-columns: 1fr; padding: 28px 18px 24px; gap: 20px; }
    .lp-hero h1 { font-size: 34px; }
    .lp-hero .lede { font-size: 17px; }
    .lp-photos { order: -1; }
    .lp-why { padding: 26px 18px 0; }
    .lp-why .cols { grid-template-columns: 1fr; gap: 12px; }
    .lp-wrap { padding: 26px 18px 36px; }
    .lp-tools, .lp-about { grid-template-columns: 1fr; }
  }
</style>
`;

/**
 * @param {object} args
 * @param {{ plants: number, species: number }} args.counts
 *   standing plants on the map and species with at least one of them
 * @param {{ id: string, name: string, stops: number }[]} args.tours
 * @param {string} args.base   the site's base path, for the header's link home
 * @param {object} args.config data/config.json
 */
export function renderLandingPage({ counts, tours, base, config }) {
  const photos = LANDING_PHOTOS.map((p) => `<a href="species/${encodeURIComponent(p.taxon)}/" title="${esc(p.name)}, ${esc(p.plant)}"><img src="landing/${esc(p.file)}" alt="${esc(p.name)} on campus" width="360" height="478"></a>`).join('\n      ');
  const walks = tours.map((t) => `<li><a href="fieldguide/?walk=${encodeURIComponent(t.id)}">${esc(t.name)}</a>: ${n(t.stops)} stops</li>`).join('\n          ');

  const body = `<section class="lp-hero">
  <div class="lp-hero-in">
    <div>
      <p class="eyebrow">${esc(config.institution)}</p>
      <h1>UVM Campus Trees</h1>
      <p class="lede">From the giants of the University Green to the white pines of Redstone. Explore them on the map, learn to recognize their traits, or follow a guided walk.</p>
      <ul class="lp-stats">
        <li><b>${n(counts.plants)}</b><span>plants mapped</span></li>
        <li><b>${n(counts.species)}</b><span>species</span></li>
        <li title="What trees and plants give us and our fellow species is past counting"><b class="inf">∞</b><span>value</span></li>
      </ul>
    </div>
    <div class="lp-photos">
      ${photos}
    </div>
  </div>
</section>
<section class="lp-why">
  <h2>Why our trees matter</h2>
  <div class="cols">
    <p>Trees are a large part of what makes the UVM campus what it is. American elms once arched over the University Green, until Dutch elm disease took most of them in the 1960s and 70s. What grows here now is a mix of Vermont natives and trees from Europe and Asia, from the old silver maples and red oaks on the Green to the white pines of Redstone.</p>
    <p>They earn their place. Trees shade buildings and paths and cool the air around them on hot days. Their crowns catch rain and their roots help it soak into the ground before it reaches the storm drains, and they give birds, insects and other animals food and shelter.</p>
    <p>They are also a living collection to learn from, and the tools below are made for that. A student can learn to tell a red oak from a pin oak by its leaves and acorns, a class can follow a walk stop by stop, and anyone curious can look up a tree they pass every day and find out where it comes from and what lives on it.</p>
  </div>
</section>
<main class="lp-wrap">
  <h2>Explore</h2>
  <p class="sub">Four ways into the same inventory. Each one links to the others.</p>
  <ul class="lp-tools">
    <li><div class="lp-tool">
      <div class="shot" style="background-image:url(landing/explorer.webp)"></div>
      <div class="body">
        <h3>Map Explorer <span class="tag">Desktop</span></h3>
        <p>The whole inventory on one map. Search by name or tag number, filter by campus area, family, origin, trunk size or flowering month, and export what you find.</p>
        <a class="go" href="explorer/">Open the map ›</a>
      </div>
    </div></li>
    <li><div class="lp-tool">
      <div class="shot" style="background-image:url(landing/fieldguide.webp)"></div>
      <div class="body">
        <h3>Field Guide <span class="tag">Phone</span></h3>
        <p>Made for standing under a tree. It shows the plants around you, what each one looks like this month, and how far away the notable ones are.</p>
        <a class="go" href="fieldguide/">Open the field guide ›</a>
      </div>
    </div></li>
    <li><div class="lp-tool">
      <div class="shot" style="background-image:url(landing/species.webp)"></div>
      <div class="body">
        <h3>Species</h3>
        <p>A page for each of the ${n(counts.species)} species on campus: how to know it by its bark, leaves, flowers and fruit, where it grows on campus and in the wild, and what lives on it.</p>
        <a class="go" href="species/">Browse all species ›</a>
      </div>
    </div></li>
    <li><div class="lp-tool">
      <div class="shot" style="background-image:url(landing/walk.webp)"></div>
      <div class="body">
        <h3>Tree Walks</h3>
        <p>Short guided routes with a note at every stop. Your phone shows the next tree, how far it is and which way to go.</p>
        <ul class="walks">
          ${walks}
        </ul>
        <a class="go" href="fieldguide/?tab=walks">See the walks ›</a>
      </div>
    </div></li>
  </ul>
  <div class="lp-about">
    <div>
      <h3>About the inventory</h3>
      <p>Built from UVM's tree surveys, checked on the ground and against aerial imagery. Positions, names and sizes are corrected as trees are revisited. <a href="about-sources/">Where the information comes from</a>.</p>
    </div>
    <div>
      <h3>Spot a mistake?</h3>
      <p>A tree that is gone, misnamed or in the wrong place: write to <a href="mailto:${esc(config.contactEmail)}">${esc(config.contactEmail)}</a> with its tag number.</p>
    </div>
  </div>
</main>
<footer class="lp-foot"><div>${esc(config.siteName)} · ${esc(config.institution)}</div></footer>`;

  return shell({
    title: 'UVM Campus Trees',
    description: `Every mapped tree, shrub and vine on the ${config.institution} campus: a map, a field guide, species pages and tree walks.`,
    base, body, root: './', allSpecies: false, head: FORWARD + CSS,
  });
}
