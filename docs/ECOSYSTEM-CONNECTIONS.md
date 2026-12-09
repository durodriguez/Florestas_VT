# Ecosystem connections: format, method and plan

Started 28 November 2026; format settled with the owner on 30 November 2026,
after three rounds of mock-ups. A section on every species page, between
*Where it grows wild* and *Characteristics*, on what eats the plant, lives on
it or in it, and what it does to the ground and the forest around it.
Written in `data/ecology.csv`, read by `scripts/lib/species-extras.mjs` and
shown by `scripts/lib/species-pages.mjs` (both tested).

## How a section is judged (owner, 9 December 2026)

This replaces the length targets and the short form below, which are kept as
history. For each section ask:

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
- **Tallamy genus counts:** only on native species. On a non-native tree the
  count is for its native relatives and says nothing about it; leave it out.
- **Pest and disease lists** are not ecology a passer-by can picture. Keep an
  insect only where there is something to see or a story (the lilac borer that
  mimics a paper wasp; the aphid that commutes between plums and hop fields).

Review runs in batches of about ten, weakest first, each section marked
leave, light edit or rewrite; see "Review log, December 2026" at the end.

## The format

Set as *Where it grows wild* is: plain prose under subheads, no map.

- **A summary paragraph** first, three or four sentences (about 300
  characters), naming the plant's main connections in plain words. Every
  point in it is taken up under a subhead below. In `ecology.csv` it is the
  row with no heading; a species has exactly one.
- **Three or four subheads**, each with one paragraph (about 300 to 500
  characters), ordered by what matters most for the species.
- **1,500 to 2,000 characters in all.** The build warns outside that range
  and with fewer than three subheads; it refuses a fifth subhead, a second
  summary, a section with no summary, and a row without a source.
- **Length by kind (owner, 6 December 2026).** Native trees: 1,500 to 2,000.
  Native non-trees (shrubs, vines, ferns, perennials, grasses), foreign-introduced
  species and hybrids: 1,100 to 1,500. The owner prefers substantive and
  shorter to long and thin. The build's own window stays 1,100 to 2,000, so
  it needs no change; the shorter target is a drafting guide, not a build rule.
- **Sentence case** for subheads, as every heading on the site.

### Short form (trial, 7 December 2026; bulk conversion reverted 9 December)

A summary and at most two subheads, 250 to 1,000 characters, for plants with
little documented ecology. The build picks the form from the subhead count
(`ECOLOGY_SHORT_HEADS`, `ECOLOGY_SHORT_LENGTH` in
`scripts/lib/species-extras.mjs`). The five trial sections keep it: Karl
Foerster feather reed grass, saucer magnolia, Japanese snowbell, Korean maple,
Green Giant arborvitae.

On 7 December a further 116 sections were converted by category (foreign
ornamental, hybrid, cultivar). The owner compared ten before and after and
found many worse: under a character cap the rewrite kept facts and cut the
sentences that explain them ("its seeds travel with birds, which lets it reach
open ground"), which are what make a page interesting to a general reader.
Being foreign or a cultivar does not make a section weak; padding does. All
116 were reverted to their earlier text (which keeps the source-name and
database-wording cleanup). Next: triage case by case, about ten at a time,
each marked leave, light edit or rewrite, with the owner seeing the choice
before anything changes. The length numbers are a sanity check, not a target.

### Sources: listed at the end, not marked in the text (9 December 2026)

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
"reprint"). On 9 December 485 rows were tidied to that: the variants of
Silvics, the Fire Effects Information System, NC State, Trees and Shrubs
Online, the European Atlas, UMass, Go Botany and Tallamy's counts each now read
one way.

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
- Wikimedia rate-limits this project's scripts: search through Openverse
  (`scripts/know-it-by-tools/ovcands.py`), which covers Flickr and Commons.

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
  about 700 characters (rewritten 7 December). **Cleaned 7 December 2026:**
  every section with a source name opening a sentence, or more than two named
  in it, was reworded (209 sections, 696 sentences, plus about 30 that named a
  source another way: the EU Forest Atlas as "the Atlas", "Illinois records",
  state agencies). The claims were kept and only the credit dropped; where
  sources disagree the text says "accounts disagree". The build now warns
  (`names its sources in the text`) when a source name opens a sentence or a
  section names more than two (`SOURCE_NAMES` in
  `scripts/lib/species-extras.mjs`; Tallamy and single studies such as "a
  Pennsylvania study found" are not counted; add a name there when a new one
  turns up). The rewrite pushed 12 more sections just under the 1,100 floor
  (1,055 to 1,095); they were left, not padded.
