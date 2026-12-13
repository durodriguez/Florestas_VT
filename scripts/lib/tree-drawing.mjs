/**
 * A drawing of a plant at maturity, for its species page, drawn to scale from
 * taxa.csv's mature height and spread, with a person beside it for scale and
 * a guide line every so many feet.
 *
 * Trees: a trunk, its main limbs and clusters of leaves. The crown's shape is
 * the species' crown form (data/crown-forms.csv): one of FORMS below. Without
 * one, conifers are a cone and everything else an oval. Shrubs: the same
 * leaves on several stems from the ground, in a mound unless a form is on
 * file. Ferns are fronds, grasses a fountain of blades under their plumes,
 * other perennials (irises) a fan of sword leaves, a banana a stem with its
 * paddle leaves, and a vine a sheet of leaves on a wall.
 *
 * Trees are all drawn at one scale, so their drawings compare. A smaller
 * plant gets a closer one (a frame 8, 16 or 20 ft tall instead of 40 or
 * more), so a 2 ft fern is more than a smudge beside the person.
 * Everything random is seeded by the taxon's id, so a species' drawing is the
 * same on every build. Light comes from the upper left: each cluster is
 * lighter on that side and darker beneath, and the crown as a whole darker
 * toward the lower right. No DOM here.
 */

/**
 * Pixels per foot, the same for every tree, so their drawings compare: a
 * small tree's frame is shorter, not its feet larger. A plant under 16 ft
 * that is not a tree is drawn closer (scaleFor()).
 */
const TREE_PX = 3.4;
const WIDTH = 300;

const CONIFERS = new Set(['Pinaceae', 'Cupressaceae', 'Taxaceae', 'Sciadopityaceae', 'Araucariaceae']);

/**
 * Each form: where the crown starts, as a share of the height up the trunk;
 * its half-width at each height through it (t from 0 at the crown's base to 1
 * at the top, as a share of half the spread); whether the trunk runs to the
 * top (a leader, as conifers have) or divides into main limbs, and where
 * those limbs reach (t again); and how dense the leaves are, 1 being full.
 * Weeping and tiered trees are built their own way.
 */
const FORMS = {
  rounded: { base: 0.3, leader: false, reach: [0.45, 0.9], density: 1, width: (t) => Math.sqrt(Math.max(0, 1 - (2 * t - 1) ** 2)) ** 0.75 },
  oval: { base: 0.22, leader: false, reach: [0.5, 0.92], density: 1, width: (t) => Math.sqrt(Math.max(0, 1 - ((t - 0.45) / (t < 0.45 ? 0.45 : 0.55)) ** 2)) },
  pyramidal: { base: 0.12, leader: true, density: 0.95, width: (t) => Math.min(1, 1.1 * (1 - t) ** 0.85) * (0.75 + 0.25 * Math.min(1, t * 5)) },
  conical: { base: 0.04, leader: true, density: 1.1, width: (t) => (1 - t) ** 0.95 },
  columnar: { base: 0.1, leader: true, density: 1.1, width: (t) => Math.sin(Math.PI * Math.min(1, t * 1.05)) ** 0.35 },
  spreading: { base: 0.4, leader: false, reach: [0.25, 0.75], density: 0.65, width: (t) => Math.sqrt(Math.max(0, 1 - t ** 1.6)) * (0.85 + 0.15 * Math.min(1, t * 4)) },
  vase: { base: 0.32, leader: false, reach: [0.6, 0.95], density: 0.9, width: (t) => (0.12 + 0.88 * Math.sin((Math.min(1, t * 1.35) * Math.PI) / 2)) * Math.sqrt(Math.max(0, 1 - Math.max(0, (t - 0.74) / 0.26) ** 2)) },
  weeping: { base: 0.6, leader: false },
  tiered: { base: 0.22, leader: true },
  // A shrub's dome, widest a third of the way up, its leaves near the ground.
  mounded: { base: 0.06, leader: false, reach: [0.35, 0.85], density: 1, width: (t) => Math.sqrt(Math.max(0, 1 - ((t - 0.3) / (t < 0.3 ? 0.62 : 0.7)) ** 2)) },
  // Not trees or shrubs: each is built its own way.
  fronds: {},
  fountain: {},
  sword: {},
  paddle: {},
  // A vine on a wall: leaves from the ground nearly to its top, thinning to a
  // ragged edge there.
  climbing: { base: 0.02, density: 0.85, width: (t) => (t < 0.8 ? 1 : Math.sqrt(Math.max(0, 1 - ((t - 0.8) / 0.2) ** 2))) },
};
export const CROWN_FORMS = Object.keys(FORMS);

