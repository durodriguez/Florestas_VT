"""Make a short "source pack" for each species, so a checker reads a few thousand
characters of the sources that usually matter instead of fetching whole pages.

Usage: python3 scripts/ecology-tools/fetch_sources.py $WORK id1 id2 ...
Writes $WORK/src/<id>.txt. Needs network (curl with the session's CA bundle).

Sources tried, in this order (each is skipped quietly if its page is not found):
  1. Tallamy's list (Pollinator Partnership reprint, Jan 2022): the genus count
  2. Forest Service FEIS species review (wildlife, insects, seed and fire passages)
  3. Silvics of North America (seed, habitat, enemies, shade passages)
  4. Illinois Wildflowers: the plant's page, its insect table, its flower-visitor table
  5. NC State Plant Toolbox
  6. Trees and Shrubs Online
  7. Missouri Botanical Garden Plant Finder (needs the extra certificate in this
     folder; see README.md, "Sources that do not open")

Each section opens with the address it came from. Text is filtered to sentences
that mention animals, insects, plants it grows with, fire, shade or seed, and
capped, so a pack is about 10,000 to 20,000 characters. It is a starting point,
not a complete record: a checker still searches for anything missing, and must
say which claims came from the pack and which from its own searches.
"""
import csv, os, re, subprocess, sys
from html.parser import HTMLParser

CA = '/root/.ccr/ca-bundle.crt'
# Missouri Botanical Garden's server leaves out its intermediate certificate;
# trusting that one file (TLS checking stays on) makes the site readable.
MOBOT_EXTRA = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'geotrust-tls-rsa-ca-g1.pem')
MOBOT = 'https://www.missouribotanicalgarden.org/PlantFinder/'
TALLAMY = 'https://pollinator.org/pollinator.org/assets/globals/Valuable-Plants-for-Lepidoptera-Species-Jan-2022-LS.pdf'
KEYS = re.compile(
    r"\b(eat|eats|eaten|ate|feed|feeds|fed|forag\w*|brows\w*|graz\w*|gnaw\w*|nest\w*|roost\w*|cavit\w*|den\b|dens\b|"
    r"cover|habitat|bird\w*|mammal\w*|squirrel\w*|mice|mouse|vole\w*|deer|moose|elk|bear\w*|fox\w*|rabbit\w*|hare\w*|"
    r"beaver\w*|porcupine\w*|turkey\w*|grouse|quail|pheasant\w*|duck\w*|jay\w*|woodpecker\w*|sapsucker\w*|warbler\w*|"
    r"thrush\w*|robin\w*|waxwing\w*|bat\b|bats\b|insect\w*|caterpillar\w*|larva\w*|moth\w*|butterfl\w*|beetle\w*|"
    r"weevil\w*|borer\w*|aphid\w*|gall\w*|sawfl\w*|bee\b|bees\b|bumble\w*|wasp\w*|fl(y|ies)\b|pollinat\w*|nectar|pollen|"
    r"mycorrhiz\w*|fung\w*|disease\w*|fire|burn\w*|shade|tolerant|intolerant|succession\w*|seral|climax|seed\w*|"
    r"disperse\w*|cache\w*|sprout\w*|sucker\w*|flood\w*|stream\w*|bank\w*|erosion|litter|soil\w*|palatab\w*|"
    r"Tallamy|host|hosts)\b", re.I)


def curl(url, binary=False, ca=None):
    try:
        r = subprocess.run(['curl', '-s', '-L', '--cacert', ca or CA, '-m', '45', '-A', 'ecology-source-pack/1.0', '-w', '\n%{http_code}', url],
                           capture_output=True, timeout=60)
    except Exception:
        return None
    body, _, code = r.stdout.rpartition(b'\n')
    if code.strip() != b'200':
        return None
    return body if binary else body.decode('utf-8', 'replace')


class Text(HTMLParser):
    def __init__(self):
        super().__init__(); self.out = []; self.skip = 0
    def handle_starttag(self, t, a):
        if t in ('script', 'style', 'nav', 'footer', 'noscript'): self.skip += 1
        if t in ('p', 'br', 'li', 'tr', 'h1', 'h2', 'h3', 'h4', 'div'): self.out.append('\n')
    def handle_endtag(self, t):
        if t in ('script', 'style', 'nav', 'footer', 'noscript'): self.skip = max(0, self.skip - 1)
        if t in ('td', 'th'): self.out.append(' | ')
    def handle_data(self, d):
        if not self.skip: self.out.append(d.replace('\n', ' '))