- **No database wording** (owner, 7 December 2026). A plant database's labels
  ("wildlife food source", "bee friendly", "tagged for bees, butterflies and
  songbirds") name no animal and no observation, and mean nothing to a visitor.
  The text says which animal does what, or that it is not recorded, or leaves
  the sentence out. 12 such sentences and about 35 "It lists..."/"It says..."
  sentences (where "It" was the source) were rewritten the same day; the build
  warns on both (`uses database wording`).
- **Say what a study found and where**: "in a Norwegian study", "near
  Chicago", "in laboratory tests". Many connections rest on one or two
  studies, and the reader should know.
- **Counts as the source gives them**, saying what they count: Tallamy's
  caterpillar figures are for a whole genus ("maples as a group, about 285").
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
  All six so far are marked `yes`. Ginkgo's two cultivars are male clones, so
  its *Wildlife food* paragraph, on the female trees' seeds, is about the
  species, as the note above it says.
- **Genus pages** (named only to genus): none yet. The four with many trees on
  campus would come first: crabapples, elms, serviceberries, ashes.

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

## Done

| Species | Kind | Characters |
| --- | --- | --- |
| Red maple, *Acer rubrum* | native tree | 1,680 |
| Flowering dogwood, *Cornus florida* | native understory tree | 1,578 |
| Ostrich fern, *Matteuccia struthiopteris* | native fern | 1,576 |
| Norway spruce, *Picea abies* | introduced tree, Europe | 1,668 |
| Ginkgo, *Ginkgo biloba* | introduced tree, China | 1,666 |
| Common buckthorn, *Rhamnus cathartica* | invasive shrub | 1,571 |
| Eastern white pine, *Pinus strobus* | native tree (batch 1) | 1,645 |
| Northern red oak, *Quercus rubra* | native tree (batch 1) | 1,701 |
| Swamp white oak, *Quercus bicolor* | native tree (batch 1) | 1,618 |
| Sugar maple, *Acer saccharum* | native tree (batch 1) | 1,761 |
| Pin oak, *Quercus palustris* | native tree (batch 1) | 1,540 |
| Northern white cedar, *Thuja occidentalis* | native tree (batch 2) | 1,706 |
| White spruce, *Picea glauca* | native tree (batch 2) | 1,573 |
| American basswood, *Tilia americana* | native tree (batch 2) | 1,768 |
| Silver maple, *Acer saccharinum* | native tree (batch 2) | 1,509 |
| American hornbeam, *Carpinus caroliniana* | native tree (batch 2) | 1,544 |
| Paper birch, *Betula papyrifera* | native tree (batch 3) | 1,533 |
| American sycamore, *Platanus occidentalis* | native tree (batch 3) | 1,534 |
| Bur oak, *Quercus macrocarpa* | native tree (batch 3) | 1,592 |
| American chestnut, *Castanea dentata* | native tree (batch 3) | 1,641 |
| Eastern hemlock, *Tsuga canadensis* | native tree (batch 3) | 1,736 |
| Black walnut, *Juglans nigra* | native tree (batch 4) | 1,738 |
| Tuliptree, *Liriodendron tulipifera* | native tree (batch 4) | 1,582 |
| White oak, *Quercus alba* | native tree (batch 4) | 1,825 |
| American beech, *Fagus grandifolia* | native tree (batch 4) | 1,716 |
| Eastern hophornbeam, *Ostrya virginiana* | native tree (batch 4) | 1,541 |
| Yellow birch, *Betula alleghaniensis* | native tree (batch 4) | 1,553 |
| Gray birch, *Betula populifolia* | native tree (batch 4) | 1,523 |
| Bigtooth aspen, *Populus grandidentata* | native tree (batch 5) | 1,517 |
| Boxelder, *Acer negundo* | native tree (batch 5) | 1,628 |
| Summersweet, *Clethra alnifolia* | native shrub (batch 5) | 1,543 |
| Common witchhazel, *Hamamelis virginiana* | native shrub (batch 5) | 1,613 |
| Green ash, *Fraxinus pennsylvanica* | native tree (batch 5) | 1,636 |
| Balsam fir, *Abies balsamea* | native tree (batch 5) | 1,515 |
| Sweet birch, *Betula lenta* | native tree (batch 5) | 1,591 |
| Hackberry, *Celtis occidentalis* | native tree (batch 6) | 1,889 |
| Black cherry, *Prunus serotina* | native tree (batch 6) | 1,698 |
| Pagoda dogwood, *Cornus alternifolia* | native shrub (batch 6) | 1,509 |
| Spicebush, *Lindera benzoin* | native shrub (batch 6) | 1,569 |
| Black tupelo, *Nyssa sylvatica* | native tree (batch 6) | 1,685 |
| Red pine, *Pinus resinosa* | native tree (batch 6) | 1,776 |
| Common sassafras, *Sassafras albidum* | native tree (batch 6) | 1,605 |
| Purpleleaf sand cherry, *Prunus x cistena* | hybrid or cultivar no parent (campus batch, 5 December) | 1,358 |
| Freeman's maple, *Acer x freemanii* | native elsewhere (campus batch, 5 December) | 1,826 |
| Anglojap yew, *Taxus x media* | hybrid or cultivar no parent (campus batch, 5 December) | 1,455 |
| Common boxwood, *Buxus sempervirens* | foreign introduced (campus batch, 5 December) | 1,341 |
| Common lilac, *Syringa vulgaris* | foreign introduced (campus batch, 5 December) | 1,313 |
| Beautybush, *Kolkwitzia amabilis* | foreign introduced (campus batch, 5 December) | 1,358 |
| English ivy, *Hedera helix* | foreign introduced (campus batch, 5 December) | 1,391 |
| Japanese fiber banana, *Musa basjoo* | foreign introduced (campus batch, 5 December) | 1,491 |
| Japanese pieris, *Pieris japonica* | foreign introduced (campus batch, 5 December) | 1,435 |
| River birch, *Betula nigra* | native elsewhere (campus batch, 5 December) | 1,688 |
| Norway maple, *Acer platanoides* | invasive (campus batch, 5 December) | 1,389 |
| Colorado blue spruce, *Picea pungens* | native elsewhere (campus batch, 5 December) | 1,817 |
| Austrian pine, *Pinus nigra* | foreign introduced (campus batch, 5 December) | 1,418 |
| Littleleaf linden, *Tilia cordata* | foreign introduced (campus batch, 5 December) | 1,457 |
| Japanese zelkova, *Zelkova serrata* | foreign introduced (campus batch, 5 December) | 1,421 |
| Washington hawthorn, *Crataegus phaenopyrum* | native elsewhere (campus batch, 5 December) | 1,675 |
| Japanese tree lilac, *Syringa reticulata* | foreign introduced (campus batch, 5 December) | 1,366 |
| Black locust, *Robinia pseudoacacia* | invasive (campus batch, 5 December) | 1,486 |
| Common horsechestnut, *Aesculus hippocastanum* | foreign introduced (campus batch, 5 December) | 1,590 |
| Common baldcypress, *Taxodium distichum* | native elsewhere (campus batch, 5 December) | 1,899 |
| Lombardy poplar, *Populus nigra* | foreign introduced (campus batch, 5 December) | 1,437 |
| Northern catalpa, *Catalpa speciosa* | native elsewhere (campus batch, 5 December) | 1,833 |
| Sargent cherry, *Prunus sargentii* | foreign introduced (campus batch, 5 December) | 1,282 |
| Douglas fir, *Pseudotsuga menziesii* | native elsewhere (campus batch, 5 December) | 1,678 |
| Scotch pine, *Pinus sylvestris* | foreign introduced (campus batch, 5 December) | 1,465 |
| Eastern redbud, *Cercis canadensis* | native elsewhere (campus batch, 5 December) | 1,730 |
| Dawn redwood, *Metasequoia glyptostroboides* | foreign introduced (campus batch, 5 December) | 1,424 |
| Silver linden, *Tilia tomentosa* | foreign introduced (campus batch, 5 December) | 1,467 |
| Sweetgum, *Liquidambar styraciflua* | native elsewhere (campus batch, 5 December) | 1,800 |
| Common smoketree, *Cotinus coggygria* | foreign introduced (campus batch, 5 December) | 1,285 |
| Hedge maple, *Acer campestre* | foreign introduced (campus batch, 5 December) | 1,405 |
| White fringetree, *Chionanthus virginicus* | native elsewhere (campus batch, 5 December) | 1,642 |
| Callery pear, *Pyrus calleryana* | invasive (campus batch, 5 December) | 1,380 |
| Common apple, *Malus domestica* | foreign introduced (campus batch, 5 December) | 1,394 |
| European beech, *Fagus sylvatica* | foreign introduced (campus batch, 5 December) | 1,364 |
| Katsuratree, *Cercidiphyllum japonicum* | foreign introduced (campus batch, 5 December) | 1,463 |
| Kentucky coffeetree, *Gymnocladus dioicus* | native elsewhere (campus batch, 5 December) | 1,745 |
| Kousa dogwood, *Cornus kousa* | foreign introduced (campus batch, 5 December) | 1,513 |
| Three-flower maple, *Acer triflorum* | foreign introduced (campus batch, 5 December) | 1,672 |
| Amur corktree, *Phellodendron amurense* | foreign introduced (campus batch, 5 December) | 1,322 |
| European mountain ash, *Sorbus aucuparia* | foreign introduced (campus batch, 5 December) | 1,388 |
| Four-winged silverbell, *Halesia tetraptera* | native elsewhere (campus batch, 5 December) | 1,746 |
| Japanese stewartia, *Stewartia pseudocamellia* | foreign introduced (campus batch, 5 December) | 1,301 |
| Paperbark maple, *Acer griseum* | foreign introduced (campus batch, 5 December) | 1,425 |
| White fir, *Abies concolor* | native elsewhere (campus batch, 5 December) | 1,931 |
| Yellowwood, *Cladrastis kentukea* | native elsewhere (campus batch, 5 December) | 1,763 |
| Amur maackia, *Maackia amurensis* | foreign introduced (campus batch, 5 December) | 1,311 |
| Bigleaf magnolia, *Magnolia macrophylla* | native elsewhere (campus batch, 5 December) | 1,751 |
| European hornbeam, *Carpinus betulus* | foreign introduced (campus batch, 5 December) | 1,442 |
| Hinoki falsecypress, *Chamaecyparis obtusa* | foreign introduced (campus batch, 5 December) | 1,387 |
| Japanese maple, *Acer palmatum* | foreign introduced (campus batch, 5 December) | 1,435 |
| Nordmann fir, *Abies nordmanniana* | foreign introduced (campus batch, 5 December) | 1,408 |
| Russian olive, *Elaeagnus angustifolia* | invasive (campus batch, 5 December) | 1,455 |
| Seven-son flower, *Heptacodium miconioides* | foreign introduced (campus batch, 5 December) | 1,450 |
| Sweetbay magnolia, *Magnolia virginiana* | native elsewhere (campus batch, 5 December) | 1,793 |
| Turkish filbert, *Corylus colurna* | foreign introduced (campus batch, 5 December) | 1,432 |
| Wafer ash, *Ptelea trifoliata* | native elsewhere (campus batch, 5 December) | 1,742 |
| White mulberry, *Morus alba* | invasive (campus batch, 5 December) | 1,445 |
| Peking willow, *Salix matsudana* | foreign introduced (campus batch, 5 December) | 1,353 |
| Midland hawthorn, *Crataegus laevigata* | foreign introduced (campus batch, 5 December) | 1,424 |
| Common honeylocust, *Gleditsia triacanthos* | native elsewhere (campus batch, 5 December) | 1,863 |
| Scotch elm, *Ulmus glabra* | foreign introduced (campus batch, 5 December) | 1,344 |
| Sour cherry, *Prunus cerasus* | foreign introduced (campus batch, 5 December) | 1,381 |
| Tom Thumb cotoneaster, *Cotoneaster 'Tom Thumb'* | hybrid or cultivar no parent (campus batch, 5 December) | 1,403 |
| Snow Fountains weeping cherry, *Prunus 'Snofozam'* | hybrid or cultivar no parent (campus batch, 5 December) | 1,329 |
| Green Giant arborvitae, *Thuja 'Green Giant'* | hybrid or cultivar no parent (campus batch, 5 December) | 1,340 |
| American elm, *Ulmus americana* | native tree (not on campus, 6 December) | 1,907 |
| White ash, *Fraxinus americana* | native tree (not on campus, 6 December) | 1,817 |
| Quaking aspen, *Populus tremuloides* | native tree (not on campus, 6 December) | 1,744 |
| Shagbark hickory, *Carya ovata* | native tree (not on campus, 6 December) | 1,597 |
| Eastern redcedar, *Juniperus virginiana* | native tree (not on campus, 6 December) | 1,981 |
| Allegheny serviceberry, *Amelanchier laevis* | native shrub (not on campus, 6 December) | 1,545 |
| Staghorn sumac, *Rhus typhina* | native shrub (not on campus, 6 December) | 1,968 |
| Highbush blueberry, *Vaccinium corymbosum* | native shrub (not on campus, 6 December) | 1,981 |
| Redosier dogwood, *Cornus sericea* | native shrub (queue batch 1, 6 December) | 1,727 |
| Winterberry, *Ilex verticillata* | native shrub (queue batch 1, 6 December) | 1,509 |
| American elderberry, *Sambucus canadensis* | native shrub (queue batch 1, 6 December) | 1,505 |
| Chokecherry, *Prunus virginiana* | native shrub (queue batch 1, 6 December) | 1,624 |
| Black oak, *Quercus velutina* | native tree (queue batch 1, 6 December) | 1,984 |
| Scarlet oak, *Quercus coccinea* | native tree (queue batch 1, 6 December) | 1,758 |
| Chestnut oak, *Quercus montana* | native tree (queue batch 1, 6 December) | 1,981 |
| Red spruce, *Picea rubens* | native tree (queue batch 1, 6 December) | 1,748 |
| Tamarack, *Larix laricina* | native tree (queue batch 2, 6 December) | 1,799 |
| Slippery elm, *Ulmus rubra* | native tree (queue batch 2, 6 December) | 1,611 |
| Eastern cottonwood, *Populus deltoides* | native tree (queue batch 2, 6 December) | 1,778 |
| Black willow, *Salix nigra* | native tree (queue batch 2, 6 December) | 1,576 |
| Virginia creeper, *Parthenocissus quinquefolia* | native vine (queue batch 2, 6 December) | 1,616 |
| Butternut, *Juglans cinerea* | native tree (queue batch 2, 6 December) | 1,680 |
| Bitternut hickory, *Carya cordiformis* | native tree (queue batch 2, 6 December) | 1,857 |
| Pignut hickory, *Carya glabra* | native tree (queue batch 2, 6 December) | 1,872 |
| Nannyberry, *Viburnum lentago* | native shrub (queue batch 3, 6 December) | 1,744 |
| Arrowwood viburnum, *Viburnum dentatum* | native shrub (queue batch 3, 6 December) | 1,651 |
| Ninebark, *Physocarpus opulifolius* | native shrub (queue batch 3, 6 December) | 994 |
| Gray dogwood, *Cornus racemosa* | native shrub (queue batch 3, 6 December) | 1,667 |
| Downy serviceberry, *Amelanchier arborea* | native shrub (queue batch 3, 6 December) | 1,934 |
| Shadblow serviceberry, *Amelanchier canadensis* | native shrub (queue batch 3, 6 December) | 1,914 |
| Black chokeberry, *Aronia melanocarpa* | native shrub (queue batch 3, 6 December) | 1,598 |
| Buttonbush, *Cephalanthus occidentalis* | native shrub (queue batch 3, 6 December) | 1,925 |
| Pitch pine, *Pinus rigida* | native tree (queue batch 4, 6 December) | 1,979 |
| Black maple, *Acer nigrum* | native tree (queue batch 4, 6 December) | 1,727 |
| Pin cherry, *Prunus pensylvanica* | native tree (queue batch 4, 6 December) | 1,900 |
| American plum, *Prunus americana* | native tree (queue batch 4, 6 December) | 1,853 |
| Chinkapin oak, *Quercus muehlenbergii* | native tree (queue batch 4, 6 December) | 1,939 |
| Red mulberry, *Morus rubra* | native tree (queue batch 4, 6 December) | 1,975 |
| Balsam poplar, *Populus balsamifera* | native tree (queue batch 4, 6 December) | 1,958 |
| Common juniper, *Juniperus communis* | native shrub (queue batch 4, 6 December) | 1,907 |
| American bladdernut, *Staphylea trifolia* | native shrub (queue batch 5, 6 December) | 1,413 |
| Fragrant sumac, *Rhus aromatica* | native shrub (queue batch 5, 6 December) | 1,696 |
| Bush honeysuckle, *Diervilla lonicera* | native shrub (queue batch 5, 6 December) | 1,413 |
| Creeping juniper, *Juniperus horizontalis* | native shrub (queue batch 5, 6 December) | 1,978 |
| Christmas fern, *Polystichum acrostichoides* | native fern (queue batch 5, 6 December) | 1,287 |
| Lady fern, *Athyrium filix-femina* | native fern (queue batch 5, 6 December) | 1,258 |
| Northern maidenhair fern, *Adiantum pedatum* | native fern (queue batch 5, 6 December; redone with owner's leads) | 1,653 |
| New York fern, *Amauropelta noveboracensis* | native fern (queue batch 5, 6 December) | 1,583 |

Single-study points, to list with the single-source facts: the capercaillie
roosts (Norway spruce), the western chorus frog embryos (buckthorn), the
Norwegian plots (ostrich fern), the raccoon dog latrines (ginkgo); and from
batch 1, the Virginia Tech blue jay count (pin oak), the Missouri flooding
trial (swamp white oak), the 1927 double fungal sheaths (swamp white oak),
the Harvard Forest pollination study and the Michigan chipmunk study (sugar
maple); and from batch 2, the Yukon grouse feeding trees and squirrel
litters (white spruce), the Ontario vole girdling and Wisconsin seed count
(basswood), the Ohio beaver study (silver maple), the Cheoah River beaver
study and Rhode Island fire record (hornbeam); and from batch 3, the
Kellogg hummingbird study (paper birch), the Delaware Water Gap trout and
Connecticut bird studies (hemlock), the Coweeta mast study, the Virginia
caddisfly study and the New York pollinator study (chestnut), the Chicago
and Kansas caching studies and the Minnesota seedling-fungi study (bur
oak); and from batches 4 to 6 (4 December), the southern Illinois autumn-olive
plantations (black walnut), the West Virginia stored-seed counts (tuliptree),
the Michigan blue jay study (white oak), the western Massachusetts bear-cub
counts (beech), the New Hampshire browsing study (yellow birch), the central
New York cavity count (bigtooth aspen), the 2006 summersweet pollination
study, the witch-hazel pollination study begun in 1977, the Tennessee and
West Virginia burns (witch-hazel), the North Dakota and Little Missouri bird
counts (green ash), the Isle Royale and Whiteface Mountain studies (balsam
fir), the Connecticut-Massachusetts logging study and the Boston University
and Harvard water-use study (sweet birch), the Brownfield Woods foraging study
and Konza Prairie record (hackberry), the Chippewa National Forest eagle nests
(red pine), the Tennessee old-field study (sassafras) and the spicebush
herbivory and pollen-tube studies.

## Campus batch, 5 December 2026: how it was done, and what it cost

All 72 species on the campus map without a section were drafted from memory
by nine Sonnet helpers (no web), then checked against sources, one Opus
helper per two or three species. 66 were finished; the checks of six more were
cut off by the usage limit. Plants from outside North
America got a shorter section, 1,100 to 1,500 characters; the build now warns
only outside 1,100 to 2,000. Cost lesson: 24 Opus checkers running at once,
each making 40 to 100 searches and page fetches, used up a 5-hour limit in
minutes. Do the checking in small waves (three at a time at most), on Sonnet
for the common cases, and keep Opus for the species with many trees or
disputed claims.

The last six (English oak, shingle oak, northern pin oak, swamp chestnut oak,
Alaska cedar, corneliancherry dogwood) were finished the same day with Sonnet
helpers, two at a time, about eight sources a species. Every campus species
page now has its section.

## Natives not on campus: batch 7, 6 December 2026

Eight species (of 72 rows in `taxa.csv` that are native, unmapped and have no section;
about 50 are species, the rest cultivars, which borrow their species'). Method: two Sonnet drafters from memory with no web, then two Sonnet
checkers, four species each, about eight sources a species; never more than
two helpers at once. The checks changed or dropped 10 to 14 claims a species.
Examples: white ash's soil-calcium paragraph (no source; cut); shagbark
hickory's slow-decaying leaves (cut) and regal moth pupating in leaf litter
(it pupates in soil); the oriole decline tied to Dutch elm disease (Audubon);
a flicker and a mourning dove cut from redcedar; the drafted claim that
Tallamy's lists give one number (they differ by version: elms 206 to 215,
ashes 141 to 149; the section gives the range). Tallamy figures were read
only in reprints; the originals were not opened. Morton, Missouri Botanical
Garden, the Gymnosperm Database and eFloras were not opened.

Single-study or single-source points: Wyoming heartrot cavity study (aspen),
Nebraska 83 percent ground-layer figure (redcedar), Audubon's 40 percent of
borers eaten by woodpeckers (white ash), Goulart et al. 1993 fertilizer
experiment (blueberry), the Nature Conservancy elm planting figures.
Staghorn sumac's pith-nesting bees rest on a New England plant guide for
staghorn itself, and on Minnesota extension and Illinois Wildflowers for sumac
generally. Page-text issue found and not changed: highbush blueberry's page
says its leaves feed brown elfin caterpillars; the sources found name other
heath-family hosts, not highbush blueberry.

## Queue batch 1, 6 December 2026

Redosier dogwood, winterberry, American elderberry, chokecherry, black oak,
scarlet oak, chestnut oak, red spruce. Same method (two Sonnet drafters, two
Sonnet checkers), with each checker told which sites are dead from a cloud
session and asked to keep a verbatim quote per claim; two figures spot-checked
against FEIS by hand (scarlet oak cavities 21.2 percent; chestnut oak acorns
0.5 percent buried) and both held.

What the checks corrected: winterberry's frost-softened berries and spring azure
on holly (no source; dropped); the dogwood sawfly (no source); the Tallamy
count for cherries and plums is 429, not the remembered 456; black oak is
intermediate, not intolerant, in shade; the Millbrook mouse-and-tick study is
about oaks generally and already on the red oak page; the red spruce
acid-rain paragraph duplicated the page's pests line and was replaced by the
Hubbard Brook calcium experiment. Elderberry's nectar is hedged because
sources disagree.

**Ragin' Red corrected (owner, 6 December 2026):** the plant was filed as a
redosier dogwood. It is *Cornus florida* 'JN13' (US plant patent PP29,424:
open-pollinated seedling from Belvidere, Tennessee, selected 2011; developing
leaves dark red, autumn leaves dark red to orange; sellers call the bracts
the reddest of any dogwood; Sooner Plant Farm and Wayside Gardens give zones
5 to 8, 20 to 25 feet tall). Its taxa row is now `cornus-florida-ragin-red`
with its own description and fun fact (checked against the patent and
Sooner Plant Farm), and it borrows flowering dogwood's section. Redosier
dogwood's paragraphs are `cultivars` blank again. The owner has a specimen
bought from Sooner Plant Farm; it is not yet on the map. Chokecherry's *Wildlife shelter* paragraph is `no` for 'Canada Red' (NDSU says
it was grafted to reduce suckering). Winterberry has no section on a cultivar.
Elderberry's page says "underground stems"; MDC, USDA and NC State say root
suckers. Single-study points: Rochester fruit-fat study (redosier), Hubbard
Brook calcium watershed (red spruce), Webster and Nielsen 1984 (scarlet oak's
ant-tended hairstreak), Kentucky bee ranking (winterberry).

## Queue batch 2, 6 December 2026

Tamarack, slippery elm, eastern cottonwood, black willow, Virginia creeper,
butternut, bitternut hickory, pignut hickory. Same method as batch 1. Two
helper reports were about 120,000 to 130,000 tokens each for four species, a
little under batch 1's.

What the checks corrected: Virginia creeper's berries are medium in fat
(20 to 25 percent, Jenkins Arboretum), not low as drafted, and its bird names
were cut because only a search summary named them; pignut hickory's thick
bark does not protect it, FEIS says hickory's tight bark scars *more* than
most; bitternut's mycorrhiza claim, the butternut's walnut sphinx, bears and
pine claims, and hickory luna-moth and horned-devil repeats were cut. Tallamy
counts as the 2009 reprint gives them: hickories 235, walnuts 129
(black walnut and butternut together), Virginia creeper's genus 32, poplars
368, willows 455, elms 213. Two summaries repeated their count and were
trimmed. Spot-checked by hand against the Forest Service: pignut nuts "highly
palatable" and hickory bark scarring, and the 65 percent weevil loss in
Silvics. All held.

**Page-text issues, not changed:** bitternut's page says its nuts are "too
bitter for anything but squirrels" (FEIS, Silvics and Illinois Wildflowers say
wildlife make little use of them, and none single out squirrels); pignut's
page says its nuts are usually bitter, but FEIS calls them highly palatable
(UF/IFAS says bitter, so the sources disagree); Virginia creeper's page says
the berries are "harmless to birds", which was not checked. Single-source
points: great gray owl nesting in tamarack (UNH, "reportedly"), the Ohio
Indiana-bat study (bitternut, not used), the southern Illinois tanager and
cuckoo foraging study (bitternut).