const FERN_FAMILIES = new Set(['Pteridaceae', 'Dryopteridaceae', 'Athyriaceae', 'Onocleaceae', 'Thelypteridaceae', 'Polypodiaceae', 'Osmundaceae', 'Aspleniaceae']);
const TREE_TYPES = new Set(['deciduous-tree', 'evergreen-tree']);
/** The forms a tree or shrub may take from crown-forms.csv. */
const WOODY_FORMS = new Set(['rounded', 'oval', 'pyramidal', 'conical', 'columnar', 'spreading', 'vase', 'weeping', 'tiered', 'mounded']);

/** Greens, light to dark. */
const DECIDUOUS = ['#b2d488', '#93bf6a', '#77a852', '#5e9040', '#477733', '#355e28', '#264720'];
const EVERGREEN = ['#8fb27a', '#6f985e', '#557f4b', '#43693e', '#345633', '#284529', '#1c341e'];
/** A grass's or an iris's blades, a little blue or yellow beside the leaves of a tree. */
const BLADES = ['#bccf8f', '#a0b979', '#86a266', '#6d8b55', '#577545', '#435e37', '#31472a'];
const IRIS = ['#a9c19a', '#8aa77f', '#6f8f68', '#587a56', '#466646', '#365238', '#283e2b'];
const PLUME = '#cdb88a';