def text(html):
    p = Text(); p.feed(html)
    t = re.sub(r'&nbsp;|\xa0', ' ', ''.join(p.out))
    t = re.sub(r'[ \t]+', ' ', t)
    return re.sub(r'\n\s*\n+', '\n', t).strip()


def keep(t, cap):
    """Keep sentences that mention the things a checker looks for, up to cap characters."""
    out, n = [], 0
    for para in t.split('\n'):
        for s in re.split(r'(?<=[.;:])\s+(?=[A-Z])', para):
            s = s.strip()
            if 25 < len(s) < 700 and KEYS.search(s):
                out.append(s); n += len(s) + 1
                if n >= cap: return '\n'.join(out) + '\n[cut at cap]'
    return '\n'.join(out)


def tallamy(genus, cache):
    p = os.path.join(cache, 'tallamy.txt')
    if not os.path.exists(p):
        b = curl(TALLAMY, binary=True)
        if not b: return None
        open(os.path.join(cache, 'tallamy.pdf'), 'wb').write(b)
        subprocess.run(['pdftotext', '-layout', os.path.join(cache, 'tallamy.pdf'), p])
    if not os.path.exists(p): return None
    for line in open(p, errors='replace'):
        m = re.match(r'\s*' + re.escape(genus) + r'\s+(.+?)\s{2,}(\d+)\s*$', line)
        if m: return f"{genus} ({m.group(1).strip()}): {m.group(2)} kinds of moth and butterfly caterpillars on the whole genus in the eastern United States (Tallamy list, Pollinator Partnership reprint, January 2022)"
    return f"{genus} is not in the genus table of the Jan 2022 reprint."


def feis(genus, sp, sci):
    g, s = genus.lower(), sp.lower()
    codes = [g[:3] + s[:3], g[:4] + s[:2], g[:2] + s[:4], g[:3] + s[:4]]
    for code in dict.fromkeys(codes):
        for form in ('tree', 'shrub', 'vine', 'forb', 'fern'):
            u = f'https://www.fs.usda.gov/database/feis/plants/{form}/{code}/all.html'
            h = curl(u)
            if h and re.search(re.escape(genus) + r'\s+' + re.escape(sp), text(h)[:6000], re.I):
                return u, text(h)
    return None, None


def silvics(common, sci):
    base = re.sub(r"[^a-z ]", '', common.lower()).strip()
    slugs = [base.replace(' ', '-')]
    if ' ' in base: slugs.append(base.split(' ', 1)[1].replace(' ', '-'))
    slugs += ['sweet-' + slugs[0], 'common-' + slugs[0]]
    for s in dict.fromkeys(slugs):
        u = f'https://research.fs.usda.gov/silvics/{s}'
        h = curl(u)
        if h and sci.lower() in text(h).lower(): return u, text(h)
    return None, None


def iw_index(cache):
    p = os.path.join(cache, 'iw_index.txt')
    if os.path.exists(p):
        return [l.rstrip('\n').split('\t') for l in open(p)]
    rows = []
    for idx, base in (('trees/tree_index.htm', 'trees/'), ('woodland/woodland_index.htm', 'woodland/'), ('savanna/savanna_index.htm', 'savanna/'),
                      ('wetland/wetland_index.htm', 'wetland/'), ('weeds/weed_index.htm', 'weeds/')):
        h = curl('https://www.illinoiswildflowers.info/' + idx)
        if not h: continue
        for href, name in re.findall(r'<a href="([^"#]+\.html?)">(?:\s*<[^>]+>)*\s*([A-Z][a-z]+ [a-z-]+)', h):
            rows.append([name, 'https://www.illinoiswildflowers.info/' + base + href])
    open(p, 'w').write('\n'.join('\t'.join(r) for r in rows))
    return rows


def mobot(genus, sp, work, cultivar=''):
    """Missouri Botanical Garden Plant Finder: the page for the species itself
    (not a cultivar), found through the site's search. Returns (url, text) or (None, None)."""
    if not os.path.exists(MOBOT_EXTRA): return None, None
    bundle = os.path.join(work, 'cache', 'mobot-bundle.pem')
    if not os.path.exists(bundle):
        open(bundle, 'w').write(open(CA).read() + '\n' + open(MOBOT_EXTRA).read())
    name = f'{genus} {sp}'.lower()
    # Missouri writes a hybrid with a real multiplication sign and finds nothing for
    # a plain x, so try the sign, then no x, then (for a cultivar) its own name
    import urllib.parse
    queries = [name.replace(' x ', ' \u00d7 '), re.sub(r'^(\w+) x ', r'\1 ', name)] + ([cultivar.lower()] if cultivar else [])
    h = ''
    for q in dict.fromkeys(queries):
        h = curl(MOBOT + 'PlantFinderListResults.aspx?basic=' + urllib.parse.quote(q), ca=bundle) or ''
        if 'PlantFinderDetails' in h: break
    if not h: return None, None
    import html as _h
    links = [(re.sub(r'\s+', ' ', _h.unescape(re.sub(r'<[^>]+>', '', m.group(2)))).strip().lower().replace('\u00d7', 'x'), m.group(1))
             for m in re.finditer(r'<a[^>]+href="([^"]*PlantFinderDetails[^"]*taxonid=\d+[^"]*)"[^>]*>(.*?)</a>', h, re.S)]
    # the species itself first; a plant that Missouri lists only as a cultivar falls back to that entry
    for want in [name] + ([f"{name} '{cultivar}'".lower()] if cultivar else []):
        for label, href in links:
            if label == want or (want != name and label.startswith(want)):
                u = MOBOT + _h.unescape(href).lstrip('/').split('&')[0]
                d = curl(u, ca=bundle)
                if d: return u, d
    return None, None


