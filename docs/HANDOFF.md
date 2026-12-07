# Picking up the project

A note for whoever opens this repository next, person or Claude session. It
says where things stand, how the owner likes to work, and what is worth doing
next. Written 26 November 2026; updated 8 December 2026.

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

0. **Ecosystem connections photos** (see the section below): 291 species
   still have none; batches 1 to 3 (items 1-24) are done, so follow
   ECOSYSTEM-PHOTOS-QUEUE.md from item 25.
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

**Photos: the next big job. Start here.** The exact order, 299 species with
a tick box each, is in [ECOSYSTEM-PHOTOS-QUEUE.md](ECOSYSTEM-PHOTOS-QUEUE.md):
work down it from the top and do not re-rank. It follows the order the text
was written in (owner's description, confirmed by the git log): every
species and genus page mapped on campus first (79, most trees first, so
crabapple, river birch, elm and serviceberry lead; the owner moved the 13
mapped genus pages up on 7 December), then eight natives not mapped, then
the queue batches 1 to 27 in order, and last the 11 genus pages with no
mapped trees. 42 species already have photos (75 in
`data/ecology-photos.csv`: 33 have two, 9 have one) and are left out. Rules:
one or two photos per species, each of a partner the text names (an animal,
insect or fungus, not the tree), captioned with its name, openly licensed,
checked against its own description; search through Openverse
(`scripts/know-it-by-tools/ovcands.py`), not Wikimedia directly. Tick the
line in the same commit as the photos. Work in batches of about eight, run
`npm run data`, the tests and `npm run build`, push, and report; merge only
on the owner's word.

**Photo batches: status and lessons (8 December 2026).** Batches 1 to 3
(queue items 1 to 24) are done; batch 1 is merged, batch 3 (items 17 to 24)
is pushed on `claude/bold-cori-g77xdk`, not merged. The
owner runs each batch in a fresh session to save tokens: do one batch (items
25 to 32 next, then 33 to 40 and so on), tick the lines, push, report, stop.
The owner's preferences, set while reviewing batch 1:
- **Two photos per species is the aim.** Stopping at one was challenged
  (elm, ash and blue spruce were redone). One is accepted only where the text
  names no second animal, insect or fungus (Norway maple: the owner said leave
  it at one). Look at every heading's text before settling.
- **Never reuse a photo, and avoid repeating the same bird or animal across
  neighbouring species** (two waxwings, a sapsucker twice, a rosy maple moth
  twice were all swapped). Before pushing, check the file for repeated
  `image_url` values and for the same animal on pages that sit close together.
  Pick from the many partners the text names (finches, grosbeaks, owls,
  squirrels, bees, galls and so on), not the first one.
- **Sources:** a mix of iNaturalist, Openverse (Flickr and Commons) and
  Wikimedia Commons, with none preferred (owner, 8 December 2026); the best
  photo wins. Search more than one for each partner and compare. iNaturalist:
  `scripts/know-it-by-tools/cands.py key "Latin name" months` (research grade,
  licenses cc0/by/by-sa/by-nc/by-nc-sa; its pictures download freely).
  Openverse: `ovcands.py` (one search a minute). Commons: gently, one request
  for many files, a pause between requests. Flickr blocks this session's
  downloads of the full photo (HTTP 429), so judge Flickr candidates from the
  preview sheet.
- **Clean frames:** no hands, labels, signatures or watermarks (a photographer's
  credit printed across a squirrel and a corner logo on a beetle were both
  rejected), no feeders or buildings. The photo should show the partner
  the heading's text names; `shows` says honestly what is in it (a nest in a
  cottonwood for a blue spruce page, a mining bee on unnamed flowers).
**Mechanics:** run `npm ci` first in a fresh session. Rows go in
`data/ecology-photos.csv` (heading must match a subhead of that species'
section; side alternates right then left). iNaturalist rows: title
"iNaturalist observation N", page_url the observation, image_url the
`medium` file, license "CC BY-NC 4.0" and so on (CC0 is "CC0 1.0"). Flickr
rows need the photo page URL ending in `/` and a `_z.jpg` image. Then `npm run
data`, `npx vitest run`, `npm run build`, commit, push, report in plain words
(what each photo shows, what was skipped and why).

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