## Queue batch 3 and the source packs, 6 December 2026

Nannyberry, arrowwood viburnum, ninebark, gray dogwood, downy serviceberry,
shadblow serviceberry, black chokeberry, buttonbush. First batch with
`scripts/ecology-tools/fetch_sources.py`: it writes a short "source pack" per
species (Tallamy genus count, FEIS, Silvics, Illinois Wildflowers, NC State,
Trees and Shrubs Online; Missouri Botanical Garden added 7 December 2026; 2,600 to 16,000 characters) and the checker reads it
first, searching only for gaps. Measured against batches 1 and 2 (helper
reports; tokens are a helper's whole run):

| | Batch 1 checkers | Batch 2 checkers | Batch 3 checkers (packs) |
| --- | --- | --- | --- |
| Tokens each | 164,000 and 165,000 | 121,000 and 129,000 | 117,000 and 120,000 |
| Searches and fetches each | 86 and 70 | 41 and 57 | 20 and 26 (12 and 17 beyond the pack) |
| Minutes each | 7 and 9 | 3.5 and 4.7 | 2.7 and 3.4 |

So the packs cut searching by a half to three quarters and time by a quarter to
a half, but tokens by only about 5 percent against batch 2 (about 28 against
batch 1). Most of what is left is the checker's own reasoning and the JSON it
writes, not page fetching. The script found Silvics for no shrub (it covers
trees), FEIS for only some, and Illinois Wildflowers for most.

What the checks corrected: the draft said viburnum fruit is low in fat and
eaten late; Smith et al. 2013 measured arrowwood fruit at 48.7 percent fat
and gray dogwood at 34.9 percent, the highest of the fruits monitored; the
viburnum leaf beetle was first found in Ontario in 1947 (not near Ottawa; the
first United States find was in New York in 1996); the arrowwood
cross-pollination claim was cut to what Penn State says (viburnums are
generally self-incompatible); buttonbush's toxicity is stated as the sources
give it, unsettled; black chokeberry's fruit is said to fall soon after
ripening by one source and to persist into winter by another, and the text
says so. Tallamy counts are the January 2022 reprint's: viburnums 97, dogwoods
115, serviceberries 119; it has no entry for *Physocarpus*, *Aronia* or
*Cephalanthus*, and the text says so.

**Ninebark is short on purpose:** 994 characters and two subheads (the build
warns on both). The checker found little documented about its ecology beyond
the Illinois Wildflowers insect table and a Missouri field guide, and cut
instead of padding. The owner may accept that, ask for more digging later,
or drop the warning. Single-source points: the Burgess et al. 2014
apomixis counts for shadblow (seen as an abstract snippet only); the New York
1996 leaf-beetle date (dontmovefirewood.org); nannyberry's nest-site list is
for viburnums as a group, and says so.

## Queue batch 4, 6 December 2026

Pitch pine, black maple, pin cherry, American plum, chinkapin oak, red
mulberry, balsam poplar, common juniper. Source packs again. Checkers used
156,000 and 157,000 tokens, 22 and 47 tool calls, 3.8 and 6.7 minutes: more
tokens than batch 3's (117,000 and 120,000), because the packs were bigger
(8,700 to 20,000 characters against 2,600 to 16,000) and these species have
more to check; searching was still well under batches 1 and 2.

What the checks corrected: black maple's sapsucker, hummingbird and
calcium-litter claims are known for maples in general, not shown for black
maple, so were cut; pin cherry's Hubbard Brook claim was cut (FEIS says only
that it "sequesters nutrients that might otherwise be lost"); the pitch pine
southern-beetle spread, pine devil moth, Vermont sites and mine-spoil
plantings were dropped, and the Massachusetts barrens brochure credits scrub
oak, not pitch pine, with feeding 16 of 56 moths of concern; the drafter's
"about 370" poplar count is 358; litter claims for chinkapin, red mulberry
and balsam poplar were all dropped, and the one study found on balsam poplar
(Schimel, Cates and Ruess 1998, Tanana floodplain; abstract only) points the
other way: its tannins slow decomposition in alder soils. Juniper's gall
midge, rust and arbuscular mycorrhiza claims were dropped; Britain's juniper
carpet moth and the *Phytophthora* decline are kept, each on one source.
Tallamy counts are the January 2022 reprint's: oaks 518, poplars 358, pines
191, maples 287, cherries and plums 429; it has no entry for *Morus* or
*Juniperus*, and the text gives none. Spot-checked by hand: pin cherry's "at
least 25 nongame birds" in FEIS, and the Tallamy counts in the PDF.