def main():
    work, ids = sys.argv[1], sys.argv[2:]
    cache = os.path.join(work, 'cache'); os.makedirs(cache, exist_ok=True)
    os.makedirs(os.path.join(work, 'src'), exist_ok=True)
    tx = {r['taxon_id']: r for r in csv.DictReader(open('data/taxa.csv'))}
    iw = iw_index(cache)
    for t in ids:
        r = tx[t]; genus, sp, sci, common = r['genus'], r['species'], r['scientific_name'], r['common_name']
        secs, got, missed = [], [], []
        tc = tallamy(genus, cache)
        if tc: secs.append(('TALLAMY COUNT (genus, not species)', TALLAMY, tc)); got.append(TALLAMY)
        u, h = feis(genus, sp, sci)
        (secs.append(('FEIS (Forest Service Fire Effects Information System)', u, keep(h, 9000))), got.append(u)) if u else missed.append('FEIS')
        u, h = silvics(common, sci)
        (secs.append(('SILVICS OF NORTH AMERICA', u, keep(h, 6000))), got.append(u)) if u else missed.append('Silvics')
        hit = [x for x in iw if x[0].lower() == f'{genus} {sp}'.lower()]
        if hit:
            u = hit[0][1]; h = curl(u)
            if h:
                secs.append(('ILLINOIS WILDFLOWERS, plant page', u, keep(text(h), 6000))); got.append(u)
                slug = os.path.basename(u)
                for kind, path in (('insect table', f'plant_insects/plants/{genus.lower()}_{sp.lower()}.html'), ('flower visitors', f'flower_insects/plants/{slug}')):
                    uu = 'https://www.illinoiswildflowers.info/' + path; hh = curl(uu)
                    if hh: secs.append((f'ILLINOIS WILDFLOWERS, {kind}', uu, text(hh)[:5000])); got.append(uu)
                    else: missed.append(f'IW {kind}')
        else: missed.append('Illinois Wildflowers')
        u = f'https://plants.ces.ncsu.edu/plants/{genus.lower()}-{sp.lower()}/'; h = curl(u)
        (secs.append(('NC STATE PLANT TOOLBOX', u, keep(text(h), 4000))), got.append(u)) if h and sci.lower() in text(h).lower() else missed.append('NC State (page missing or for another species)')
        u = f'https://www.treesandshrubsonline.org/articles/{genus.lower()}/{genus.lower()}-{sp.lower()}/'; h = curl(u)
        (secs.append(('TREES AND SHRUBS ONLINE', u, keep(text(h), 4000))), got.append(u)) if h and sci.lower() in text(h).lower() else missed.append('Trees and Shrubs Online (page missing or for another species)')
        u, h = mobot(genus, sp, work, r.get('cultivar', ''))
        (secs.append(('MISSOURI BOTANICAL GARDEN PLANT FINDER', u, keep(re.split(r'Butterfly House', text(h))[0], 4000))), got.append(u)) if u else missed.append('Missouri Botanical Garden (no page for the species itself)')
        body = [f'# SOURCE PACK for {common} ({sci}), id {t}',
                'Filtered excerpts, not whole pages. Quote from these only what you can see here; search for anything missing.',
                'Not found by the script: ' + (', '.join(missed) or 'nothing'), '']
        for name, u, tx_ in secs:
            body += [f'## {name}', f'ADDRESS: {u}', tx_, '']
        out = '\n'.join(body)
        open(os.path.join(work, 'src', t + '.txt'), 'w').write(out)
        print(f'{t}: {len(out):,} characters; got {len(got)}; missed: {", ".join(missed) or "none"}')


if __name__ == '__main__':
    main()