/** A small, seedable random number generator (mulberry32). */
function random(seed) {
  let a = 0;
  for (const ch of seed) a = (Math.imul(a, 31) + ch.charCodeAt(0)) | 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * The drawing's form. A tree or shrub takes the one on file, else a tree is a
 * cone if a conifer and an oval if not, and a shrub a mound. The rest go by
 * type and family: ferns, grasses, a banana, a vine, and any other perennial
 * (the irises) a fan of sword leaves.
 */
export function crownForm(taxon) {
  const woody = !taxon.type || TREE_TYPES.has(taxon.type) || taxon.type === 'shrub';
  if (woody && taxon.crownForm && WOODY_FORMS.has(taxon.crownForm)) return taxon.crownForm;
  if (!woody && taxon.crownForm && FORMS[taxon.crownForm]) return taxon.crownForm;
  if (taxon.type === 'vine') return 'climbing';
  if (taxon.type === 'grass') return 'fountain';
  if (taxon.type === 'perennial' || taxon.type === 'annual') {
    if (FERN_FAMILIES.has(taxon.family)) return 'fronds';
    if (taxon.family === 'Musaceae') return 'paddle';
    return 'sword';
  }
  if (taxon.type === 'shrub') return 'mounded';
  if (!TREE_TYPES.has(taxon.type) && taxon.type) return 'mounded';
  return CONIFERS.has(taxon.family) ? 'conical' : 'oval';
}

/**
 * Pixels per foot, the frame's height in feet and its guide lines' spacing.
 * Trees: 3.4 px to the foot, a frame of 40 ft or more, a guide every 20 ft.
 * Anything else under 16 ft: a frame of 8, 16 or 20 ft, the same height on
 * the page as a tree's smallest frame, and a guide every 2, 4 or 5 ft.
 */
export function scaleFor(heightFt, isTree) {
  const small = isTree ? null : heightFt <= 5 ? [8, 2] : heightFt <= 12 ? [16, 4] : heightFt <= 16 ? [20, 5] : null;
  if (small) return { px: (40 * TREE_PX) / small[0], frameFt: small[0], step: small[1] };
  return { px: TREE_PX, frameFt: Math.max(40, Math.ceil((heightFt + 8) / 20) * 20), step: 20 };
}

const f1 = (v) => v.toFixed(1);
const curve = (a, b, bend) => `M${f1(a[0])} ${f1(a[1])}Q${f1((a[0] + b[0]) / 2 + bend[0])} ${f1((a[1] + b[1]) / 2 + bend[1])} ${f1(b[0])} ${f1(b[1])}`;

/**
 * The drawing as SVG, or '' when there is nothing to draw it from: no mature
 * height or spread on file. typical: a genus page's stand-in size, the median
 * of its species' ({ heightFt, spreadFt, of }), drawn when it has none of
 * its own.
 */
export function treeDrawing(taxon, { typical = null } = {}) {
  const isTree = TREE_TYPES.has(taxon.type);
  const own = taxon.matureHeightFt && taxon.matureSpreadFt;
  const h = own ? taxon.matureHeightFt : typical?.heightFt;
  const w = own ? taxon.matureSpreadFt : typical?.spreadFt;
  if (!h || !w || taxon.type === 'unknown') return '';
  const rnd = random(taxon.id);
  const name = crownForm(taxon);
  const form = FORMS[name];
  const conifer = CONIFERS.has(taxon.family);
  const shrub = !isTree && WOODY_FORMS.has(name);
  const palette = taxon.type === 'evergreen-tree' || (shrub && conifer) ? EVERGREEN : DECIDUOUS;
  const { px: PX, frameFt, step } = scaleFor(h, isTree);
  const H = Math.round(frameFt * PX) + 24;
  const ground = H - 12;
  const half = Math.min((w * PX) / 2, WIDTH / 2 - 30);
  const cx = WIDTH / 2 - 8;
  const top = ground - h * PX;
  const base = ground - h * PX * (form.base ?? 0);
  const trunkW = Math.max(2.5, Math.min(7, half / 9));
  const out = [];

  for (let ft = 0; ft <= frameFt; ft += step) {
    const y = ground - ft * PX;
    out.push(`<line class="td-guide" x1="30" x2="${WIDTH - 4}" y1="${f1(y)}" y2="${f1(y)}"/><text class="td-ft" x="26" y="${f1(y + 3)}" text-anchor="end">${ft} ft</text>`);
  }
  out.push(`<ellipse class="td-shade" cx="${cx}" cy="${ground}" rx="${f1(half * 1.05)}" ry="4"/>`);

  const herb = { fronds, fountain, sword, paddle }[name];
  if (herb) out.push(herb({ rnd, cx, ground, top, half, palette }));
  else {
    // The size of a cluster of leaves, a little larger on a larger tree.
    const R = 11 * Math.max(0.7, Math.min(1.25, Math.sqrt(half * (ground - top)) / 110));
    /** Clusters of leaves: { x, y, r, sx, sy } (sx, sy stretch its dabs). */
    const clusters = [];
    /** Wood: paths with a width. */
    const wood = [];
    /** Points on the main limbs, for twigs to start from. */
    const holds = [];
    const limb = (a, b, width, bend = [0, 0], steps = 6) => {
      wood.push({ d: curve(a, b, bend), width });
      for (let i = 1; i <= steps; i++) {
        const s = i / steps;
        const mx = (a[0] + b[0]) / 2 + bend[0];
        const my = (a[1] + b[1]) / 2 + bend[1];
        holds.push([(1 - s) ** 2 * a[0] + 2 * (1 - s) * s * mx + s * s * b[0], (1 - s) ** 2 * a[1] + 2 * (1 - s) * s * my + s * s * b[1]]);
      }
    };

    if (name === 'weeping') {
      // A trunk to about three fifths of the height; limbs arch up and over
      // from it and hang in curtains, some nearly to the ground.
      const fork = base;
      limb([cx, ground], [cx, fork], trunkW, [0, 0], 4);
      const arches = 8;
      for (let i = 0; i < arches; i++) {
        const dir = i % 2 ? 1 : -1;
        const out1 = half * (0.25 + 0.75 * ((Math.floor(i / 2) + 1) / (arches / 2))) * (0.85 + rnd() * 0.2);
        const peak = [cx + dir * out1 * 0.45, top + rnd() * (fork - top) * 0.25];
        const end = [cx + dir * out1, ground - h * PX * (0.08 + rnd() * 0.3)];
        wood.push({ d: `M${f1(cx)} ${f1(fork)}Q${f1(peak[0])} ${f1(peak[1] - 10)} ${f1(end[0])} ${f1(end[1])}`, width: Math.max(0.8, trunkW * 0.35) });
        // Leaves along the arch's fall: from its top down its curtain.
        for (let s = 0.35; s <= 1; s += 0.09) {
          const x = (1 - s) ** 2 * cx + 2 * (1 - s) * s * peak[0] + s * s * end[0];
          const y = (1 - s) ** 2 * fork + 2 * (1 - s) * s * (peak[1] - 10) + s * s * end[1];
          clusters.push({ x: x + (rnd() - 0.5) * 4, y, r: R * 0.75, sx: 0.55, sy: 1.5 });
        }
      }
    } else if (name === 'tiered') {
      // An old white pine: a trunk to the top, level limbs at uneven heights,
      // each a long flat spray, longer on one side, and a small irregular top.
      limb([cx, ground], [cx, top + R * 0.5], trunkW, [0, 0], 2);
      const tiers = Math.max(4, Math.round((base - top) / (R * 2.1)));
      for (let i = 0; i < tiers; i++) {
        const y = base - ((i + 0.5) / tiers) * (base - top) + (rnd() - 0.5) * R * 0.8;
        const reach = half * (0.5 + 0.5 * (1 - i / tiers)) * (0.75 + rnd() * 0.45);
        const side = rnd() < 0.5 ? -1 : 1;
        for (const dir of [side, -side]) {
          const len = dir === side ? reach : reach * (0.35 + rnd() * 0.5);
          wood.push({ d: curve([cx, y + 2], [cx + dir * len, y - len * 0.08], [0, 3]), width: Math.max(0.9, trunkW * 0.45) });
          // A spray is thicker near the trunk, and tufted: clusters a little
          // above and below the limb, and now and then a gap.
          for (let d = R * 0.5; d < len; d += R * 0.7) {
            if (rnd() < 0.12) continue;
            const thick = 1 - (d / len) * 0.5;
            clusters.push({ x: cx + dir * d, y: y - d * 0.08 - R * (0.2 + rnd() * 0.5) * thick, r: R * (0.6 + rnd() * 0.4) * thick, sx: 1.45, sy: 0.75 });
            if (rnd() < 0.6 * thick) clusters.push({ x: cx + dir * (d + R * 0.3), y: y - d * 0.08 - R * (0.75 + rnd() * 0.4) * thick, r: R * 0.55 * thick, sx: 1.3, sy: 0.8 });
          }
        }
      }
      // The top: a few uneven tufts, often leaning, as a pine's does once its
      // leader stops outgrowing its side branches.
      const lean = (rnd() - 0.5) * R * 1.6;
      for (let i = 0; i < 6; i++) clusters.push({ x: cx + lean * (1 - i / 6) + (rnd() - 0.5) * R * 1.6, y: top + R * (0.5 + i * 0.55), r: R * (0.55 + rnd() * 0.25), sx: 1.4, sy: 0.75 });
    } else {
      // Clusters spread through the outline, kept apart so gaps show the wood.
      const inside = (x, y) => {
        if (y < top || y > base) return false;
        return Math.abs(x - cx) <= half * form.width((base - y) / (base - top));
      };
      const gap = R * (form.density >= 1 ? 1.2 : 1.45);
      const want = Math.round(Math.min(80, Math.max(8, (form.density * (half * 2) * (base - top)) / (R * R * 2.3))));
      for (let tries = 0; clusters.length < want && tries < want * 80; tries++) {
        const x = cx - half + rnd() * half * 2;
        const y = top + rnd() * (base - top);
        if (!inside(x, y) || clusters.some((c) => Math.hypot(c.x - x, c.y - y) < gap)) continue;
        // A conifer's sprays are flat; a shrubby one's (a yew, a mugo pine)
        // less so, as it is clipped or dense.
        const flat = conifer || name === 'spreading';
        const sx = !flat ? 1 : shrub ? 1.25 : 1.45;
        const sy = !flat ? 1 : shrub ? 0.85 : 0.7;
        clusters.push({ x, y, r: R * (0.8 + rnd() * 0.4), sx, sy });
      }
      if (name === 'climbing') {
        // The wall, a little wider and taller than the vine, and stems
        // wandering up it from the ground.
        out.push(`<rect class="td-wall" x="${f1(cx - half - 6)}" y="${f1(top - 8)}" width="${f1(half * 2 + 12)}" height="${f1(ground - top + 8)}"/>`);
        const stems = 3 + Math.floor(rnd() * 3);
        for (let i = 0; i < stems; i++) {
          let at = [cx + (rnd() - 0.5) * half * 0.8, ground];
          const reach = ground - (ground - top) * (0.55 + rnd() * 0.4);
          while (at[1] > reach) {
            const next = [Math.max(cx - half, Math.min(cx + half, at[0] + (rnd() - 0.5) * half * 0.7)), at[1] - (ground - top) * (0.1 + rnd() * 0.08)];
            limb(at, next, 1.3, [(rnd() - 0.5) * 6, 0], 3);
            at = next;
          }
        }
        for (const c of clusters) c.sy = 0.8;
      } else if (shrub) {
        // Several stems from the ground, fanning out into the crown, then
        // twigs from those to the clusters.
        const n = 5 + Math.floor(rnd() * 4);
        const reach = form.reach ?? [0.35, 0.85];
        for (let i = 0; i < n; i++) {
          const side = (i / (n - 1)) * 2 - 1;
          const t = reach[0] + rnd() * (reach[1] - reach[0]);
          const y = base - t * (base - top);
          const x = cx + side * half * form.width(t) * (0.5 + rnd() * 0.35);
          limb([cx + side * trunkW * 0.8, ground], [x, y], Math.max(0.9, trunkW * 0.4), [side * half * 0.05, 0], 5);
        }
        for (const c of clusters) {
          if (rnd() > 0.55) continue;
          const from = holds.reduce((best, p) => (Math.hypot(p[0] - c.x, p[1] - c.y) < Math.hypot(best[0] - c.x, best[1] - c.y) ? p : best), holds[0]);
          wood.push({ d: curve(from, [c.x, c.y], [0, -2]), width: Math.max(0.6, trunkW * 0.2) });
        }
      } else if (form.leader) {
        // A trunk to the top, and branches out from it, rising or, on
        // conifers, sloping down.
        limb([cx, ground], [cx, top + R * 0.4], trunkW, [0, 0], 2);
        for (const c of clusters) {
          if (rnd() > 0.6) continue;
          const from = [cx, Math.min(base, c.y + Math.abs(c.x - cx) * (conifer ? -0.12 : 0.3))];
          wood.push({ d: curve(from, [c.x, c.y], [0, conifer ? 2 : -3]), width: Math.max(0.7, trunkW * 0.3 * Math.min(1, Math.abs(c.x - cx) / half + 0.3)) });
        }
      } else {
        // A trunk to where it divides, then three to five main limbs, then
        // twigs from those to the clusters.
        const fork = base - (base - top) * 0.12;
        limb([cx, ground], [cx, fork], trunkW, [0, 0], 2);
        const n = 3 + Math.floor(rnd() * 3);
        for (let i = 0; i < n; i++) {
          const side = n === 1 ? 0 : (i / (n - 1)) * 2 - 1;
          const t = form.reach[0] + rnd() * (form.reach[1] - form.reach[0]);
          const y = base - t * (base - top);
          const x = cx + side * half * form.width(t) * (0.55 + rnd() * 0.3);
          limb([cx + side * trunkW * 0.3, fork], [x, y], trunkW * (0.75 - 0.2 * Math.abs(side)), [side * half * 0.06, 0]);
        }
        for (const c of clusters) {
          if (rnd() > 0.55) continue;
          const from = holds.reduce((best, p) => (Math.hypot(p[0] - c.x, p[1] - c.y) < Math.hypot(best[0] - c.x, best[1] - c.y) ? p : best), holds[0]);
          wood.push({ d: curve(from, [c.x, c.y], [0, -2]), width: Math.max(0.6, trunkW * 0.22) });
        }
      }
    }
    // Wood first, widest last so the trunk is clean over its limbs' ends.
    wood.sort((a, b) => a.width - b.width);
    out.push(`<g class="td-limb">${wood.map((p) => `<path d="${p.d}" stroke-width="${f1(p.width)}"/>`).join('')}</g>`);
    if (!shrub && name !== 'climbing') out.push(`<path class="td-trunk" d="M${f1(cx - trunkW * 0.6)} ${ground}L${f1(cx - trunkW * 0.42)} ${f1(Math.min(ground - 4, base))}L${f1(cx + trunkW * 0.42)} ${f1(Math.min(ground - 4, base))}L${f1(cx + trunkW * 0.6)} ${ground}Z"/>`);

    // ---- leaves: a dark heart to each cluster, then dabs lit from the upper left
    const spanX = half * 2 || 1;
    const spanY = ground - top || 1;
    const dabs = [];
    for (const c of clusters) {
      const wholeAt = (x, y) => 0.45 * ((x - (cx - half)) / spanX) + 0.75 * ((y - top) / spanY);
      dabs.push({ x: c.x + c.r * 0.12, y: c.y + c.r * 0.15, r: c.r * 0.78, sx: c.sx, sy: c.sy, shade: Math.min(palette.length - 1, 4 + Math.round(wholeAt(c.x, c.y) * 2)), z: 0 });
      const n = Math.round(6 + rnd() * 5);
      for (let i = 0; i < n; i++) {
        const a = rnd() * Math.PI * 2;
        const d = Math.sqrt(rnd()) * c.r * 0.85;
        const x = c.x + Math.cos(a) * d * c.sx;
        const y = c.y + Math.sin(a) * d * c.sy;
        const local = ((Math.cos(a) + Math.sin(a)) / 1.41) * (d / c.r);
        const shade = Math.max(0, Math.min(palette.length - 1, Math.round(0.4 + wholeAt(x, y) * 3.4 + local * 2 + (rnd() - 0.5) * 1.1)));
        dabs.push({ x, y, r: c.r * (0.28 + rnd() * 0.24), sx: c.sx, sy: c.sy, shade, z: 1 + (palette.length - shade) });
      }
    }
    // Within the whole crown: the dark hearts first, then dark dabs, then light.
    dabs.sort((a, b) => a.z - b.z || a.y - b.y);
    for (const d of dabs) {
      out.push(`<ellipse cx="${f1(d.x)}" cy="${f1(d.y)}" rx="${f1(d.r * d.sx)}" ry="${f1(d.r * d.sy)}" fill="${palette[d.shade]}"/>`);
    }
  }

  // A person, 6 ft tall, beside the plant: drawn at a tree's scale, then
  // scaled about their feet for a closer frame.
  const k = PX / TREE_PX;
  const px = Math.min(WIDTH - 8 - 4 * k, cx + half + 8 + 8 * k);
  const ph = 6 * TREE_PX;
  // About their feet, 2.1 px above the ground line at a tree's scale.
  const grow = k === 1 ? '' : ` transform="matrix(${f1(k)} 0 0 ${f1(k)} ${f1(px * (1 - k))} ${f1((ground - 2.1) * (1 - k))})"`;
  out.push(`<g class="td-person"${grow}><circle cx="${px}" cy="${f1(ground - ph + 2.2)}" r="2.2"/><path d="M${f1(px - 2.4)} ${f1(ground - ph + 5)}h4.8l1.2 7.4h-1.6l-.9-5v${f1(ph - 9.5)}h-1.7v-8.2h-.4v8.2h-1.7v-${f1(ph - 9.5)}l-.9 5h-1.6z"/></g>`);
  out.push(`<line class="td-ground" x1="8" x2="${WIDTH - 4}" y1="${ground}" y2="${ground}"/>`);

  const what = own ? `a ${taxon.common.toLowerCase()}` : `a typical ${taxon.common.toLowerCase()}`;
  const where = name === 'climbing' ? ' climbing a wall' : '';
  return `<svg class="tree-drawing" viewBox="0 0 ${WIDTH} ${H}" role="img" aria-label="Drawing of ${what} at maturity${where}, about ${h} ft tall and ${w} ft wide, beside a person">${out.join('')}</svg>`;
}

// ---- plants that are not trees, shrubs or vines -------------------------------
// Each takes { rnd, cx, ground, top, half, palette } and returns SVG.

/** A point on a quadratic curve a-c-b at s, and its unit tangent and normal there. */
function along(a, c, b, s) {
  const p = [(1 - s) ** 2 * a[0] + 2 * (1 - s) * s * c[0] + s * s * b[0], (1 - s) ** 2 * a[1] + 2 * (1 - s) * s * c[1] + s * s * b[1]];
  const tx = 2 * (1 - s) * (c[0] - a[0]) + 2 * s * (b[0] - c[0]);
  const ty = 2 * (1 - s) * (c[1] - a[1]) + 2 * s * (b[1] - c[1]);
  const len = Math.hypot(tx, ty) || 1;
  return { p, t: [tx / len, ty / len], n: [-ty / len, tx / len] };
}

/** A leaf along the curve a-c-b, its half-width at s given by width(s), as a filled path. */
function blade(a, c, b, width, fill, from = 0) {
  const left = [];
  const right = [];
  for (let i = 0; i <= 16; i++) {
    const s = from + (i / 16) * (1 - from);
    const { p, n } = along(a, c, b, s);
    const w = width(s);
    left.push(`${f1(p[0] + n[0] * w)} ${f1(p[1] + n[1] * w)}`);
    right.push(`${f1(p[0] - n[0] * w)} ${f1(p[1] - n[1] * w)}`);
  }
  return `<path d="M${left.join('L')}L${right.reverse().join('L')}Z" fill="${fill}"/>`;
}

/**
 * A fern: fronds from a crown at the ground, the middle ones upright, the
 * outer ones arching out and lower, each a stalk and then leaflets in pairs,
 * longest a third of the way up the blade and tapering to its tip.
 */
function fronds({ rnd, cx, ground, top, half, palette }) {
  const H = ground - top;
  const n = 7 + Math.floor(rnd() * 3);
  const dirs = Array.from({ length: n }, (_, i) => (i / (n - 1)) * 2 - 1 + (rnd() - 0.5) * 0.15)
    .sort((a, b) => Math.abs(b) - Math.abs(a));
  const out = [];
  const pinna = Math.max(2.5, Math.min(H * 0.18, half * 0.42));
  for (const dir of dirs) {
    const lean = Math.abs(dir);
    const a = [cx + dir * half * 0.06, ground];
    const b = [cx + dir * half * (0.9 + rnd() * 0.15), ground - H * (0.4 + 0.58 * (1 - lean ** 1.3)) * (0.92 + rnd() * 0.08)];
    const c = [cx + dir * half * 0.3, ground - H * (1.05 - 0.2 * lean)];
    out.push(`<path d="${curve(a, b, [c[0] - (a[0] + b[0]) / 2, c[1] - (a[1] + b[1]) / 2])}" fill="none" stroke="${palette[5]}" stroke-width="0.9"/>`);
    for (let s = 0.22; s <= 0.99; s += 0.07) {
      const u = (s - 0.22) / 0.78;
      const size = pinna * (u < 0.3 ? 0.55 + (0.45 * u) / 0.3 : ((1 - u) / 0.7) ** 0.8);
      if (size < 0.6) continue;
      const { p, t, n: nrm } = along(a, c, b, s);
      for (const side of [1, -1]) {
        // Each leaflet points a little toward the tip.
        const dx = nrm[0] * side * 0.85 + t[0] * 0.5;
        const dy = nrm[1] * side * 0.85 + t[1] * 0.5;
        const l = Math.hypot(dx, dy);
        const ex = p[0] + (dx / l) * size * 0.5;
        const ey = p[1] + (dy / l) * size * 0.5;
        const deg = (Math.atan2(dy, dx) * 180) / Math.PI;
        const shade = Math.max(0, Math.min(palette.length - 1, Math.round(1 + u * 1.5 + (side > 0 === dir > 0 ? 1.2 : 0) + lean + (rnd() - 0.5))));
        out.push(`<ellipse cx="${f1(ex)}" cy="${f1(ey)}" rx="${f1(size * 0.5)}" ry="${f1(Math.max(0.7, size * 0.24))}" transform="rotate(${f1(deg)} ${f1(ex)} ${f1(ey)})" fill="${palette[shade]}"/>`);
      }
    }
  }
  return out.join('');
}

/**
 * A grass: a fountain of thin blades arching out from a narrow base, to about
 * three fifths of the height, and flowering stalks above them to the full
 * height, each with its plume.
 */
function fountain({ rnd, cx, ground, top, half }) {
  const H = ground - top;
  const out = [];
  const blades = [];
  for (let i = 0; i < 70; i++) {
    const r = rnd() * 2 - 1;
    const dir = Math.sign(r) * Math.abs(r) ** 0.8;
    const lean = Math.abs(dir);
    const tall = H * 0.78 * (0.7 + 0.3 * (1 - lean)) * (0.85 + rnd() * 0.15);
    const a = [cx + dir * half * 0.12, ground];
    const b = [cx + dir * half * (0.3 + 0.75 * lean), ground - tall * (0.95 - 0.55 * lean ** 1.2)];
    const c = [cx + dir * half * (0.08 + 0.6 * lean), ground - tall * 1.2];
    blades.push({ d: curve(a, b, [c[0] - (a[0] + b[0]) / 2, c[1] - (a[1] + b[1]) / 2]), shade: Math.min(BLADES.length - 1, Math.max(0, Math.round(1 + lean * 2 + (dir > 0 ? 1 : 0) + (rnd() - 0.5) * 2))) });
  }
  // The dark blades behind, the light ones in front.
  blades.sort((x, y) => y.shade - x.shade);
  // Flowering stalks, behind the blades at their base.
  const stalks = 7 + Math.floor(rnd() * 4);
  for (let i = 0; i < stalks; i++) {
    const dir = (i / (stalks - 1)) * 2 - 1 + (rnd() - 0.5) * 0.2;
    const a = [cx + dir * half * 0.06, ground];
    const b = [cx + dir * half * 0.6, top + H * (0.02 + rnd() * 0.08) + Math.abs(dir) * H * 0.1];
    out.push(`<path d="${curve(a, b, [dir * 2, 0])}" fill="none" stroke="#a6956a" stroke-width="0.8"/>`);
    const { p, t } = along(a, [(a[0] + b[0]) / 2 + dir * 2, (a[1] + b[1]) / 2], b, 0.9);
    const deg = (Math.atan2(t[1], t[0]) * 180) / Math.PI;
    out.push(`<ellipse cx="${f1(p[0])}" cy="${f1(p[1])}" rx="${f1(H * 0.09)}" ry="${f1(Math.max(1.2, H * 0.02))}" transform="rotate(${f1(deg)} ${f1(p[0])} ${f1(p[1])})" fill="${PLUME}"/>`);
  }
  const thick = f1(Math.max(1, Math.min(1.8, half * 0.06)));
  out.push(...blades.map((bl) => `<path d="${bl.d}" fill="none" stroke="${BLADES[bl.shade]}" stroke-width="${thick}" stroke-linecap="round"/>`));
  return out.join('');
}

/** An iris, or a perennial like it: a fan of narrow, pointed sword leaves, the outer ones lower and leaning out. */
function sword({ rnd, cx, ground, top, half }) {
  const H = ground - top;
  const n = 15 + Math.floor(rnd() * 5);
  const wide = Math.max(1.4, Math.min(3.5, half * 0.09));
  const dirs = Array.from({ length: n }, () => rnd() * 2 - 1).sort((a, b) => Math.abs(b) - Math.abs(a));
  return dirs.map((dir) => {
    const lean = Math.abs(dir);
    const a = [cx + dir * half * 0.15, ground];
    const b = [cx + dir * half * 0.95, ground - H * (0.62 + 0.38 * (1 - lean ** 2)) * (0.88 + rnd() * 0.12)];
    const c = [(a[0] + b[0]) / 2 - dir * half * 0.12, (a[1] + b[1]) / 2 - H * 0.08];
    const shade = Math.max(0, Math.min(IRIS.length - 1, Math.round(1 + lean * 2.5 + (dir > 0 ? 1 : 0) + (rnd() - 0.5) * 1.5)));
    return blade(a, c, b, (s) => wide * (1 - s ** 2.5), IRIS[shade]);
  }).join('');
}

/**
 * A banana: a stem of rolled leaf bases to about half its height, its broad
 * paddle leaves fanning out from the top, the lower ones arching down, and a
 * younger, shorter stem beside it, as a clump has.
 */
function paddle({ rnd, cx, ground, top, half, palette }) {
  const H = ground - top;
  const out = [];
  const plant = (x, tall, leaves, reach, shadeBy) => {
    const stemTop = ground - tall * 0.55;
    const sw = Math.max(2.5, half * 0.16) * (tall / H);
    out.push(`<path d="M${f1(x - sw)} ${ground}L${f1(x - sw * 0.7)} ${f1(stemTop + 3)}L${f1(x + sw * 0.7)} ${f1(stemTop + 3)}L${f1(x + sw)} ${ground}Z" fill="#7c8a4b"/>`);
    const L = tall * 0.5;
    // Fanning out from the top of the stem: the newest leaf upright in the
    // middle, the older ones lower and arching out and down. The outer ones
    // first, so the upright ones are in front.
    const order = Array.from({ length: leaves }, (_, i) => (i / (leaves - 1)) * 2 - 1).sort((p, q) => Math.abs(q) - Math.abs(p));
    for (const d of order) {
      const ang = Math.sign(d) * Math.abs(d) ** 0.8 * 1.45 + (rnd() - 0.5) * 0.12;
      const lean = Math.abs(Math.sin(ang));
      const a = [x, stemTop];
      const out1 = Math.sin(ang) * Math.max(reach, L * 0.75) * (0.85 + rnd() * 0.15);
      const b = [x + out1, stemTop - Math.cos(ang) * L + lean ** 1.5 * L * 0.45];
      const c = [x + out1 * 0.45, stemTop - L * (0.7 - 0.3 * lean)];
      const shade = Math.max(0, Math.min(palette.length - 1, Math.round(shadeBy + lean * 2 + (d > 0 ? 1 : 0) + (rnd() - 0.5))));
      out.push(blade(a, c, b, (s) => L * 0.17 * Math.sin(Math.PI * Math.min(0.96, (s - 0.18) / 0.82 + 0.05)) ** 0.45, palette[shade], 0.18));
      out.push(`<path d="${curve(a, b, [c[0] - (a[0] + b[0]) / 2, c[1] - (a[1] + b[1]) / 2])}" fill="none" stroke="#c4d39a" stroke-width="0.7"/>`);
    }
  };
  plant(cx + half * 0.5, H * 0.5, 5, half * 0.55, 2);
  plant(cx, H, 8, half, 1);
  return out.join('');
}
