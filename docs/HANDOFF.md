# Picking up the project

A note for whoever opens this repository next, person or Claude session. It
says where things stand, how the owner likes to work, and what is worth doing
next. Written 26 November 2026; brought up to date 28 November 2026.

## Where things stand

- **The site:** a map of 2,155 plants (2,146 shown), 419 species pages, a
  field guide, two walking tours, an offline field-survey app, a steward
  console and desk tools. `npm run data` builds it; `npx vitest run` runs the
  808 tests, all passing. See [README.md](../README.md).
- **The full review:** [ASSESSMENT-2026-11.md](ASSESSMENT-2026-11.md) covers
  strengths, weaknesses, risks, 19 ranked ideas and the owner's open decisions.
  Read it before planning new work.
- **Recently finished (November 2026):**
  - **Know it by rewrite** (PR #309): every note redone by the default method
    (below); [KNOW-IT-BY.md](KNOW-IT-BY.md) has the method and what is left.
  - **Light and growth** (PR #310): two columns in `data/taxa.csv`, shown in
    Characteristics, filled for every named species, each checked against
    sources; the fixed wording and every value's sources are in
    [LIGHT-GROWTH.md](LIGHT-GROWTH.md). Genus-only entries stay blank.
  - **Characteristics order** (PRs #311, #312): Mature height, Mature
    spread, Lifespan, Growth, Bark, Soil, Light, Pests and disease, Hardiness
    zones, on the species pages and in the map's tree panel.
  - **Species index** sorts by Count (most mapped first) as well as by name
    and type.
  - Every species page has three *Worth knowing* items; so does every genus
    page. 640 facts in `data/facts.csv`, all checked against a second source,
    none resting on Wikipedia alone ([FACT-CHECK.md](FACT-CHECK.md)).
  - Range maps for North America, Europe, Japan and Korea (172).
  - Ginkgo's *Where it grows wild* rewritten from the International Biological
    Flora account.
- **Decided, not to be reopened without the owner:**
  - **No China range maps and no ginkgo map.** Range maps are drawn only from
    public sources; data that has to be requested from authors is out
    ([SPECIES-PAGES.md](SPECIES-PAGES.md), East Asia section).

## How the owner works

- **The owner is not a programmer.** Explain in plain words, briefly, without
  jargon. Say what changed on the site, not which files.
- **Nothing is merged until the owner says so** ("merge it"). Work on a branch,
  push it, and report; then open a pull request and merge it with a merge
  commit only on that word.
- **Scope:** only UVM Trees work belongs here (see [CLAUDE.md](../CLAUDE.md)).
  Ask where anything else should go.
- **Reliability first.** The species material is meant for campuses across the
  country, so every fact needs a source, and preferably two independent ones.
  - A fact may rest on one *expert* source (an extension service, Trees and
    Shrubs Online, Silvics, FEIS, Oregon State, or the original study), never
    on Wikipedia alone.
  - Check new facts against their sources after writing them, and check them
    against the species' fun fact in `data/taxa.csv` so a page never says the
    same thing twice.
  - Facts are at most 240 characters; fun facts too.
- **Photos:** clean, natural close-ups of the plant only; no hands, coins,
  rulers or other objects in the frame.
- **Licences:** the project is educational and non-commercial; openly licensed
  material that fits may be used, with credit.

## Working gently with outside sites

- **Wikimedia Commons throttles this project.** Check only the photos you
  changed: `npm run check:photos -- <taxon_id>`. Ask about many files in one
  request, wait a few seconds between requests, and back off when refused.
  A full photo check is for occasional audits only.
  ([SPECIES-PAGES.md](SPECIES-PAGES.md), "Adding photos".)
- **Reachable from cloud sessions (November 2026):** NC State, Trees and
  Shrubs Online, the Forest Service (Silvics, FEIS), Oregon State, the RHS,
  Utah State's Tree Browser and Varga Arboretum pages, Cornell's Woody Plants
  Database, NDSU, Minnesota, Purdue Arboretum, Chicago Botanic, GBIF, PubMed
  and Wikipedia's raw pages. Morton Arboretum pages load but sometimes hang
  (give curl a time limit), and guessed addresses often give "Page not
  found". The Gymnosperm Database answers scripts with a cookie check;
  Missouri Botanical Garden, eFloras, Dryad, Wiley and UF/IFAS PDFs did not
  answer.
- **Scheduled sessions** (set up from a chat) cannot push to this repository
  unless the repository is added to the scheduled task's sources. Schedule in
  the owner's time zone (Vermont, `America/New_York`), and check the date: it
  is easy to be a day off near midnight UTC.

## What to do next

0. **Next session: a wildlife section on the species pages.** The owner
   wants to consider a section on each species' value to wildlife and the
   ecosystem, and to start it fresh. See "Wildlife value: starting notes"
   below. Nothing has been built or written for it yet.

From the assessment and the progress reports, roughly in order of value:

1. **Owner decisions** listed in section 5 of the assessment: the final web
   address and contact email, locking the steward console, whether a botanist
   still needs to read the species text, hosting photos, and pausing new tools.
2. **Quick wins:** a "Did you know…?" card on the map, a third and a seasonal
   tour, walking the *Native or not* tour once, a "most wanted photos" list.
3. **Species pages:** 74 pages still lack three *Worth knowing* items, almost
   all cultivars and varieties, which show only their own fun fact. The
   owner has been offered two routes and not chosen: write facts for them, or
   show the species' facts on each cultivar page, labelled as the species'.
   Missing part photos are listed in
   [SPECIES-PROGRESS.md](SPECIES-PROGRESS.md) and [PHOTO-GAPS.md](PHOTO-GAPS.md).
4. **Single-source facts:** 145 facts rest on one expert source; they are
   listed in [FACT-CHECK.md](FACT-CHECK.md) if a second source is wanted.
5. **Bigger work:** a student measuring push, the review inbox, and splitting
   the species library from UVM's own data (assessment, section 4).

The long list of planned work is [TODO.md](TODO.md).

## Default method (owner's standing rule, November 2026)

Everything written about plants is drafted from memory first, then checked
against several sources (not one site) and revised; see CLAUDE.md. In
November 2026, 989 of the 1,113 Know it by notes cited NC State alone,
because they were written by reading NC State's pages first. All of them
were redone by the default method, the species most planted on campus
first: not only those citing NC State, but every note written before the
rule, since all of them began from a source page. The redone species are
listed in KNOW-IT-BY.md, "Redone by the default method".

Finished 27 November 2026 and merged 28 November (PR #309): every species
with Know it by notes has been redone. Of the 1,116 notes, 15 cite NC State
alone and 159 rest on a single expert source, mostly where no second page
describes the part (cultivars, ferns, a few Asian trees). Tools and how to
use them: `scripts/know-it-by-tools/README.md`. Known gaps no source has
described yet: Korean maple and Korean sun pear bark. 93 pages are short of
four photo tiles; Openverse (`scripts/know-it-by-tools/ovcands.py`) finds
Flickr and Commons photos; no-derivatives licenses stay excluded.

The same method filled Light and growth (see LIGHT-GROWTH.md), and it applies
to the wildlife section below.

## Wildlife value: starting notes (for the next session)

The owner showed two search-engine "AI Overview" summaries as the kind of
content in mind: northern red oak and serviceberry. They group wildlife value
as:

- **Food:** acorns, fruit, seeds, browse (twigs, buds, foliage), with the
  animals that eat them (deer, bears, squirrels, chipmunks; jays, turkeys,
  wood ducks, grouse; for serviceberry some 40 bird species, waxwings and
  robins first).
- **Pollinators:** early nectar and pollen for native bees.
- **Caterpillar hosts:** how many butterfly and moth species feed on it
  (oaks about 500; serviceberry over 100), and named ones (red-spotted
  purple, tiger swallowtails, striped hairstreak).
- **Shelter:** nesting, cover, cavities and dens in old trees.

Before writing any of it:

- **An AI overview is not a source.** Use it only as a hint of topics. Every
  claim goes through the default method (CLAUDE.md): draft from knowledge,
  check against several sources, revise, cite.
- **Likely sources:** FEIS ("Importance to wildlife and livestock"), Silvics,
  USDA NRCS Plant Guides, state extension and wildlife agencies, Missouri
  Botanical Garden, the Xerces Society for pollinators. Caterpillar counts
  come from Tallamy and Shropshire's work (Narango, Tallamy and Shropshire
  2020; the National Wildlife Federation's Native Plant Finder). Those counts
  are usually **per genus** (all oaks, all serviceberries), not per species,
  and the section must say so.
- **Overlap:** 62 rows of `data/facts.csv` and about 40 fun facts in
  `data/taxa.csv` already mention wildlife; the new section must not repeat
  them, as the Know it by notes do not repeat Characteristics.
- **Owner's decisions to ask for first:** where the section sits on the page;
  its form (prose, or short tiles by Food / Pollinators / Caterpillars /
  Shelter); what non-native and invasive species say (birds spread the seed
  of buckthorn, Callery pear and the like, which is harm, not value); whether
  cultivars show their species' section, labeled as such; and which species
  to start with (most planted first has been the rule).

## Old branches

Three branches predate the restart of this repository's history on
23 November 2026 and share no history with master: `confident-hypatia-fuy9rg`,
`magical-lovelace-xnfe5h` and `uvm-arboretum-map-6fjusb`. Their species
work is on master; a few files on them are not (`data/trails.geojson`,
`public/uvm-mark.svg`, `data/city-trees-source.csv`, six survey photos),
presumably left out on purpose. Do not merge them; ask the owner before
deleting them.