**Page-text issues, not changed:** red mulberry's page blames hybridization for
its scarcity, while Silvics and FEIS say "possibly a bacterial disease"; the
chinkapin fun fact says its acorns have "far less tannin than most", which
the checker could not verify either way. The pack for balsam poplar held NC
State's page for swamp cottonwood, so `fetch_sources.py` now rejects an NC
State or Trees and Shrubs page that does not name the species. Single-study
and single-source points: British juniper carpet moth, the *Phytophthora*
dieback, the Massachusetts brochure, the Tanana tannin abstract.

## Queue batch 5, 6 December 2026

American bladdernut, fragrant sumac, bush honeysuckle, creeping juniper,
Christmas fern, lady fern, northern maidenhair fern, New York fern. Source
packs again. These are thin species: the shrub checker made 29 fetches beyond
the pack and 156,000 tokens, the fern checker 26 beyond the pack and 129,000
tokens. Four sections run under 1,500 characters and one under the build's
1,100 floor: ~~maidenhair 752~~ (redone, now 1,653; see below), New York fern 1,583, lady fern 1,258,
Christmas fern 1,287, bladdernut 1,413 and bush honeysuckle 1,413. The
checkers cut rather than pad (owner's rule), and the sources simply have
little on them: Illinois Wildflowers calls what is known of lady and
maidenhair ferns' animal associations "limited".

What the checks corrected: *Andrena rhois*, the drafted sumac specialist bee,
does not exist in the sources found (cut); hummingbirds on bush honeysuckle
and the hummingbird clearwing moth (no source; the snowberry clearwing is
documented, Illinois DNR and New York Metropolitan Flora); fern moths and
sawflies on Christmas, lady and maidenhair ferns (cut; the pink-shaded fern
moth is confirmed only on New York fern); the Pennsylvania study (Horsley,
Stout and deCalesta 2003) names black cherry, not sugar maple, as the seedling
the ferns interfere with; the maidenhair calcium claim (sources disagree);
mycorrhiza on all four ferns (no source); creeping juniper's hairstreak
(only a hybrid record) and its snakes and lizards (cut). Bladdernut's
floating capsules rest on Missouri's conservation department alone. Sumac:
sources disagree on browsing (moose and deer browse sumacs generally,
Illinois Wildflowers; NC State rates fragrant sumac deer and rabbit
resistant), and the text says so.

**Page-text issues, not changed:** (Correction, 6 December: an earlier note here said fragrant sumac's "from Vermont" was doubtful. It was a misreading. Go Botany says native in CT and VT, S3 (uncommon) in Vermont, introduced only in MA; the page is fine.) Christmas fern's page says deer browse
it only lightly; Illinois Wildflowers, Northern Woodlands and Maryland
Extension say deer take it mainly in hard winters, and Maryland says
overpopulated herds now graze it. Single-source points: lady fern's spore
bank (one Spanish pine wood); New York fern's under-0.5-percent light
(Penn State, for three ferns together); Christmas fern's ovenbird and veery
nests (Northern Woodlands); creeping juniper's Montana grouse and mule deer
percentages (FEIS).

## Order of work

**The fixed queue is [ECOSYSTEM-QUEUE.md](ECOSYSTEM-QUEUE.md)** (set 6 December 2026): every
species still without a section, in order, in batches of eight (4 + 4 for two
helpers). Take the next batch from it. The list below is the older outline.

Most planted first within each group. The progress page counts the section
(`ecosystem connections`), so what is left is listed there and in
[SPECIES-PROGRESS.md](SPECIES-PROGRESS.md).

1. **Native species: every one with trees on the campus map is done** (batch 1
   done 30 November 2026: white pine, red oak, swamp white oak, sugar maple,
   pin oak; batch 2: northern white cedar, white spruce, basswood, silver
   maple, hornbeam; batch 3, 1 December: paper birch, sycamore, bur oak,
   American chestnut, eastern hemlock; batches 4 to 6, 4 December, seven
   species each: black walnut, tuliptree, white oak, American beech,
   hophornbeam, yellow birch, gray birch; bigtooth aspen, boxelder,
   summersweet, witch-hazel, green ash, balsam fir, sweet birch; hackberry,
   black cherry, pagoda dogwood, spicebush, black tupelo, red pine,
   sassafras). About 50 natives were left, none of them on a mapped tree; batch 7
   (6 December) did eight. Next: American bladdernut, American elderberry,
   American plum, red spruce, tamarack, pitch pine… These can wait behind the invasive and introduced
   species that are on campus.
2. **Invasive species, 13 left:** Norway maple, black locust, Callery pear,
   Russian olive, white mulberry, then those not yet mapped on campus.
3. **Introduced species, 190 left:** river birch, Freeman maple, Colorado blue
   spruce, Austrian pine, littleleaf linden, Japanese zelkova, Washington
   hawthorn, Japanese tree lilac… (mockernut hickory: settled 6 December 2026,
   introduced, written as native-elsewhere at tree length.)
4. **Cultivars** (marking each species paragraph `yes` or `no` as it is
   written) **and the four busiest genus pages.**

At eight to ten species a batch, about 30 batches.

**Maidenhair redone (owner's leads, 6 December 2026).** Held: shelter for small
mammals and toads (NC State, Native Plant Trust, Lady Bird Johnson Wildflower
Center); two aphids (Illinois Wildflowers); deer resistance; Green Mountain
maidenhair, a separate Vermont/Quebec serpentine fern of hybrid origin
(UVM Forest Ecosystem Monitoring Cooperative). Weak: bird nest use (NC State
only, no bird named), erosion control (Native Plant Trust, "minimal"). Not
supported: leaf litter nutrient cycling. Left out as outside the section's
format: ethnobotany and garden use. A spore-dispersal distance figure was
dropped because only a search summary showed it, not the paper.


## Review log, December 2026

Batch 1 (9 December): Karl Foerster feather reed grass and Green Giant
arborvitae light edits; saucer magnolia, Korean maple, Japanese snowbell,
lilacs (genus), Miss Kim lilac, cherry plum, Mongolian linden and Japanese
flowering crabapple rewritten. Japanese flowering crabapple corrected: its
fruit usually does not last beyond fall (Missouri Botanical Garden), so the
winter-bird list for crabapples in general came out.

Batch 2 (9 December): Higan cherry, Mongolian linden hybrid, Peking lilac,
Japanese elm, large-leaved linden, Loebner magnolia, Japanese flowering
cherry, weeping willow, Oriental spruce and common linden rewritten.

Batch 3 (9 December): Verdant Hills boxwood, Brouwer's Beauty andromeda,
ghost bramble, Tatarian maple, forsythia (genus), hawthorn hybrid, Amur
chokecherry, lacebark elm, peach and creeping cotoneaster rewritten.

Batch 4 (9 December): catawba rhododendron and Japanese spiraea light edits;
Bosnian pine, Triple Crown blackberry, Fall Gold raspberry, birch hybrid,
Clemons oak, Swiss stone pine, Boston ivy and Serbian spruce rewritten.

Batch 5 (9 December): Japanese cornel, mugo pine, crabapples (genus),
cherries (genus), sweet crabapple, London planetree, contorted hazelnut,
Shantung maple, Japanese white pine and lacebark pine. New material: black
cherry seed dispersal and seed bank (Silvics), hazel's history and the
corkscrew hazel's 1863 origin (Trees and Shrubs Online), nutcrackers caching
Japanese white pine seed on Mount Fuji (Nishi and Bekku 2015; Bekku and
others 2019).

Batch 6 (9 December): dogwoods (genus), Show Off forsythia, Yoshino cherry,
Siberian peashrub, green hawthorn, Miyabe maple, trident maple, black alder,
Chinese chestnut and Sargent crabapple. New material: peashrub's popping pods
(Oregon State, University of Minnesota, Wisconsin DNR); sparrow damage to
Yoshino blossom put at under half a percent of flowers (Matsui and Mikami
2019).

Batch 7 (9 December): European bird cherry, blue holly, Manchurian alder,
sawtooth oak and shadblow serviceberry rewritten; willows, spruces, junipers
and rhododendrons (genus pages) light edits; Lombardy poplar left as is. New
material: bird cherry ermine moth (Royal Horticultural Society) and bird
cherry's escape along Anchorage streams (US Geological Survey; Alaska
Division of Agriculture).

Batch 8 (9 December): large fothergilla and red mulberry rewritten; common
pear and hybrid paperbark maple cut to short notes; magnolias, hawthorns and
maples (genus pages) and umbrella magnolia light edits; American beech and
white ash left as they are. New material: red mulberry's decline in Ontario
through hybridization with white mulberry (Government of Ontario). Umbrella
magnolia no longer says which flower parts ripen first: the Florida Native
Plant Society's account conflicts with the usual description of magnolias.

Batch 9 (9 December): northern maidenhair fern and oakleaf mountain ash
rewritten; Chinese fringetree and Swedish whitebeam cut to short notes;
European ash and the two hydrangeas light edits. Sources tidied where a
caterpillar count had been removed but its citation remained (European ash,
hawthorns, spruces). New material: the Green Mountain maidenhair's range
and origin (Go Botany; University of Vermont).

Batch 10 (9 December): Chinese juniper and sycamore maple rewritten; Dwarf
Everbearing black mulberry and Korean sun pear cut to short notes; southern
magnolia, hybrid witchhazel, red horsechestnut, ashes and serviceberries
(genus pages) light edits; mockernut hickory left as is.

Batch 11 (9 December): genus caterpillar counts, and the Tallamy citations
that went with them, removed from twelve non-native species: paperbark
maple, common apple, sour cherry, Snow Fountains cherry, Peking willow, wych
elm, Siberian elm, white poplar, Amur maple, white willow, English walnut
and Spaeth alder. The counts stay on the oak hybrids with a native parent
(Crimson Spire, Ware oak), whose leaves native oak insects can use.

Batch 12 (9 December): light edits, mostly cutting pest lists, to yews,
Japanese kerria, pears, spireas and buckthorns (genus pages) and mimosa.
Lombardy poplar's genus caterpillar count also removed.

Oak hybrids (9 December, owner): the genus caterpillar count and its
citation are removed from Crimson Spire and Ware oak as well. Counts now
appear only on species native to North America and their natural hybrids.

Batch 15 (9 December), the start of the full read-through of the remaining
224 species: 24 read. Leave: boxelder, black tupelo, Washington hawthorn,
littleleaf linden, bigtooth aspen. Short notes: the two Chiffon roses of
Sharon and star magnolia. Light edits (pest lists, "not recorded"
sentences and source names out of the text) to the other 16.

Batch 16 (9 December): 30 species read. Leave: American hornbeam, ostrich
fern, common and creeping juniper, European beech, hedge maple, Japanese
pieris, American elderberry. Hardy rubber tree cut to a short note.
Butternut gained butternut canker, its main story, which the section had
left out (Silvics; NC State). Light edits to the other 20.

Batch 17 (9 December): 28 species read. Ten left as they are (green ash,
eastern white pine, eastern cottonwood, Amur maackia, apple serviceberry,
Nordmann fir, northern pin oak, Freeman's maple, lady fern, Christmas fern).
Japanese pagoda tree and Japanese cedar cut to short sections. Japanese
barberry gained its link to Lyme disease ticks (UConn; Williams, Linske and
Ward 2017). Light edits to the other 15.

Batch 18 (56 species, positions 83–138 of the remaining list): no
rewrites. Light edits to 35, mostly taking source names and count
caveats out of the running text ("FEIS says", "Tallamy's January 2022
list, a genus count", "a Nebraska prairie manager"), plus a duplicated
spring azure sentence, a repeated animal list on persimmon, a drafting
leftover on giant sequoia, and a few filler lines on planting advice or
studies with no result. "Gypsy moth" is now "spongy moth" throughout,
its common name since 2022. The other 21 left as they were.

Batch 19 (56 species, positions 139–194): southern catalpa cut to a
short note. Its Wildlife food section said only that the sources were
silent, and its Light and competition section was nursery copy. It is
rewritten from the tree's wild habitat, with Missouri Botanical Garden
added to NC State. Light edits to 32 others, the same kinds as batch
18, plus redosier dogwood's Stream banks, which was a planting recipe
and now says what the shrub does to a bank (FEIS on its rooting
stems). The other 23 left as they were.

Batch 20 (30 species, positions 195–224, the end of the list): black
chokeberry rewritten. Its sections were hedges and deer-protection
advice, and the Forest Service seed manual and NRCS plant guide
settled what the others disagreed on: the fruit shrivels and mostly
drops soon after ripening, and small bees pollinate it. Six cut to
short notes by dropping sections that were siting or garden advice
(Japanese stewartia, Siberian iris, old-fashioned weigela, sawara
falsecypress) or wrong (both maiden grass cultivars said the grass
"attracts pollinators", but grasses are wind-pollinated). A leftover
"XX" placeholder on Chinese redbud removed. Light edits to 15 others,
and 8 left as they were. This completes the read of all species.
