# Picking up the project

A note for whoever opens this repository next, person or Claude session. It
says where things stand, how the owner likes to work, and what is worth doing
next. Written 26 November 2026, at the end of a long session.

## Where things stand

- **The site:** a map of 2,155 plants (2,146 shown), 419 species pages, a
  field guide, two walking tours, an offline field-survey app, a steward
  console and desk tools. `npm run data` builds it; `npx vitest run` runs the
  822 tests, all passing. See [README.md](../README.md). Work since 28
  November has been on `claude/quirky-wright-egvyot`, merged to master as it
  went (see "Ecosystem connections" below) — that branch is a safe place to
  keep working, or start fresh from master, either is fine.
- **The full review:** [ASSESSMENT-2026-11.md](ASSESSMENT-2026-11.md) covers
  strengths, weaknesses, risks, 19 ranked ideas and the owner's open decisions.
  Read it before planning new work.
- **Recently finished (November 2026):**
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
- Morton Arboretum, eFloras, Dryad and Wiley pages are blocked from cloud
  sessions; NC State, Trees and Shrubs Online, the Forest Service (Silvics,
  FEIS), Oregon State, GBIF, PubMed and Wikipedia's raw pages are reachable.
- **Scheduled sessions** (set up from a chat) cannot push to this repository
  unless the repository is added to the scheduled task's sources. Schedule in
  the owner's time zone (Vermont, `America/New_York`), and check the date: it
  is easy to be a day off near midnight UTC.

## What to do next

0. **Know it by, in progress (26 November 2026).** The section now takes
   written tiles: any part, two photos side by side, a prose note.
   243 species are done, most planted first; the method, the book it
   follows and the list of what is left are in
   [KNOW-IT-BY.md](KNOW-IT-BY.md). To find the next species, list those with
   four photos and no rows in `data/know-it-by.csv`, by campus count.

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

## Ecosystem connections: in progress (started 28 November, live 4 December 2026)

