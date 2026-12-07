# Picking up the project

A note for whoever opens this repository next, person or Claude session. It
says where things stand, how the owner likes to work, and what is worth doing
next. Written 26 November 2026; updated 7 December 2026.

## Where things stand

- **The site:** a map of 2,155 plants (2,146 shown), 419 species pages, a
  field guide, two walking tours, an offline field-survey app, a steward
  console and desk tools. `npm run data` builds it; `npx vitest run` runs the
  830 tests, all passing. See [README.md](../README.md). Work since 28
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

0. **Ecosystem connections photos** (see the section below): 299 species
   have none; start with the campus-mapped species written on 5 December, then the genus pages, then the queue in order.
   Then finish to-do 27 (the Kentucky coffeetree claim and whatever the
   closed sources hide), and ask the owner about the under-floor rows and the
   cultivar floor.
   *Know it by* is finished (all species redone; see KNOW-IT-BY.md).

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

## Ecosystem connections: text finished, photos barely started (7 December 2026)

A section on every species page, between *Where it grows wild* and
*Characteristics*: a summary, then three or four subheads. Format, rules,
method and photo workflow: [ECOSYSTEM-CONNECTIONS.md](ECOSYSTEM-CONNECTIONS.md);
the order work followed: [ECOSYSTEM-QUEUE.md](ECOSYSTEM-QUEUE.md) (finished);
helper kit and source-pack scripts: `scripts/ecology-tools/`.

**State, all merged to master (PR #327, deployed):**
- **341 rows in `data/ecology.csv`:** every species, hybrid and cultivar-parent
  in the queue, and all 24 genus pages (the owner confirmed the genus format
  on 6 December). 17 cultivars borrow their parent's text.
- **Lengths** (rule, 6 December): native trees 1,500-2,000 characters;
  non-trees, foreign-introduced and hybrids 1,100-1,500; the build floor is
  1,100. About 30 rows are under the floor on purpose, because only NC State,
  Trees and Shrubs Online and Oregon State say anything about the species
  (Korean maple, Peking lilac, Japanese snowbell, Swedish whitebeam, the
  sawara falsecypress and several pines are shortest). They were left short
  rather than padded. The 17 cultivar rows run 430 to 900; whether to lower
  the floor for cultivars is the owner's call. Maidenhair (1,653) is a little
  long and could be trimmed to about 1,400.
- **Rechecked 7 December:** the older rows were reopened against their own
  sources (to-do 27). Hedges are attributed to the source that makes them,
  stated plainly where the source does, or cut. Place names stay only where
  they are the finding. Details are in TODO.md item 27.
- **Thin by necessity:** umbrella magnolia, oakleaf hydrangea, Carolina
  allspice, Virginia sweetspire, the two fothergillas, American smoketree,
  green hawthorn, ninebark. Laurel oak rests on Silvics, which treats it with
  diamondleaf oak; pond cypress on FEIS, which covers it with baldcypress
  (both said in the text). Mockernut hickory is recorded as introduced and
  written as native-elsewhere (SPECIES-PAGES.md, Native ranges).
- **Genus pages:** single-source paragraphs are dogwood's leaf-litter
  calcium (Silvics), maple's verticillium note (NC State) and yew's Isle
  Royale browsing (FEIS). Tallamy's list has no row for Thuja, Larix,
  Magnolia, Morus, Juniperus, Pyrus, Rhamnus, Rhododendron, Spiraea, Syringa,
  Taxus, Forsythia or Iris, so those pages carry no caterpillar count.
- **Pages that do not open from cloud sessions:** Morton, Missouri Botanical
  Garden, eFloras, Woodland Trust, the Gymnosperm Database, the Canadian
  recovery strategies and COSEWIC, the Harvard Arboretum, J-STAGE and many
  DOIs. Claims that rest only on these could not be rechecked. Kentucky
  coffeetree's Ontario ending was cut back to the one claim the section
  already attributed.

**Photos: the next big job.** 42 of the 341 rows have photos (75 photos in
`data/ecology-photos.csv`: 33 species have two, 9 have one): the first six
species and the natives mapped on campus written 28 November to 4 December.
The other 299 have none. The text followed this order (owner's description,
confirmed from the git log): every species mapped on campus (66 on 5 December,
then the last six), then natives not mapped, invasives not mapped,
introduced natives, hybrids, foreign introduced, cultivars, and last the 24
genus pages (queue batches 1 to 27). Photos should follow the same order,
so the next ones are the campus-mapped species written on 5 December
(Norway maple, river birch, Freeman maple, Colorado blue spruce, Austrian
pine, linden, zelkova and the rest), then the genus pages (crabapple, elm,
ash and serviceberry cover the most trees: 125, 89, 67 and 78), then the
queue batches in order. Rules: one or two photos per species, a partner the
text names (an animal, insect or fungus, not the tree), captioned with its
name, openly licensed, checked against its own description; search through
Openverse (`scripts/know-it-by-tools/ovcands.py`), not Wikimedia directly.

**Process notes:** run `npm run build` (not only the tests) before merging,
since a type error there silently breaks the Pages deploy while CI stays
green; then watch the Actions run through to a successful deploy. Helpers
must not share a scratchpad root. Scratch scripts do not survive a session:
rebuild from `data/ecology.csv` and re-fetch sources.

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

