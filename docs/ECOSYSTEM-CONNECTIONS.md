# Ecosystem connections: format and method

Started 28 November 2026; format settled with the owner on 30 November 2026,
after three rounds of mock-ups. A section on every species page, between
*Where it grows wild* and *Characteristics*, on what eats the plant, lives on
it or in it, and what it does to the ground and the forest around it.
Written in `data/ecology.csv`, read by `scripts/lib/species-extras.mjs` and
shown by `scripts/lib/species-pages.mjs` (both tested).

## How a section is judged (owner, 9 December 2026)

For each section ask:

- What would a curious person walking past this tree be glad to learn?
- Does every paragraph tell them something they can picture: an animal doing
  something, a place, a surprise?
- Is anything there only to fill a slot?

Length follows the material: a sterile cultivar gets three good sentences, a
native pine four paragraphs. The build warns only outside 200 to 2,200
characters, as a sanity check (`ECOLOGY_LENGTH`); there is no floor to pad
towards and no separate short form. Subheads stay optional, up to four.

- **Little to tell:** keep a short, honest note (two or three sentences)
  rather than dropping the section; a missing section looks unwritten.
- **Tallamy genus counts:** only on North American native species and their
  natural hybrids. On a non-native tree, or a planted hybrid such as the oak
  hybrids, the count is for its native relatives and says nothing about it;
  leave it out.
- **Pest and disease lists** are not ecology a passer-by can picture. Keep an
  insect only where there is something to see or a story (the lilac borer that
  mimics a paper wasp; the aphid that commutes between plums and hop fields).

Every section was read against these questions between 9 and 10 December
2026 and marked leave, light edit, short note or rewrite.

## The format

Set as *Where it grows wild* is: plain prose under subheads, no map.

- **A summary paragraph** first, naming the plant's main connections in plain
  words; every point in it is taken up below. In `ecology.csv` it is the row
  with no heading; a species has exactly one.
- **Up to four subheads,** each with one paragraph, ordered by what matters
  most for the species. A short note may have none.
- **The build** warns outside 200 to 2,200 characters (`ECOLOGY_LENGTH`), and
  refuses a fifth subhead, a second summary, a section with no summary, and a
  row without a source.
- **Sentence case** for subheads, as every heading on the site.

### Sources: listed at the end, not marked in the text

Footnote numbers were tried on 9 December and dropped the same day: four or
five on a paragraph read as academic, and since they cited a paragraph, not a
claim, they were less precise than they looked. Arboretum and extension pages,
written for the same readers, carry no citation marks either. So each species
page ends with **This page draws on**, an alphabetical list of every source
behind its Worth knowing notes, Where it grows wild, Know it by notes and
Ecosystem connections, each named once and linked where a link is known. It
points to **About our sources** (`/about-sources/`,
`scripts/lib/about-sources-page.mjs`), which says how the pages are written
and checked and what they draw on most. A finding from a single study is still
named in the prose, in passing, where it is part of the story.

The list comes from each row's `source` and `source_url` columns, in all four
files. The two columns do not always list the same number of entries in the
same order, so names and links are paired by the site each name is usually
linked to across the files; a name that cannot be paired safely is listed
without a link, and API query links are never shown (`pairSources` in
`scripts/lib/species-extras.mjs`). Names part at semicolons outside brackets.
Because the `source` column is now shown to readers, write each name as a
reader should see it ("Fire Effects Information System", "Nishi and Tsuyuzaki
2004, Ecography"), never a working note ("(black bear)", "citing Dirr",
"reprint"), and each source the same way every time.

### Subheads

Broad, from a short list. The owner turned down narrow, species-specific
subheads (*Trouble for frogs*, *A native butterfly adapts*, *Honeydew, ants
and forest honey*): those topics go under the broad one they belong to. Two
can share a subhead when each would be short (*Insects, fungi and soil*).