A new section on the species pages, between *Where it grows wild* and
*Characteristics*: a summary, then three or four broad subheads, 1,500 to
2,000 characters, wrapped on a laptop round two photos of what it discusses
(one right, one left; a third of the text's width on a phone). The owner
settled the format and the photo layout over several rounds of mock-ups.
**21 species are done and merged to master, live on the site:** the first
six (red maple, flowering dogwood, ostrich fern, Norway spruce, ginkgo,
common buckthorn), then three batches of five native trees, most planted on
campus first (white pine, red oak, swamp white oak, sugar maple, pin oak;
northern white cedar, white spruce, basswood, silver maple, hornbeam; paper
birch, sycamore, bur oak, American chestnut, eastern hemlock). Format, rules,
method, the photo-source workflow and the order of work (next up, batch 4:
black walnut, tuliptree, white oak, American beech, hophornbeam) are in
[ECOSYSTEM-CONNECTIONS.md](ECOSYSTEM-CONNECTIONS.md) — read it before
starting the next batch. The same effort corrected flowering dogwood's *Know
it by* fruit note (ripe September to October, not July to August as Morton
Arboretum has it) and a bur oak fact (mice, not blue jays, per FEIS and a
masting study).

**4 December 2026, on branch `ccr-774a6670-b66al0`, not yet merged:**
batches 4 to 6, seven natives each (black walnut, tuliptree, white oak,
American beech, hophornbeam, yellow birch, gray birch; bigtooth aspen,
boxelder, summersweet, witch-hazel, green ash, balsam fir, sweet birch;
hackberry, black cherry, pagoda dogwood, spicebush, black tupelo, red pine,
sassafras). Every native with trees on the campus map now has its section;
the next natives on the list have none mapped, so the invasive (Norway
maple, black locust) and introduced (river birch, Colorado blue spruce…)
species on campus are the better next step. Each section was checked a
second time against its sources by fact-check helpers, and the wording they
found overstated was corrected; 34 photos, one or two per species, are on
the same branch. The same branch carries a
native range map for common buckthorn, traced from Figure 1 of Kurylo et al.
2007 (`scripts/ranges-traced/`, [SPECIES-PAGES.md](SPECIES-PAGES.md),
"Traced ranges").

Every page also now shows a browser-tab icon: the UVM mark everywhere
except five tool pages (survey, steward, positions, tracer, imagery), each
with its own icon drawn to match the survey's (`scripts/make-icons.mjs`).

**Merged to `master` 6 December 2026 (owner said "merge it"); work continues on a new branch from `master`.**
**Where to resume (updated 6 December 2026, branch `ccr-daad4f39-lfo6ar`, merged to `master` at 9a19941; start the next session from `master`):** queue batches 8 to 11 are finished and queue batch 12 is five of eight done: the latest run added red buckeye, bottlebrush buckeye, American holly, the shrubs of batch 10, batch 11 (Catawba rhododendron to American smoketree), green hawthorn, blue ash, Atlantic white cedar, pond cypress and Rocky Mountain juniper; `docs/SPECIES-PROGRESS.md` has the count still missing. Queue batches 12 to 27 are finished (the queue is complete) (limber pine, Fraser fir, grand fir; coast redwood, giant sequoia, osage orange; the 14 hybrids; then the 24 foreign-introduced species of batches 16 to 18, from weeping willow to Bosnian pine; then batches 19 to 21, wintercreeper to Siberian peashrub), on branch `ccr-e68794f2-iskjbe`, not yet merged. The hybrids had no Forest Service pages, so they rest on NC State, Illinois Wildflowers, the parents' accounts and a few papers, and say so; ten are under the build's 1,100-character floor (the two magnolias, Meserve holly and Ware oak are the shortest, 650 to 770), left short rather than padded. The Woodland Trust's pages did not open here, so its claims in Oakleaf mountain ash come from search excerpts only. Of batches 16 to 18, fourteen sections are under the 1,100-character floor (Japanese pear, Higan cherry, hydrangea, spirea, Atlas cedar, Japanese cedar, sawara falsecypress, Serbian and Oriental spruce, mugo, Swiss stone, Japanese white and lacebark and Bosnian pine); the sawara falsecypress, Japanese white, lacebark and Bosnian pines are shortest (550 to 650) because only NC State and Trees and Shrubs Online say anything about them, and they were left short rather than padded. Batches 19 to 21 add fifteen more sections under the floor; Korean maple (325 characters), Shantung maple, Miyabe maple, Mongolian linden, the two elms, hardy rubber tree and Persian ironwood are the shortest, because only NC State, Trees and Shrubs Online and Oregon State say anything about them. The pages that held most were black alder (Silvics, EU Forest Atlas), mimosa (Forest Service) and wintercreeper (Forest Service). The Forest Service page for Chinese chestnut, the Michigan State bee page for pagoda tree and the Penn State chestnut module did not open here. Batches 22 to 24 (redbud to Swedish whitebeam, with Siberian iris) and 25 to 27 (speckled alder and 17 cultivars) are done. Nearly all of these sections are under the 1,100-character floor; the shortest (470 to 650 characters) are Peking lilac, ghost bramble, Japanese snowbell, Swedish whitebeam, Chinese redbud, Japanese clethra and Amur cherry. The 17 cultivar pages have no cultivar-specific studies, so each says so and uses the parent species or genus (NC State, Forest Service, Tallamy genus counts), and runs 430 to 900 characters; whether to lower the floor for them is the owner's call. Pages that did not open here: Morton, Missouri Botanical Garden, eFloras, Woodland Trust, the NC State black mulberry page (mulberry rests on University of Florida extension, the World Agroforestry Database and Silvics red mulberry). SPECIES-PROGRESS.md still counts pages missing the section: the 25 genus pages, left out of the queue until the owner decides their format. No queue batches remain. **Genus pages (started 6 December 2026, owner: "Start on the 25 genus pages"):** crabapple, elm, ash and serviceberry are merged to master (9d8bbb7); on branch `ccr-d7bf148b-5aw87m`, not yet merged, 15 more are written (arborvitae, larch, hawthorn, cherry, willow, maple, spruce, dogwood, juniper, buckthorn, magnolia, mulberry, yew, pear, rhododendron); the last five (hybrid paperbark maple, forsythia, iris, spirea, lilac) are done too, so all 24 genus pages are finished (owner confirmed the format, 6 December); the last five are short on purpose. Tallamy's list (Jan 2022 reprint) has no row for Thuja, Larix, Magnolia, Morus, Juniperus, Pyrus, Rhamnus, Rhododendron, Spiraea, Syringa, Taxus, Forsythia or Iris, and gives 440 for Salix, 429 for Prunus, 287 for Acer, 146 for Picea, 115 for Cornus, 150 for Crataegus. Single-source paragraphs: dogwood's leaf-litter calcium (Silvics), maple's NC State verticillium note, yew's Isle Royale browsing (FEIS). Format used, not yet confirmed by the owner (ask whether to keep it): summary plus 3 or 4 subheads; every claim says whether it is about the genus or a named species in it; trees 1,500-2,000 characters, introduced genera 1,100-1,500; only claims re-checked against pages that opened. (Re-checked 7 December: the 40 percent borer figure is in Audubon and went back into the ash genus page; the white ash row's other claims hold; the elm cockscomb aphid's summer on grasses, elm chickadee cavities and sweet crabapple's screech owl cavities did not re-confirm and were corrected; the elm bird and butterfly lists hold against Illinois Wildflowers, Missouri and the Tallamy lists.) Several lines in older species rows did not re-confirm and were left out of the genus pages (sweet crabapple's nesting birds, the 40 percent borer kill by woodpeckers, some elm bird and butterfly lists, chickadees nesting in elm cavities); the species pages may still carry them, so a re-check of those rows is worth offering. `unknown` is not a genus and probably needs no section. Helper kit and scratch scripts: `scripts/ecology-tools/`; the scratchpad (`tools/save.py`, `c22.py` to `c25.py`, `g1.py`) does not survive the session, so rebuild rows from `data/ecology.csv` and re-fetch sources. Morton and Missouri Botanical Garden fail on the sites' own certificates (README in `scripts/ecology-tools/`), not on the network allowlist., at the length for their kind. New owner rule (6 December): no place examples that merely sound concrete and no vague hedges like "one idea is that" (to-do 27 checks the older sections; the rule is in `scripts/ecology-tools/rules.md`). Thin by necessity (short, honest about gaps): umbrella magnolia, oakleaf hydrangea, Carolina allspice, Virginia sweetspire, the two fothergillas, American smoketree, green hawthorn. Laurel oak rests on Silvics, which treats laurel and diamondleaf oak as one; pond cypress rests on FEIS, which covers baldcypress and pondcypress together (stated in the text). Rocky Mountain juniper has four subheads and its cedar-apple rust susceptibility is stated as a source disagreement. Mockernut hickory settled with the owner: recorded as introduced, Little's two outliers (Burlington, central New Hampshire) dropped from its map, the main range kept as he drew it (cutting it at the state line was tried and undone), with a note under the map; written as native-elsewhere at 1,500-2,000 (SPECIES-PAGES.md, Native ranges). This batch was written without helper sessions: draft from memory, then source packs (`fetch_sources.py`), then checked claim by claim. What the packs and papers corrected in the drafts: mockernut's bark gives little fire protection (FEIS) and hickories do not mast like oaks (Silvics); Amur honeysuckle's nest-predation result is for robins only, and the amphibian result is lab extracts that raised mortality in American toad larvae only; veeries nest in Japanese barberry as safely as in native shrubs (FEIS); the white poplar claim that it crowds out natives is thinly documented (FEIS calls its impacts poorly documented); the sourwood and southern magnolia pollinator claims were narrowed to what the sources say (FEIS and Silvics say only 'insects'), and the honeybee, hummingbird and mycorrhiza ideas from memory were dropped for lack of a source. Length guide (owner, 6 December): native trees 1,500-2,000 characters; native non-trees, foreign-introduced and hybrids 1,100-1,500. Maidenhair (1,653) is slightly over that and could be trimmed to ~1,400 by cutting the single-source bird-nest claim, the "minimal" erosion clause and shortening the soil-disagreement sentence; ninebark (994) is below the build floor and is deliberately short. Method and per-batch steps: ECOSYSTEM-CONNECTIONS.md and `scripts/ecology-tools/README.md`.
**6 December 2026, branch `claude/zen-euler-x4t621` (now merged):** batch 7, eight natives
with no mapped tree (American elm, white ash, quaking aspen, shagbark
hickory, eastern redcedar, Allegheny serviceberry, staghorn sumac, highbush
blueberry), written by the helper kit in `scripts/ecology-tools/`, no photos.
Queue batches 1 to 5 are done (batch 3 first used the source-pack script, `scripts/ecology-tools/fetch_sources.py`; ninebark is deliberately short and warns); batch 1 and 2 are done (batch 2: tamarack, slippery elm, cottonwood, black willow, Virginia creeper, butternut, bitternut and pignut hickory). Batch 1 (redosier dogwood, winterberry, elderberry, chokecherry, black, scarlet and chestnut oak, red spruce) was done the same day; Ragin' Red was corrected to a flowering dogwood, *Cornus florida* 'JN13' (see ECOSYSTEM-CONNECTIONS.md). Next: **take the next unmarked batch from [ECOSYSTEM-QUEUE.md](ECOSYSTEM-QUEUE.md)**, which fixes the order for every species still without a section. (Older note: the remaining natives not on campus (list: `data/taxa.csv` origin
`vermont-native`, no row in `ecology.csv`, no trees; red spruce, tamarack,
American plum, pitch pine, red-osier dogwood, bitternut hickory next), then
introduced species, then the rest.) Details and the one page-text issue
(blueberry's brown elfin claim) are in ECOSYSTEM-CONNECTIONS.md. Helpers must
not write scripts into a shared scratchpad root (two did, and one overwrote
the other's file); give each its own folder.

**Process notes learned the hard way, now in ECOSYSTEM-CONNECTIONS.md:**
always run `npm run build` (not just `npx vitest run`) before merging — it
type-checks the tests too, and a type error there silently breaks the
GitHub Pages deploy while CI still shows green on the PR; then watch the
Actions run through to a successful deploy, not just a successful merge.

## Default method (owner's standing rule, November 2026)

Everything written about plants is drafted from memory first, then checked
against several sources (not one site) and revised; see CLAUDE.md. In
November 2026, 989 of the 1,113 Know it by notes cited NC State alone,
because they were written by reading NC State's pages first. They are
all being redone by the default method, the species most planted on
campus first: not only those citing NC State, but every note written
before the rule, since all of them began from a source page (Trees and
Shrubs Online, Silvics, FEIS and Oregon State as well). A note redone this
way keeps its row; its text, source and source_url change. Progress: the
redone species are listed in KNOW-IT-BY.md, "Redone by the default
method".

Finished 27 November 2026, unmerged on the session branch: every species
with Know it by notes has been redone (the last 187 species, 669 notes, in
31 batches after the pause). Of the 1,116 notes, 15 now cite NC State
alone and 159 rest on a single expert source, mostly where no second
page describes the part (cultivars, ferns, a few Asian trees).

## Know it by rewrite: done, awaiting the owner's word to merge

- **Branch:** the rewrite lives only on `claude/ecstatic-fermi-7aiu0z`,
  unmerged; master (PR #308) has everything else, with the earlier notes.
  Merge only when the owner says so.
- **Where it stands:** all species redone; `python3
  scripts/know-it-by-tools/next.py` reports 0 left.
- **Sources this round:** Morton Arboretum pages loaded again (some hang;
  give curl a time limit). The Gymnosperm Database now answers scripts with
  a cookie check, so it was used only once (red spruce); Missouri Botanical Garden did not
  answer. Minnesota Wildflowers, Go Botany and the University of Maine and
  Minnesota extension pages filled gaps for ferns, shrubs and brambles.
- **How:** scripts/know-it-by-tools/README.md. The method is CLAUDE.md's:
  memory first, then several sources (Morton, Trees and Shrubs Online,
  Silvics, FEIS, Oregon State, Missouri, extension services; NC State is one
  among them), revise, cite what confirmed it. Each note under 320
  characters; never repeat the description, fun fact, Characteristics or
  Worth knowing. Commit and push after every batch.
- **Known gaps** no source has described yet: Korean maple and Korean sun
  pear bark notes.
- **Photos, separately:** 93 pages are short of four photo tiles. Openverse
  (scripts/know-it-by-tools/ovcands.py) finds Flickr and Commons photos;
  NC State's Plant Toolbox shows what exists (ncphotos.py) but its links
  expire, so photos are linked at their originals. No-derivatives licenses
  stay excluded. Commons was refusing this session's requests (HTTP 429,
  robot policy) by the end; Flickr is now an accepted source.

