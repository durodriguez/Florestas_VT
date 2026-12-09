# Know it by: notes, style and plan

Started 26 November 2026. The owner asked for the *Know it by* section of the
species pages to work like the identification column of a tree book they
own (a large-format North American tree guide, softwoods and hardwoods, one
spread per species). This file records what that book does, what the site now
does, and how to write a note.

## What the book does

Each species has a column of three to five photos, each with a short caption
under a bold label. Read across 21 spreads (yellow poplar, black locust, black
walnut, pin oak, white oak, American beech, flowering dogwood, red alder, bald
cypress, eastern redcedar, red spruce, Douglas-fir, black willow, sugarberry,
eastern cottonwood, quaking and bigtooth aspen, black cherry, sweet crab
apple, downy serviceberry, southern magnolia):

- **The label follows the plant, not a fixed list.** Bark, buds, foliage,
  needles, leaves, cones (young, pollen, male, female, seed), flowers, fruit,
  seed, nut, ripe nut, acorns, catkins, spines, thorns, "buttress and knees"
  (bald cypress), "plentiful cones" and "food source" (Douglas-fir, a squirrel
  eating a cone).
- **Labels combine** when two parts tell one story: *Flowers and fruit*,
  *Foliage and fruit*, *Leaves and flowers*, *Flowers and seeds*, *Male
  catkins on left, female cones on right*. A combined tile often has two
  photos side by side, the caption covering both.
- **It picks the parts that tell the tree apart.** Beech gets *Buds* (long,
  thin, "like cigars") instead of flowers alone; black locust gets *Spines*
  (paired at each leaf, unlike honey locust's long ones); bald cypress gets
  its knees; cottonwood its cottony *Seed*.
- **The captions are prose,** two to four sentences: what the part looks like,
  how it changes with age or season, a measurement or two, and often a
  comparison with a look-alike ("often confused with paper birch", "rather
  than the long thorns of the honey locust", "unlike other alders").
- **Bark is usually first, but not always present.** Most spreads have bark;
  a small tree's bark is often the least telling photo.

## What the site does now

- A species with rows in `data/know-it-by.csv` shows those tiles, in file
  order, up to four: a label, one photo or two side by side
  (`parts` = `flowers+fruit`), and a note in prose. Each row carries its
  source, as facts do; sources are kept in the file, not shown.
- A species without rows shows the four default tiles (bark, leaves,
  flowers, fruit) captioned from `taxa.csv`, as before. If a species has
  fewer than four written tiles, defaults fill the rest.
- Photo parts (`part-photos.csv`'s `part`): bark, leaves, flowers, fruit,
  buds, twigs, thorns, catkins, seeds, fronds, fiddleheads, spores, underside
  (of a leaf or spray), color (fall or winter color), habit (the whole
  plant), roots. For a conifer, `flowers` is its pollen cones and `fruit` its
  seed cones. The label is free text, so a `fruit` photo can be labelled
  *Pods*, *Acorns*, *Nuts* or *Cones*.
- A cultivar shows its species' written tiles, marked as the species', except
  where it has its own photo of that part (it differs there) or the row says
  `cultivars` = `no` (honeylocust's thorns: the planted ones are thornless).
  Those slots fall back to default tiles.

## How to write a note

- **Two or three sentences, under 320 characters** (the build warns past
  that). About the length of the book's.
- **What tells it apart, not a list of attributes.** Shape, size in inches,
  texture, how it changes with age or season, and where it helps, a
  comparison with a look-alike on campus (Norway vs sugar maple, white pine's
  five needles vs the two-needled pines).
- **Do not repeat** the page's description, fun fact, *Worth knowing* items
  or *Characteristics*. Read them first. Where the description already makes
  the point, add a different detail.
- **Write first, then check (owner's rule, November 2026).** Draft the
  note from what you know of the plant, then check every claim against
  sources and revise: cut or correct what they do not bear out. Do not
  start from one page and paraphrase it; notes written that way read as
  copied. Check against more than one site where you can: Morton
  Arboretum, Missouri Botanical Garden's Plant Finder, Trees and Shrubs
  Online, the Forest Service's Silvics and FEIS, Oregon State Landscape
  Plants, university extension services and arboreta, the Gymnosperm
  Database, Flora of North America. Cite the ones that confirmed the note.
  NC State's Plant Toolbox is one source among these, not the default.
  Never Wikipedia alone.
- **Our own words.** Never copy the book's captions or a source's sentences;
  both are copyrighted.

## Choosing the four

Ask what a person standing in front of the plant would use to name it, in
the order they would notice it. Good swaps:

- **Small trees and shrubs:** bark photos are hard to find and seldom
  telling; use *Habit* (the whole shrub), *Twigs*, *Buds* or *Fall color*
  instead.
- **Conifers:** pollen cones are rarely telling. Use *Buds* (fir, spruce,
  beech-like cigar buds on Douglas-fir), *Underside* (the white markings that
  tell the false cypresses apart), or *Winter color* (arborvitae's bronze).
- **Oaks:** *Catkins* is fine, but *Buds* (clustered at the twig tip) can be
  more telling in winter.
- **Thorny plants:** *Thorns* (honeylocust, hawthorns, multiflora rose).
- **Ferns:** *Fronds*, *Fiddleheads*, *Spore cases*, and the habit or the
  base of the plant (ostrich fern's vase, maidenhair's black stalks).

## Where it stands

Every species with written notes was redone by the default method on 27
November 2026. Swaps made in the book's spirit include honeylocust *Thorns*
(not on its thornless cultivars), black locust *Spines*, bald cypress
*Knees*, beech and horsechestnut *Buds*, Lombardy poplar *Shape*,
arborvitae *Winter color*, burning bush *Winged twigs* and smoketree
*Smoke*. Every photo must be a clean, natural close-up of the plant, with
no hands, coins, rulers or other objects ([SPECIES-PAGES.md](SPECIES-PAGES.md),
"Choosing a photo").

Which pages still lack photos or notes is counted by the build in
[SPECIES-PROGRESS.md](SPECIES-PROGRESS.md); the photos being looked for are
in [PHOTO-GAPS.md](PHOTO-GAPS.md); what is left to do is in
[TODO.md](TODO.md). Tools for the work are in `scripts/know-it-by-tools/`.
The November logs (counts by day, the photo audit, the list of species
redone) are in git history: see this file as of commit `0c6e420`.