- Pollinators and insects
- Wildlife food
- Wildlife shelter
- Wildlife habitat (an invasive's effect on the animals living in it)
- Soil and nutrient cycling
- Forest structure
- Light and competition
- Floodplains; Stream banks
- Insects and fungi; Insects
- Forest food web (added for northern red oak: acorns, mice, moths and ticks)
- Wildlife food and shelter; Winter food and shelter (white spruce); Browse (American hornbeam)
- Streams (sycamore, chestnut, hemlock); Soil and fungi (hemlock)

Add to the list only when a species needs a heading none of these fits, and
note it here.

## Layout and photos

Chosen by the owner on 30 November 2026, after comparing the old layout,
two columns, and this one in a mock-up. On a laptop the section, like *Where
it grows wild* without a map, runs the page's full width, wrapped round two
photos of what it discusses: one floated right, beside the summary or an
early subhead, and one left, lower down. On a phone each photo is a third of
the text's width, still wrapped. A tap shows it full size, and each is
credited as *Know it by*'s photos are: a numbered note on its caption,
continuing from *Know it by*'s, and the credit in full under *Photo credits*
at the end of the page.

The photos are in `data/ecology-photos.csv`: taxon_id, heading (the subhead it
sits beside; blank for the summary), side (left or right), caption, title,
page_url, image_url, author, license, license_url, shows. The build refuses
more than two a species, a subhead the section lacks, and a photo without a
free license, an author, or a note of what it shows.

- **What to show:** a partner the text names, not the tree itself (*Know it
  by* has the tree): an animal, insect or fungus. Prefer variety: one food
  web partner and one from lower in the section (the owner chose a
  mycorrhiza micrograph for ginkgo over a second wildlife-food photo).
- **Caption:** just the name of what it shows ("Rosy maple moth").
- **Photo rules** as for part photos (SPECIES-PAGES.md, "Choosing a photo"):
  clean and natural, no hands, people, labels, cars or other objects;
  licenses that allow reuse with credit (not ND). Sources: a Commons 500px
  thumbnail, an iNaturalist research-grade photo, or a Flickr 640px image.
- **Check what it shows.** A Commons file named "Mycorhizae fungus" turned
  out, by its own description, to show root hairs; a Flickr "yellow-bellied
  sapsucker" showed a nest hole in an aspen and perhaps a red-naped
  sapsucker. Read the description and look at the photo before using it.
- **One photo is fine** where no honest second exists. Ostrich fern has only
  the floodplain forest: its borer moth has never been formally named, and a
  photo of another *Papaipema* would mislabel it.
- Search Commons directly (see [SPECIES-PAGES.md](SPECIES-PAGES.md),
  "Reaching Commons"), and Openverse (`scripts/know-it-by-tools/ovcands.py`)
  for Flickr.

## Rules for the text

- **The default method** (CLAUDE.md): write from memory first, then check every
  claim against several sources, revise, and cite what confirmed it. For
  this section the best sources are the Forest Service's FEIS (its wildlife
  value, palatability and cover sections) and *Silvics*, the *Biological
  Flora* accounts, extension services, Tallamy's caterpillar counts, state
  natural-heritage programs, the *European Atlas of Forest Tree Species*, and
  the original studies. Sources go in the file, not on the page, as for
  habitats and facts; `source` names them, `source_url` lists their addresses
  separated by spaces.
- **Not repetitive.** A section may take up a subject the page already
  touches, from a further or different side, but never says the same thing
  again (owner, 30 November 2026). Read the description, fun fact, *Worth
  knowing*, *Know it by*, *Habitat* and the pests line first. Buckthorn's
  *Worth knowing* covers its early leaves, its earthworm-feeding litter and
  the crop diseases it carries; its section covers berries, nests, frogs,
  streams and nitrogen instead.
- **No source names as a habit** (owner, 7 December 2026). The text never opens
  sentences with "NC State says..." or "NC State lists..."; sources live in the
  `source` columns. A source is named in the prose only when one study or an
  open disagreement is itself the point, and then sparingly. Found in Karl
  Foerster feather reed grass, whose four rows named NC State six times in
  about 700 characters. Where sources disagree the text says "accounts
  disagree". The build warns (`names its sources in the text`) when a source
  name opens a sentence or a section names more than two (`SOURCE_NAMES` in
  `scripts/lib/species-extras.mjs`; Tallamy and single studies such as "a
  Pennsylvania study found" are not counted; add a name there when a new one
  turns up).
