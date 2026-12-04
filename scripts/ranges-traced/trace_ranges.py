"""
Native ranges traced by hand from a published map, for the species no
dataset maps: written to data/ranges/traced/<species>.json and drawn on its
species page as the European and East Asian ranges are
(scripts/lib/europe-range-map.mjs), framed to the range.

One so far: common buckthorn, from Figure 1 of Kurylo, Knight, Stewart and
Endress 2007, "Rhamnus cathartica: native and naturalized distribution and
habitat preferences", Journal of the Torrey Botanical Society 134: 420-430,
https://doi.org/10.3159/1095-5674(2007)134[420:RCNAND]2.0.CO;2 . Caudullo
et al. do not map it, and it is not native to the US for Little's atlas.

How it was traced (December 2026). The figure is drawn in plain longitude
and latitude. Its 1091 x 669 pixel image was fitted to Natural Earth's
country outlines (data/ranges/europe/basemap.json) by matching borders, to
within a quarter of a pixel on average (about 3 km): FIGURE below is that
fit. The hatched range's outline is a polygon of straight lines; its corners
were read off the figure, magnified, in the figure's pixels (RANGES below).
Where the outline runs under a coastline, the corners are set out at sea and
the range is cut to the land, so the coast is Natural Earth's. Islands are
as the figure has them: Sicily in; the Balearics, Corsica, Sardinia, Crete,
Cyprus and the Aegean islands out, as the paper's text says.

Kew's World Checklist (WCVP, downloaded December 2026) mostly agrees; it
also counts Portugal and Lebanon-Syria as native, and not Afghanistan or
Turkmenistan, where the figure reaches. The page's Distribution stays general.

Run: python3 scripts/ranges-traced/trace_ranges.py   (npm run ranges:traced)
Needs shapely (scripts/ranges-asia/requirements.txt); no network.
"""

import json
import os

from shapely.geometry import MultiPolygon, Polygon, shape
from shapely.ops import unary_union

ROOT = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
OUT = os.path.join(ROOT, 'data', 'ranges', 'traced')
BASEMAP = os.path.join(ROOT, 'data', 'ranges', 'europe', 'basemap.json')

# Figure pixel (x, y) from (lng, lat): x = a + b*lng + c*lat, y = d + e*lng + f*lat.
FIGURE = {
    'rhamnus-cathartica': (175.98173, 9.95452, -0.00028, 754.20978, -0.00070, -9.94152),
}

# The range's outline, corner by corner, in the figure's pixels; one list per piece.
RANGES = {
    'rhamnus-cathartica': {
        'species': 'Rhamnus cathartica',
        'figure': 'Kurylo et al. 2007, Fig. 1',
        'pieces': [
            # Europe and Asia: north along 61.5 N from western Norway, to the Ob
            # at 56.7 N, round the Altai, south through Xinjiang to Afghanistan,
            # west through Iran, the Caucasus and northern Turkey, then out at
            # sea round Greece's south, Italy and Sicily (leaving out Corsica and
            # Sardinia), the Spanish outline, and round France and Britain.
            [(220, 141.5), (250, 142.7), (300, 144), (345, 146), (388.3, 150), (463.3, 151.3),
             (510, 161.7), (560, 162.3), (790, 162.3), (830, 166.7), (1000, 190.7), (1043.3, 209.3),
             (1069.3, 247.3), (1066.7, 256.7), (1030, 290), (1000, 305), (946.7, 331.7),
             (926.7, 351.7), (920, 370), (890, 391), (860, 408.3), (830, 420), (801.7, 425.7),
             (776.7, 421.7), (731.7, 403.3), (706.7, 380), (693.3, 370.7), (660, 372.3), (620, 380),
             (600, 377), (579, 352.5), (550, 358.3), (490, 358.3), (470, 350), (454.7, 349.2),
             (437.8, 351.6), (415, 353), (400, 354.2), (381.7, 363.3), (375, 372), (332, 393),
             (300, 388), (285, 376), (285, 331), (275, 321), (230, 320), (215, 327), (208.8, 333.8),
             (173.75, 358), (169.5, 360), (148, 374.25), (130, 361.25), (127, 343), (141.25, 336.25),
             (150, 323), (150, 318), (150, 300), (120, 275), (110, 258), (115, 240), (125, 225),
             (140, 222), (148, 215.6), (162, 212), (185, 212), (225, 178)],
            # Central Ireland.
            [(85.8, 216.5), (96.7, 217.7), (100, 220.4), (113.3, 228.5), (107.9, 234.2), (95, 225.4),
             (89.2, 225.2), (80, 222), (80, 214)],
            # The mountains of Morocco and Algeria.
            [(137.3, 427.3), (150, 405), (145, 398), (180, 392), (220, 382), (256.7, 382),
             (256.7, 396.7), (231.7, 396.7), (215, 404), (180, 425.7), (170, 426.7)],
        ],
    },
}


def to_lnglat(fit, x, y):
    a, b, c, d, e, f = fit
    det = b * f - c * e
    dx, dy = x - a, y - d
    return ((f * dx - c * dy) / det, (b * dy - e * dx) / det)


def land():
    base = json.load(open(BASEMAP))
    return unary_union([shape({'type': 'MultiPolygon', 'coordinates': c['polygons']}).buffer(0)
                        for c in base['countries']])


def rounded(ring):
    out = []
    for x, y in ring:
        p = [round(x, 2), round(y, 2)]
        if not out or out[-1] != p:
            out.append(p)
    return out


def main():
    os.makedirs(OUT, exist_ok=True)
    ground = land()
    for key, spec in RANGES.items():
        fit = FIGURE[key]
        outline = unary_union([Polygon([to_lnglat(fit, x, y) for x, y in piece]) for piece in spec['pieces']])
        cut = outline.intersection(ground)
        # Leave out slivers along the coast (under about 500 km²) and simplify to about 2 km.
        parts = [g for g in getattr(cut, 'geoms', [cut]) if g.geom_type == 'Polygon' and g.area > 0.05]
        cut = MultiPolygon(parts).simplify(0.02).buffer(0)
        polys = [g for g in getattr(cut, 'geoms', [cut]) if g.geom_type == 'Polygon']
        polys.sort(key=lambda g: -g.area)
        doc = {
            'species': spec['species'],
            'source': 'traced',
            'figure': spec['figure'],
            'range': [[rounded(g.exterior.coords)] + [rounded(h.coords) for h in g.interiors] for g in polys],
            'absent': [],
            'points': [],
        }
        with open(os.path.join(OUT, f'{key}.json'), 'w') as fh:
            json.dump(doc, fh, separators=(',', ':'))
            fh.write('\n')
        print(f'{key}: {len(polys)} pieces')


if __name__ == '__main__':
    main()
