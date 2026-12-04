# Ecosystem connections: format, method and plan

Started 28 November 2026; format settled with the owner on 30 November 2026,
after three rounds of mock-ups. A section on every species page, between
*Where it grows wild* and *Characteristics*, on what eats the plant, lives on
it or in it, and what it does to the ground and the forest around it.
Written in `data/ecology.csv`, read by `scripts/lib/species-extras.mjs` and
shown by `scripts/lib/species-pages.mjs` (both tested).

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
- **Sentence case** for subheads, as every heading on the site.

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
  Morton's pages refuse plain command-line requests (403) but open in a
  browser.
- Missouri Botanical Garden, Flora of North America, the Gymnosperm Database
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

## Order of work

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
   sassafras). About 50 natives are left, none of them yet on a mapped tree:
   Allegheny serviceberry, American bladdernut, American elderberry, American
   elm, American plum… These can wait behind the invasive and introduced
   species that are on campus.
2. **Invasive species, 13 left:** Norway maple, black locust, Callery pear,
   Russian olive, white mulberry, then those not yet mapped on campus.
3. **Introduced species, 190 left:** river birch, Freeman maple, Colorado blue
   spruce, Austrian pine, littleleaf linden, Japanese zelkova, Washington
   hawthorn, Japanese tree lilac… (mockernut hickory has no origin recorded in
   `taxa.csv`; settle that first.)
4. **Cultivars** (marking each species paragraph `yes` or `no` as it is
   written) **and the four busiest genus pages.**

At eight to ten species a batch, about 30 batches.