- **No database wording** (owner, 7 December 2026). A plant database's labels
  ("wildlife food source", "bee friendly", "tagged for bees, butterflies and
  songbirds") name no animal and no observation, and mean nothing to a visitor.
  The text says which animal does what, or that it is not recorded, or leaves
  the sentence out. Nor "It lists..." or "It says...", where "It" is a
  source. The build warns on both (`uses database wording`).
- **Say what a study found and where**: "in a Norwegian study", "near
  Chicago", "in laboratory tests". Many connections rest on one or two
  studies, and the reader should know.
- **Counts as the source gives them**, saying what they count: Tallamy's
  caterpillar figures are for a whole genus ("maples as a group, about 285"),
  and appear only on native species (above).
- **Plain words.** Partners by common name: rosy maple moth, wood thrush,
  western chorus frog.

### Native, introduced, invasive, cultivar

- **Native species:** their connections in North America.
- **Introduced species:** each paragraph starts with what the plant does in
  North America, then widens to its home range, as far as each deserves; the
  two need not be equal (owner, 30 November 2026). Norway spruce's *Wildlife
  food* opens with red squirrels and red crossbills here, then goes to
  Europe's crossbills, woodpeckers and wood ants. Where a tree does little
  here, the summary says so plainly (ginkgo).
- **Introduced to Vermont, native elsewhere in North America** (river birch,
  Washington hawthorn, baldcypress, Douglas fir, northern catalpa and others
  marked `introduced` in `taxa.csv`, about 60 species): written as a native
  species is, on its connections where it grows wild, since `introduced` is
  measured from Vermont and the pages are meant for campuses anywhere,
  including those inside its range (owner, 30 November 2026). A line on how
  it does planted outside its range only where a source says. Where a
  species is far outside its range here and the sources show a real
  difference (likeliest for the western conifers, Colorado blue spruce and
  Douglas fir), the summary says so plainly, as ginkgo's does.
- **Invasive species:** what it does to the places it invades, with a line on
  its home range where that adds something (buckthorn's brimstone butterfly).
- **Hybrids:** short sections, drawing on both parents and saying so.
- **Cultivars and varieties:** their species' section, under "For *Acer
  rubrum*, the species this was selected from". A paragraph marked
  `cultivars` `no` is not lent (for one a seedless or double-flowered
  selection does not bear out); a summary marked `no` means nothing is lent.
  Ginkgo's two cultivars are male clones, so
  its *Wildlife food* paragraph, on the female trees' seeds, is about the
  species, as the note above it says.
- **Genus pages** (named only to genus): drawn from the species on campus,
  saying so in the summary.

## How a batch is done

1. List the species' existing text: description, fun fact, facts, *Know it
   by* notes, habitat, the pests line.
2. Draft the claims from memory, in a scratch file, before reading anything.
3. Check them against sources, one checker per species, run side by side;
   ask each for a verdict per claim, the figures, the exact addresses, and
   up to three connections the draft missed.
4. Write the section from what survived, to the format above.
5. `npm run data`: no ecology warnings. `npx vitest run`. Commit and push.

Things the checks have taught so far:

- **AI overviews are topic lists, not sources.** Of the owner's screenshots,
  the ostrich fern "nectar production" is unsupported (the largest survey of
  fern nectar glands, Suissa et al. 2024, does not include ostrich fern or
  its family). Penn State Extension's page says it without a source.
- **One good source can still be wrong.** Morton Arboretum gives flowering
  dogwood's fruit as ripe July to August; *Silvics*, FEIS, NC State and Trees
  and Shrubs Online give September to October. The *Know it by* note had
  Morton's date; it was corrected on 30 November 2026.
- **Citations drift.** A checker found that the paper the draft cited for
  ginkgo's seed-eating mammals was a genetics study; the right one is Del
  Tredici, Ling and Yang 1992.
- **Existing page text can be wrong too.** Bur oak's Worth knowing fact
  lists blue jays among the animals that eat its acorns; FEIS calls birds
  unlikely dispersers of acorns that big, and an Iowa study found jays
  avoided them. Its section leaves jays out, and on the owner's word
  (1 December 2026) the fact now says mice, which Silvics names, citing
  Silvics, FEIS and a Forest Service masting study instead of Wikipedia. The chestnut casebearer, a moth long
  listed as extinct, was found again in Massachusetts in 2020.
- **Run `npm run build`, not only the tests, before merging.** It type-checks
  the tests too; an unused variable in one stopped the site deploying for
  two merges (fixed 1 December 2026, PR #317).
- **Memory can be wrong about the obvious partner.** The draft had owlet
  moths pollinating witch-hazel; Anderson and Hill 2002, who followed more
  than 40,000 flowers, found fungus gnats and small bees, and fruit set under
  1 percent. FEIS's claim that Kirtland's warblers live in red pine was left
  out: they nest in young jack pine.
- FEIS has no review of sweet birch, spicebush or black tupelo. For those,
  and for insects and birds generally, Illinois Wildflowers' "Faunal
  Associations" notes (which cite their sources) served as one source among
  several, with NC State, Morton and the journal papers named in each row.
  Morton's site (mortonarb.org) answers automated visitors with a Cloudflare
  403 block, but opens in a browser; ask the owner to read a page.
- Missouri Botanical Garden opens at plantfinder.mobot.org once the missing
  intermediate certificate is trusted (scripts/ecology-tools/README.md); the
  Flora of North America, the Gymnosperm Database
  and Native Plant Trust's plant finder refused or failed for cloud sessions
  in this round. Biodiversity Heritage Library scans are readable through
  archive.org's text copies.

## History

The logs of the writing batches (28 November to 6 December 2026), the
queue they worked from, and the December review log are in git history:
see this file and `docs/ECOSYSTEM-QUEUE.md` as of commit `0c6e420`.
