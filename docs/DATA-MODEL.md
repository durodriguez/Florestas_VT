# Data model

All plant data lives in plain CSV files in `data/`. They are the source of
truth — everything the website loads is generated from them by `npm run data`.
CSV was chosen deliberately: a surveyor can open these in Excel, Numbers or
Google Sheets, and every change shows up as a readable diff in git.

```
data/taxa.csv         one row per species/cultivar   (what a plant is)
data/plants.csv       one row per mapped individual  (what it is, where it stands)
data/observations.csv one row per plant per visit    (what someone measured, and when)
data/collections.csv  campus areas / beds
data/tours.csv        walking tours, and data/tour-stops.csv their stops
data/campus-areas.geojson  campus boundary + the six named campuses
data/species-aliases.csv   free-text species names -> taxon_id
data/config.json      site name, map centre, campus bounds
```

Two splits run through this, and both exist to stop one fact being written in
more than one place.

**taxa.csv vs plants.csv** — species facts (flower colour, hardiness zone,
description) are written **once** per species, not repeated on all 400 sugar
maples. `plants.csv` refers to a species by `taxon_id`.

**plants.csv vs observations.csv** — a tree's identity does not change when
somebody walks past it with a tape measure. `plants.csv` holds what it is and
where it stands; every measurement belongs to the day it was taken, and lives
in `observations.csv` as one row per plant per visit.

That second split is the difference between a snapshot and a record. With one
row per tree, a 2028 re-survey overwrites the 2026 diameter and the growth
between them is gone — not archived, not flagged, just gone, with nothing on
screen looking wrong. Appending instead means the map still shows the latest
reading, and the earlier ones are still there to be asked about.

---

## taxa.csv

| Column | Required | Notes |
|---|---|---|
| `taxon_id` | ✅ | Stable slug, e.g. `acer-saccharum`. Never reuse or renumber. |
| `scientific_name` | ✅ | Full name as normally written, e.g. `Acer saccharum` |
| `common_name` | ✅ | `Sugar maple` |
| `family` | ✅ | `Sapindaceae` |
| `genus` | ✅ | `Acer` — blank only for `unknown`, below |
| `species` | | `saccharum` — blank for hybrids and genus-only cultivars |
| `infraspecific` | | `var. inermis`, `subsp. nigrum` |
| `cultivar` | | `Princeton` — no quote marks, the site adds them |
| `plant_type` | ✅ | `deciduous-tree`, `evergreen-tree`, `shrub`, `perennial`, `annual`, `vine`, `grass`, `unknown` |
| `origin` | | `vermont-native`, `vermont-invasive`, `introduced` |
| `flower_color` | | free text, one word: `pink`, `yellow-green` — a hyphenated pair here is one blended colour, not a sequence |
| `flower_months` | | month numbers, e.g. `4,5` for April–May |
| `fruit_color`, `fruit_months` | | same shape as the flower columns; blank for ferns, which bear spores, not fruit |
| `leaf_color` | | summer leaf color, **only where it is not green**: `purple` (Crimson King), `gold`, `blue-gray` (blue spruce). Blank means green. It colors the Leaves row of the year table and the map's summer months. One of `purple`, `red-purple`, `purple-red`, `gold`, `yellow`, `yellow-green`, `blue-gray` (vocab.mjs `LEAF_COLORS`); the build refuses another word until it is added there and given a color in season.ts |
| `fall_color` | | `orange`, `yellow`, `none` — a hyphenated pair is a **progression**, earliest first: `orange-red` turns orange, then red |
| `mature_height_ft` | | number |
| `mature_spread_ft` | | number — typical crown width at maturity |
| `bark_profile` | | short description; bark is usually the most reliable field cue |
| `pest_resistance` | | known pest and disease **pressure**, not a resistance score — see below |
| `soil_preference` | | moisture, drainage and pH in a phrase; light now has its own column |
| `light` | | how much sun it wants, one of `full sun`, `sun to part shade`, `part shade`, `part shade to shade`, `shade`. Full sun is six hours or more of direct sun a day, part shade two to six, shade less than two. What the plant does best in, not the most shade it survives. Shown in Characteristics and the explorer's About section. Blank where no source gives it |
| `growth` | | how fast it grows, one of `slow`, `slow to medium`, `medium`, `medium to fast`, `fast`, as the sources put it, for a young plant in a good site: slow is under 12 inches of height a year, medium 12 to 24, fast over 24. A word, not a number, because the sources give words and a figure would look more exact than any tree is. Shown with its inches. A cultivar takes its species' value unless a source says it differs (dwarf conifers grow slower). Blank where no source gives it. Sources for both columns: docs/LIGHT-GROWTH.md |
| `hardiness_zones` | | `3-8` |
| `lifespan` | | typical lifespan **in the wild**, as text: `150–250 years`. Planted street and campus trees often live far shorter. Written from knowledge and checked against Silvics, FEIS or another reputable source, as the rest of the file was. Blank where no source gives one. Shown in Characteristics and the explorer's About section. A cultivar takes its species' value. Filled for every tree, shrub and vine on 27 November 2026; ferns, perennials, genus-only entries and cultivars of species with no row of their own are blank |
| `wikipedia_url` | | linked from the plant record. Derived from the scientific name, so run `npm run check:links` to confirm they resolve — a redirect is fine and usually means the name is a synonym of the accepted one |
| `description` | | one or two sentences shown on the record |
| `fun_fact` | | one line about the species, shown on every plant of it — see the rule below |

## plants.csv

One row per tree, for as long as the tree exists. Nothing here is a
measurement, which is why a re-survey never rewrites one of these rows.

| Column | Required | Notes |
|---|---|---|
| `plant_id` | ✅ | Accession number, e.g. `UVM-0763`. **Permanent** — it is what the QR code encodes. |
| `taxon_id` | ✅ | Must exist in `taxa.csv` |
| `lat`, `lng` | ✅ | Decimal degrees, WGS84, 6 decimal places (~0.1 m) |
| `geolocation_notes` | | how the position was arrived at — `GPS ±3 m`, `Position set by pin on imagery` |
| `collection_id` | | Must exist in `collections.csv` |
| `planted_year` | | blank for naturally regenerated plants |
| `dedication_label` | | what the plaque says, e.g. `In memory of John Dewey` |
| `story` | | one line about *this* tree — where it came from, what happened to it |
| `source_id` | | the id this row carried in the system it was imported from. Blank for a plant recorded here. Never sent to the browser. |

### source_id, and why an import needs it

An importer has to be able to run twice. The second run must recognise the
rows the first one created, or it quietly doubles the dataset.

For a tagged tree that is easy: the tag *is* the identity, and tag 763 is
always `UVM-0763`. For an untagged one there is nothing — about a third of
UVM's ArcGIS layer reads `Young` or is blank, and a second import would issue
fresh accession numbers and add every one of those trees again. So the row
keeps the id it had in the source system, and the importer matches on it
before anything else.

Two consequences worth stating:

- **A record with no tag and no source id is refused**, rather than imported.
  It would be a row nobody could ever match again.
- **The accession, once issued, is the tree's.** If somebody tags a young tree
  later, the import sees the same `source_id` and leaves the accession alone.
  A number that moved would break a QR label already in the ground.

### The accession and the tag are different things

`plants.csv` carries a **`tag`** column: the number on the metal, as the metal
reads it — `763`, not `0763` — and blank for the 708 trees that wear none.

The first 1,349 accessions were minted from tags, so `UVM-0763` still reads
like "tag 763", and new tagged trees are numbered the same way (below). But an
accession is permanent and is what a label and a link encode; a tag corrodes,
falls off, and gets replaced with a different number. `UVM-0105` wears tag
3497 today, so the two can disagree.

Which means a tag is **looked up, never computed**. Everything that turns a
number read off a trunk into a record goes through the `tag` column — the map's
search, the field app's lookup, the survey importer. The build refuses two
trees claiming one tag, which was impossible before only because the tag *was*
the identifier.

**A new tree's accession is its tag, unless that accession is taken.** Since
20 November 2026, a new tree wearing tag 2715 is issued `UVM-2715`, because
that is how UVM's grounds crew numbers trees, and one number for both makes
working with them simpler. If another tree already holds that accession (as
`UVM-0105` holds 105, though it now wears 3497), the new tree is issued the
next number from the untagged block instead, and the importer warns. A tree
with no tag is issued a number from the untagged block (`UVM-4001` and up).
Either way, the tag also goes in the `tag` column. A replaced tag changes the
`tag` column only.

**An older tree from the untagged block takes its tag when one is read.** Many
trees mapped in 2023–24 were issued numbers from the untagged block and have
since been tagged by the grounds crew (the zelkova `UVM-4521` wears 2805). When
a surveyor picks such a tree in the field app and types the number on its
trunk, the survey importer renumbers it to that tag (`UVM-2805`), if three
things hold: its number is from the untagged block, it has no tag on file, and
the tag's number is free and on no other tree. Its earlier visits move with it,
and the change is recorded in `renumbered.csv` (below). Anything less clear
stays a note for review. Accessions below 4001 are never renumbered this way:
those were minted from tags and tie trees to the 2014 inventory.

A tag of 4001 or higher would land inside the untagged block. The importer
still never issues one number twice, but such a tree would read like an
untagged one. No tag on file is that high yet (the highest is 3849).

Before this rule, new tagged trees were issued numbers from the untagged
block, and three were renumbered by hand to match their tags: the dawn redwood
wearing tag 676, issued `UVM-4729` on 4 November 2026, became `UVM-0676` on
6 November, before any label or link depended on the old number. When the
rule changed, the two trees whose tags then disagreed with recent accessions
were renumbered the same way, on 20 November 2026: the Japanese zelkova
wearing tag 2805, `UVM-4521` → `UVM-2805`, and the northern white cedar
wearing tag 600, `UVM-4749` → `UVM-0600`. `UVM-0105`, which has worn tag 3497
since at least September 2026, keeps its number, which ties it to its 2014
record as tag 105.

**Tag history is deliberately not kept.** A re-tagging overwrites the column.
Finding out that a tree was renumbered takes somebody noticing in the field,
and that is not something this project systematically does — so the schema
records what is on the trunk now and does not pretend to a history it cannot
collect.

It is provenance, not identity: nothing in the site reads it, and it is not
sent to the browser, for the same reason `geolocation_notes` never was.

### renumbered.csv

Every accession changed after issue, one row each:

| Column | Meaning |
|---|---|
| `old_id` | The number the tree had |
| `new_id` | The number it has now |
| `renumbered_on` | When |
| `reason` | Why, in a few words |

The survey importer appends to it when it renumbers a tree; the three earlier
renumberings by hand are in it too. It does three jobs:

- **Old links and labels still work.** The build publishes it, and the map and
  the field guide open the tree when a link carries its old number
  (`?plant=UVM-4521` opens `UVM-2805`).
- **A re-export still imports.** The field app exports every visit it has
  saved, so a visit recorded under the old number comes back. The survey and
  positions importers read it under the new number.
- **A retired number is never issued again**, to any tree.

The build refuses an `old_id` still in `plants.csv`, or a `new_id` (followed
through any chain) that is not.

### The description and the fun fact must not say the same thing

Every taxon carries two pieces of prose. The **description** is what the tree
is; the **fun fact**, behind a fold, is the thing worth knowing that the
description had no room for. When the second restates the first, opening the
fold gives a reader nothing.

`npm run check:prose` reports any entry where it does, and exits non-zero so it
can be wired into CI. It changes nothing — the fix is a person rewriting a
sentence.

**It takes three measures, because one was not enough.** A first pass compared
whole texts and cleared the pin oak at 30%, since its two texts diverge after a
few words. But both *opened* with "lower branches sweep down", which is the
part a reader meets first — and a reader noticed before the script did. So:

- two openings **beginning with the same words**, three or more of them
- a run of **five or more words** shared anywhere in the two openings
- a whole text sharing **60%** of its vocabulary

**Shared subject matter is deliberately not flagged.** A green ash naming the
emerald ash borer in both fields is staying on topic, not repeating itself. The
giveaway is position: an echo opens both sentences, while a subject moves about
— it ends one and opens the other. An earlier rule that only counted words
called that four words long and flagged it, because the article padded a
three-word name.

#### What it cannot do, so nobody tries to tune it into doing it

All three measures count shared vocabulary, and three entries walked past
them — the Sunburst honeylocust and both zelkovas, each caught by a person
reading the page rather than by the script. Measured across the file on
25 September 2026:

| entry | shared vocabulary | should be |
| --- | ---: | --- |
| Green ash | 43% | **not** flagged |
| Japanese zelkova | 38% | flagged |
| Columnar Japanese zelkova | 18% | flagged |

**The entry that has to pass scores higher than the two that have to fail**,
so no threshold separates them, and lowering one only flags entries that share
a subject. The columnar zelkova shares almost nothing: *"strictly columnar,
far too wide"* against *"narrow upright, a few feet of width"* is one claim in
two vocabularies. There is nothing there to count.

A second measure was tried — scoring the fun fact's *opening clause* against
the whole description, which is closer to the real fault. It ranked ten
legitimate entries above the worst offender: *"Emerald ash borer"*, *"Dutch
elm disease"* and *"Its roots release juglone"* all score 100%, because they
open by naming a subject rather than by repeating a claim. Subject against
predicate is grammar, not vocabulary. The columnar zelkova came 107th of 257.

So this check finds **literal echo, not paraphrase**, and that is a property
of the method rather than of its numbers. Paraphrase is found by reading the
pages, which is how all three of those were found.

**When one does fire, the fix is usually not a new fact.** Most entries already
carry one behind the restatement and only need to lead with it. Where a genuinely
new angle is needed, check it against the parent species and the rest of the
file first: silkworms already belong to the white mulberry, marcescence to the
European beech, and inedible conkers to the common horsechestnut.

### Describe the plant, not the record

The description and fun fact are about the species as a reader would meet it —
what it looks like, how to tell it apart, what it is known for. They say
nothing about **how it got into the data**: not which survey recorded it, not
that it was entered without a species or cultivar, not that it is mapped for
removal or worth identifying. That is inventory bookkeeping, it means nothing
to a visitor, and it goes stale the next time somebody walks the campus.

The same goes for claims about **what is on campus** — "nearly all campus
specimens are named cultivars", "grown here as the contorted form". A taxon
row is shown for every tree of that species, and for the city's trees too; a
statement about the collection belongs in the data, where it can be counted,
not in prose, where it cannot.

A genus-level row (`Acer sp.`, `Malus sp.`) is the case this is easiest to get
wrong, because the only thing distinctive about the record *is* the missing
species. Describe the genus instead: what every maple, or every crabapple, has
in common. Removed on 25 September 2026 from 25 entries that had drifted.

### Dedications

One column, not two. A tree is a gift, memorial or dedicated one **exactly
when somebody has written down what its plaque says** — there is no separate
flag. A boolean derivable from a text column is a second place for the same
fact to live, and two columns that must agree are where a hand-edited CSV
drifts.

The state a flag would have carried on its own — "there is a plaque, nobody has
transcribed it" — is better said in the label itself: *"Gift of the class of
19??, rest illegible"* records what was actually seen, and why. That is the
same answer this project already gives for a planting year nobody knows, which
goes into prose rather than earning a column.

The one thing that gets easier to do wrong: a source with a yes/no `memorial`
column, mapped onto this one, would put the word "Yes" on a public record as
though it were plaque wording. A `dedication_label` that is *only* a boolean
word — `yes`, `Y`, `TRUE`, `1`, `no`, `false`, `0` — is refused by both the
build and the importer. Wording that merely begins with one, like *"Yes, in
memory of a friend"*, is fine.

### fun_fact and story: the source rule

Two columns, because they are two different things. `fun_fact` is about the
**species** and is written once in `taxa.csv`, then shown on every one of that
species on campus. `story` is about **one tree** — where it came from, what
happened to it — and lives in `plants.csv`, where it will be blank for almost
every row.

Neither is a second description, and nothing can validate that either is *true*.
So the rule is editorial, and it matters more than any check:

- **A `fun_fact` is horticultural or historical, and checkable.** Etymology, a
  documented use, a piece of biology, a named date. Not "some say", not a
  superlative you cannot source, not a number you half-remember.
- **A `story` needs someone who can vouch for it.** Anything asserted about a
  specific UVM tree — who planted it, what it survived, how old it is — needs a
  person or a record behind it. A campus map is exactly the kind of place where
  a pleasant guess becomes folklore that outlives everyone who could correct it.
- **Blank is a perfectly good answer.** An empty `story` costs nothing; a wrong
  one is on a university website under UVM's name.

`npm run data` warns if either runs past 240 characters, which is the only part
a machine can usefully police — it keeps the column from quietly becoming a
second description nobody will read on a phone.

Every `fun_fact` in the file today was authored here, not transcribed. Seven
were spot-checked against published sources and two needed correcting: the
surviving Hiroshima ginkgos are a kilometre or two from the blast rather than
within a mile, and the Tidal Basin story had been attached to Japanese
flowering cherry when it belongs to the Yoshino. That is a higher error rate
than the horticultural columns measured, and it is what you should expect —
facts with dates and numbers in them are easier to get slightly wrong than a
bloom window is. **Treat the column as a good draft to check, not a reference.**

### Crown forms, habitats and facts: three more files

`data/crown-forms.csv`, `data/habitat.csv` and `data/facts.csv` add to a
species page what `taxa.csv` does not carry: the drawing's shape, where the
species grows wild, and facts beyond the fun fact. They are separate files
rather than columns because most taxa will have none for a long while, and a
habitat or a fact needs its source beside it. The same rule as the fun fact
applies, with the source written down. See SPECIES-PAGES.md.

### Notes are internal

An observation's `notes` is what the surveyor saw that day, and it stays
between `observations.csv` and whoever reads it. **It is not sent to the
browser at all** — not filtered on the way out, not hidden in the panel:
absent from `plants.json`, so there is nothing to leak. Same as
`geolocation_notes`, which has never been sent.

That covers the ordinary remarks ("leaning badly over the path") and the ones
the survey app addresses to the desk with a shouted prefix — `SPECIES CHANGED:`
when a recorded species disagrees with the 2014 inventory, `SPECIES NOT ON
LIST:` when a name was typed that `taxa.csv` does not know. `npm run import`
lists those in its report, using `QA_NOTE` in `scripts/lib/vocab.mjs`, so a
correction is not buried in a cell.

Nor is `notes` a column in the map's **Export CSV**. A downloaded file travels
further than a panel row does, and "internal" has to mean both.

### geolocation_notes, and the other notes

`geolocation_notes` sits next to the coordinates because that is what it
qualifies: how this position was arrived at, not what the surveyor thought of
the tree. That second kind goes in the observation's `notes`, next to the visit
it came from.

The field app writes both, from one form: the GPS accuracy and whether the pin
was moved become `geolocation_notes`, and everything the surveyor typed or
flagged becomes `notes`.

`geolocation_notes` is deliberately **not** shipped to the browser. "Position
set by pin on imagery" answers a question no visitor is asking, and the cheapest
way to keep it off the public record is not to send it.

A measurement column left on one of these rows fails the build rather than
being ignored, and the error names the column — otherwise the number would sit
in the file looking like data while nothing on the map ever read it.

A plant with **no observations at all** is fine, and stays on the map: it is a
tree somebody has plotted but not yet surveyed, which is most of what a
municipal inventory hands you. Its record simply says "Not yet surveyed".

## observations.csv

One row per plant per **visit**. Append-only: nothing in this file is ever
edited or reordered by the tooling, which is what keeps a past survey a past
survey.

| Column | Required | Notes |
|---|---|---|
| `plant_id` | ✅ | Must exist in `plants.csv` |
| `surveyed_on` | ✅ | `YYYY-MM-DD`, zero-padded. Ordering the history depends on it, so `2026-9-1` is rejected rather than sorted after `2026-10-14`. |
| `surveyor` | | initials or name |
| `dbh_in` | | Diameter at breast height, inches. Leave blank for shrubs. |
| `height_ft`, `spread_ft` | | numbers |
| `condition` | | `excellent`, `good`, `fair`, `poor`, `dead` |
| `status` | | `active` (default) or `removed` |
| `photo` | | filename in `public/photos/` |
| `notes` | | free text — what the surveyor saw that day, not how the position was fixed. Internal: never sent to the browser (see below) |

The file is **ragged, not a grid**. It is not every tree once a year: if the
2028 crew only walks Central Campus, only Central trees get 2028 rows. A tree
with a single 2026 row means nobody has looked at it since, which is itself
worth being able to read.

`(plant_id, surveyed_on)` must be unique. Two readings of one trunk on one day
are a file imported twice far more often than they are two crews at work, and
only one of them can be the latest — so which one the map showed would come
down to row order.

### What the map shows

The **most recent** observation for each plant, flattened onto its row at build
time. So the map, the filters, the clustering and the colour-by modes see
exactly one row per plant and know nothing about the history; only the detail
panel reads the series, and only when there is more than one visit to show.

Status comes from the latest observation. So does condition, with one
exception: a visit that leaves condition blank (a photo-only visit, say) does
not erase it. A standing tree keeps the last condition anyone recorded, and its
row carries `condition_on`, the date of that visit, which the panel shows as
"Good (Dec 2023)" and the CSV export as `condition_recorded_on`. A tree whose
latest visit found it removed or not found carries nothing forward. Nothing
caches either on `plants.csv`, so they cannot drift out of step with the
surveys that established them.

Every photo is kept with the visit that took it. The panel shows the newest;
once a tree has two or more, a strip of thumbnails under it, newest first,
shows any of them with its date (`photoSeries` in `src/photos.ts`). It
scrolls sideways when it outgrows the panel.

The trunk diameter works the same way. Most visits do not measure it, so a
standing tree whose latest visit left `dbh_in` blank shows the last diameter
anyone recorded, with `dbh_on`: "40 in (2014)" in the panel, `dbh_measured_on`
in the CSV export.

### The 2014 inventory's rows

934 rows, all dated `2014-12-31` with `surveyor` **`UVM 2014 inventory`**, are
the 2014 UVM campus tree inventory's measurements of trees still on the map:
its diameter, its condition, and (in `notes`) its tree number and age class.
896 were added on 6 November 2026, matched by tag, and only where the 2014
species and the map's agree at least on genus. 38 more were added on
20 November 2026, for trees first recorded that day whose tags and species
match 2014's, most of them in the run of tags 1944–2001 at Redstone that had
never been mapped. The 54 that disagree are held back until
someone checks which tree the tag is on now.

The inventory was collected over the whole of 2014 with no date per tree, so
`2014-12-31` stands for "sometime in 2014": the last day of the year, so that
any real 2014 visit sorts before it. The build shows these rows as plain
**2014**, never as "Dec 2014" (`YEAR_ONLY_SURVEYORS` in
`scripts/lib/vocab.mjs`).

They are twelve-year-old readings, and the map always shows them dated. Nothing
should treat a 2014 diameter as a tree's current size (see to-do #7).

### The 2022 dendrology class's rows

120 rows dated `2022-12-31` with `surveyor` **`FOR 1210 Dendrology, 2022`**
carry trunk diameters that students in RSENR's dendrology course recorded in
OpenStreetMap in 2022, matched to mapped trees by position and genus. Only
`dbh_in` is filled; `notes` gives the OSM node and the diameter as recorded.
Seven are the average of two or three OSM entries that matched one tree.
Shown as **2022**, like the 2014 rows; where a tree has both, its survey
history lists them one above the other. See [SOURCES.md](../data/SOURCES.md) for what was
held back and why.

### Multi-stemmed trees

Record the largest stem in `dbh_in` and note the others in the observation's
`notes` (`"3 stems: 12.1, 9.4, 7.8 in"`). A single map point per plant keeps the
accession-to-label relationship one-to-one.

### Removed plants

Add a final observation with `status` set to `removed` rather than deleting
anything. The tree's whole life stays readable, the record stays reachable from
its old QR code or a link to it, and the
campus's landscape history is preserved instead of edited away.

`npm run labels` reads status the same way, so a tree that came down in 2029
stops printing labels because of its last survey — not because of a column
somebody remembered to update.

## city-trees.csv

Burlington's street trees inside the campus boundary. **Not part of the UVM
collection**, and kept in their own file so that nothing which belongs to the
collection — `npm run import`, `npm run labels`, the accession sequence — can
reach them.

`city_id`, `taxon_id`, `lat`, `lng`, `collection_id`, `dbh_in`, `height_ft`,
`spread_ft`, `condition`, `planted_year`, `address`, `recorded_on`, `source_id`.

Generated by `npm run import:city` from the city's open data and rewritten
whole on each refresh, so nothing in it is hand-edited. Validated like every
other file: an unknown `taxon_id`, a bad coordinate, a condition outside the
vocabulary or a `collection_id` with no matching row all fail the build.

It reaches the browser as `dataset.cityTrees`, its own array — never folded
into `plants`, because every count and facet in the app takes "plants" to mean
the university's collection. Full reasoning in
[CITY-TREES.md](CITY-TREES.md).

## collections.csv

`collection_id`, `name`, `color` (hex, used by the "colour by campus area"
map mode), `description`.

Holds UVM's six campuses: Central, Trinity, Centennial, Redstone, Athletic and
Spear Street. This is what the map's **Campus area** filter and colour-by mode
read; `campus-areas.geojson` draws the matching polygons. They are separate
files because a collection could one day be a bed finer than a whole campus,
but where an id appears in both, `npm run data` warns if the name or colour has
drifted apart — a filter option with no shape, or a shape nothing can filter to,
is almost always a rename that stopped half way.

Plants are filed by coordinate, not by hand: **`npm run areas`** looks up which
campus polygon each plant stands in and fills in its `collection_id`. It is a
dry run by default, keeps existing values unless you pass `--all`, backs up
`plants.csv` before writing, and reports any plant that falls outside every
area. Run it after an import, or after the campus boundaries change.

## species-aliases.csv

`alias`, `taxon_id`, `note`, `assumed`.

Every source of plant records writes species names as prose. UVM's ArcGIS layer
holds "White pine", "Musclewood", "Northern Katalpa" and both "Scots pine" and
"Scot's pine". Burlington's inventory has "Acer platenoides" and
`Tilia americana "Frontyard`. A surveyor with a clipboard will invent a third
spelling of anything. `taxa.csv` holds one canonical name per taxon, so
something has to sit in between.

This file is that something, and it is data rather than code: a new alias is a
line in a CSV, not a deploy, and the reasoning behind each judgement call
survives in its `note`.

**Matching ignores case, spacing, accents, ligatures and apostrophes.** So
`Scots pine`, `Scot's pine` and `Scot’s pine` all land on the same taxon
without three rows, and `Cratægus phænopyrum` matches `Crataegus phaenopyrum`.
Canonical `taxon_id`, `scientific_name` and `common_name` values resolve
automatically — an alias is only needed for a name that is none of those.

**A blank `taxon_id` means "seen this, deliberately cannot resolve it".** UVM's
layer has five trees recorded as `ID Needed`, which is not a species and never
will be. Recording it keeps it out of the pile of names nobody has looked at
yet. The three outcomes are different and an importer treats them differently:

| Outcome | Meaning |
| --- | --- |
| a `taxon_id` | resolved |
| blank `taxon_id` | looked at, unresolvable |
| absent from the file | nobody has looked |

**Canonical names always win.** An alias that contradicts `taxa.csv` is a
mistake in the alias file, and `npm run data` fails on it rather than letting
it quietly override the real name. Two aliases fighting over one name fail too.

### assumed: when the mapping is a judgement call

**`assumed` holds the assumption in words, and is blank when there isn't one.**
Its presence *is* the flag — there is no separate boolean, for the same reason
[dedications](#dedications) have no `is_dedicated` column: two fields that must
agree are where a hand-edited CSV drifts.

Most aliases are a faithful reading of a messy name. A few are not. "Cedar" in
Vermont covers northern white cedar (*Thuja occidentalis*) and eastern redcedar
(*Juniperus virginiana*), which are different genera — mapping it to `thuja-sp`
was somebody's choice, not the source's statement. Five aliases are marked
this way today: `Cedar`, `Cottonwood`, `Hemlock`, `Honey locust` and
`Witch alder`.

This exists because of a specific failure. The bare word "Cedar" resolved
cleanly for 23 trees, so it counted toward a reported **"99.5% of names
resolved"** and appeared on no list of things to check. A guess that resolves
is indistinguishable from a fact in a total. The reports now split it:

```
  resolved              128 names    2051 records  99.5%
    of which exact      113 names    1621 records
    genus only           12 names     398 records
    by assumption         3 names      32 records
```

`resolutionQuality()` decides which, and the three mean different things:

| Kind | Meaning |
| --- | --- |
| `exact` | the source named this taxon; nothing was decided here |
| `genus` | the source went no deeper than the genus, and neither did we — vague, but faithful |
| `assumed` | somebody chose between readings the source left open, and `assumed` says what they chose |

A **named cultivar is `exact`**, even with no species epithet: *Thuja*
'Green Giant' is a hybrid, and naming it is as specific as naming a species.
Only nothing-below-the-genus counts as vague.

Both `npm run check:species` and `npm run import:arcgis` print the assumptions
before anything that looks like good news. A species name is the one field on
a public record that a visitor cannot check by eye.

### Aliases feed the search box

A visitor searches for the name they know, which is often not the name on
display: this tree is "northern white cedar" on the map and "arborvitae" at
every nursery in the state. So `npm run data` copies each taxon's aliases onto
it as `alt`, and the map's search haystack includes them.

Two things it deliberately is not:

- **Not rendered.** Nothing displays `alt`. A folded cultivar name must never
  appear as though it were the species.
- **Not padding.** An alias the common or scientific name already contains is
  skipped, so the payload only carries names that add a way to find a plant.

Renaming a `common_name` therefore needs care: it is itself a resolution key.
When *Thuja occidentalis* was renamed from "Eastern arborvitae" to "Northern
white cedar", the old name had to become an alias — nothing else resolved it,
and dropping it would have silently broken every source that used it.

### Checking a source before importing it

```
npm run check:species -- <file.csv|file.geojson> [column]
```

Reports how many of a file's names resolve, which are known-unresolvable, and
which are new — and prints paste-ready alias lines for the new ones. It picks
the species column by trying each candidate and keeping whichever resolves
best, which matters: Burlington's inventory has a `species` column holding
"ash,gr patmore" and a `botanic` column holding
`Fraxinus pennsylvanica 'Patmore'`, and guessing the first would have reported
2.7% coverage on a file that actually reaches 59%.

Current coverage:

| Source | Names resolved | Records |
| --- | --- | --- |
| UVM ArcGIS tree layer | 128 of 129 | 2,051 of 2,061 (99.5%) |
| Burlington street inventory | 267 of 268 | 13,627 of 14,429 (94.4%) |

The one holdout in each is honest: UVM has five trees recorded as `ID Needed`,
Burlington has 265 as `Unknown`. Neither is a species.

### How finely cultivars are recorded

**Fold by default; keep the ones you can see from across a lawn.**

A street tree chosen for uniformity and disease resistance folds to its species:
`Fraxinus pennsylvanica 'Patmore'` and `'Summit'` are both green ash, and a
visitor does not care which. A cultivar with a visible character of its own gets
a taxon row: weeping, columnar or fastigiate, purple or golden or variegated
foliage, cutleaf. Twenty were kept on that test, including `Acer platanoides
'Columnare'`, `Prunus x subhirtella 'Pendula'`, `Fagus sylvatica 'Riversii'` and
`Salix alba 'Tristis'`.

Folding is mechanical — strip the quoted cultivar, strip `var.`/`f.`/`ssp.`,
fall back to `Genus sp.` — so a new source needs judgement only on what is left
over. Two errors that survived the mechanics and were caught by checking each
kept cultivar was still reachable:

- `Salix alba'Tristis'` has no space before the apostrophe, so it missed the
  canonical name and folded to the plain species.
- `Acer rubrum 'Autumn Blaze'` is filed under the wrong species in the source.
  'Autumn Blaze' is a Freeman maple, *Acer x freemanii*, and the alias corrects
  it rather than preserving the mistake.

Genus-level names — `Malus spp`, `Ulmus 'Morton Glossy'`, `Prunus spp` — resolve
to genus taxa (`malus-sp`, `ulmus-sp`) rather than being guessed at. Burlington
has 1,031 trees recorded as `Malus spp`, and deciding which crabapple each one
is would be inventing data.

## campus-areas.geojson

The campus outline and its five named campuses — Central, Trinity, Centennial,
Redstone, Athletic — drawn as an optional map overlay, mirroring the layer on
UVM's own map at <https://www.uvm.edu/map/>.

All of it is traced and real as of 9 September 2026: a 692-acre boundary in two
parts — the main campus, and the detached Spear Street parcel 1.2 km south — with
six campuses tiling it exactly. Nothing is flagged provisional. Any area added
later that *is* an estimate should carry `"provisional": true`, UVM does not
publish them as a file and this repository's build machine cannot reach
`uvm.edu`, so they were georeferenced by hand from a screenshot. They carry
`"provisional": true`, which makes the map draw them dashed and label the layer
"(approximate)". Carve them out of the boundary in split mode at `/tracer/`.
Full format, workflow and validation rules:
[docs/CAMPUS-AREAS.md](CAMPUS-AREAS.md).

Note that this file is *not* connected to `collections.csv` — the overlay is
drawn, but nothing is computed from it.

## tours.csv and tour-stops.csv

Walking tours. `tours.csv` has one row per tour: `tour_id`, `name` and a
`description` of a sentence or two. `tour-stops.csv` has one row per stop:
`tour_id`, `stop` (1, 2, 3… in walking order), `plant_id`, and a one-line
`note` on why the tree is on the tour, shown at the top of its record during
the tour.

No path is drawn: the map joins the stops in order with a dotted line, so a
tour is written in a spreadsheet, not in mapping software. Its length is the
straight-line distance from stop to stop, which the map gives as "from stop to
stop" because the walk itself is longer.

The build refuses a stop on an unknown tree, a stop number used twice and a
tour_id not in `tours.csv`. It warns about a stop on a tree no longer standing,
and leaves a tour with fewer than two stops off the map. Notes should say only
what the data backs, with the year of any measurement, since sizes go stale.

The first tour, *Giants of the Green*, was drafted from the inventory: the ten
largest trunks measured on and around the University Green, in nearest-next
walking order, each note giving the tree's measured size, its year and its
rank among the trunks measured on campus. A rank goes stale as trunks are
added (on 20 November 2026 the count went from 940 to 978, and every stop but
the first dropped two places), so the build warns when a note's "No. 7 of the
940 trunks measured on campus" no longer matches the data.

In November 2026 the last stop, a Norway spruce off the Green (UVM-0308), was
swapped for a smaller one on it (UVM-0144), to keep the walk on the Green.

`data/trails.geojson`, hand-drawn trail lines, came before tours. It never
held a trail and was removed in November 2026.

### Filling in a new taxon

All 257 taxa now carry a description and, where the question is meaningful, the
full horticultural set. Three kinds of row are filled differently:

**Species** get everything, written from general horticultural knowledge and
spot-checked against Morton Arboretum, Missouri Botanical Garden, Chicago
Botanic Garden and NC State Extension.

**Cultivars inherit from their species** and override only what the cultivar
actually changes — usually spread for a columnar form, foliage colour for a
purple one. Written out in full instead, a cultivar row would drift from its
species the first time the species was corrected.

**Genus-level rows** — `Acer sp.`, `Malus sp.` — get a description, a hardiness
range spanning the genus, and nothing else. Asserting one flower colour for
"any maple" would be inventing a fact about trees nobody has identified. The
blanks are deliberate and should stay blank.

Four taxa have a blank `fruit_months` for the same kind of reason: boxwood's
fruit is insignificant, and the two ginkgo cultivars and Lombardy poplar are
male clones, which is exactly why they get planted.

### On the horticultural columns generally

`flower_color`, `flower_months`, `fruit_color`, `fruit_months`, `fall_color`,
`hardiness_zones`, `mature_height_ft`, `mature_spread_ft`, `bark_profile`,
`pest_resistance` and `soil_preference` are complete for every taxon, and all of
it is authored rather than transcribed from a reference.

A sample was checked against the Morton Arboretum, Missouri Botanical Garden,
Chicago Botanic Garden and NC State Extension. Of thirty values checked across
five taxa, one was wrong (Amur maackia has no autumn colour; it had been given
yellow, which belongs to one cultivar), three bloom windows were a month too
narrow, and the rest — including every hardiness range — matched. Those five
were corrected. Read that as roughly one value in six needing a nudge, mostly in
the month windows, which shift with the season anyway.

Months are the usual window for this climate, which runs a week or two later
than the same species further south. Anyone reviewing this file should start
with `flower_months` and `fruit_months`.

### Measured accuracy

The horticultural columns are authored, not sourced — see the note above. Both
large fills were spot-checked the same way, and both came out at roughly the
same rate:

| Fill | Taxa checked | Values | Corrections |
| --- | --- | --- | --- |
| 693 cells across the original 169 | 5 | 30 | 5 |
| 1,144 cells across 88 new taxa | 5 | ~25 | 4 |

About one value in six needed a nudge. The second round's corrections were
Heptacodium blooming from July rather than August and being narrower than
recorded, Amur corktree being wider than tall, and white fringetree fruiting
from late August. None changed what a visitor would conclude; all four were
wrong.

That rate is the honest state of this data. It is a good working draft to
survey against, not a publication-grade reference, and a botanist reading
through will find more.

### On `pest_resistance`

The column records what a species is known to suffer from, not a rating. A
score invites "resistant, so plant it", which is a claim that ages badly:
emerald ash borer and beech leaf disease both arrived in Vermont after the 2014
inventory was taken, and either would have made an earlier rating wrong.

These values are authored, not taken from a source. Check them against UMass
Extension or UVM Extension guidance before using them to inform planting.

## Where photos live

`data/config.json`'s **`photoBaseUrl`** decides where the map fetches photos
from. Blank — the default — means the site's own `photos/` folder, which is
where they are today. Set it to a full address and they come from there
instead:

```json
"photoBaseUrl": "https://uvm.edu/trees/photos"
```

Nothing else changes. A photo whose filename is already a full `https://`
address is used as it stands, so one collection can mix sources.

### Why this exists

Photos are the one part of this project with no ceiling: every tree wants at
least one, many want several, and re-photographing is something you do forever.
A repository is the wrong container for that, for a reason that is easy to miss
— **it keeps every version of every file permanently.** Delete a photo and the
repository does not shrink; replace a blurry one and it holds both, for good.
It grows by the size of every photo there has *ever* been, and the only way to
undo that breaks every existing clone. A published GitHub Pages site also stops
at 1 GB, which at current sizes is reached before every tree has been
photographed once.

With an address configured, the repository holds only **filenames** — about
thirty characters each. Ten thousand photos is 300 kB of text, less than one
photo today, and it stops growing however many photos exist.

The setting does not create storage; it points at storage. Choosing the host
(UVM web space, object storage) is a separate decision, and moving between them
later is this one line rather than a migration.

A value without a scheme — `uvm.edu/photos` — reads as a *relative path* in a
browser and 404s every photo at once while looking like a setting that ought to
work. `npm run data` refuses it.

### Size

Captured at **1200 px on the long edge, quality 0.72**, which measured 228 kB
on a real survey photo against 540 kB at the previous 1600 px / 0.82. Across
2,500 trees that is 0.5 GB rather than 1.3 GB for one photo each. The record
panel displays them a few hundred pixels wide, so there are still pixels to
spare on a high-density screen. See `src/field/photo.ts`.

## Controlled vocabularies

Defined in `scripts/lib/vocab.mjs`. Extend the lists there rather than inventing
values in a CSV — the filter panel and the legend are generated from them.

| Column | Values |
| --- | --- |
| `plant_type` | `deciduous-tree`, `evergreen-tree`, `shrub`, `perennial`, `annual`, `vine`, `grass` |
| `origin` | `vermont-native`, `vermont-invasive`, `introduced` |
| `condition` | `excellent`, `good`, `fair`, `poor`, `dead` |
| `status` | `active`, `removed` |

Blank is allowed in both taxon columns and means nobody has assessed it, which
is not the same as any of the listed values. The map shows nothing for a blank.

### plant_type

Shown on the map as *Deciduous tree*, *Evergreen tree*, *Shrub/bush*,
*Perennial*, *Annual*, *Vine/climber*, *Grass* — singular, because each label
describes one plant rather than a collection.

This replaced a pair of columns, `habit` and `foliage`. `habit` listed
`conifer` alongside `tree`, which was wrong twice over: a conifer *is* a tree,
and the label implied evergreen while a larch, a bald cypress and a dawn
redwood all drop their needles — the file held 30 conifers against 26
evergreens, and those four were exactly the problem. Merging the two columns
puts the deciduous/evergreen distinction where it is actually useful, on trees,
and leaves one value for a surveyor to pick instead of two that have to agree.

One thing went with it: an evergreen shrub — yew, box, rhododendron — is now
just `shrub`. With five shrubs in the file that costs nothing. If the shrub
list grows into the hundreds, foliage may be worth reviving for them alone.

### The `unknown` taxon

One row in `taxa.csv` is a placeholder, not a species: `unknown`, *Unknown
(TBD)*, with family `Unknown`, no genus, and plant type `unknown`, which no
other row uses. It is what the survey app's **Don't know yet** saves, so a tree
can be mapped the day it is planted and named on a later visit, when the
update's species is imported as a correction. The build lets it go without a
genus; it gets no species page and is left out of the species index and
search; the map shows it as "Species not identified yet", in gray.

### origin

- **`vermont-native`** — occurs naturally in Vermont, generally meaning present
  before European settlement.
- **`vermont-invasive`** — spreads aggressively here and displaces other
  plants. Eighteen taxa currently carry it, including Norway maple, common
  buckthorn and Russian olive.
- **`introduced`** — brought here and not known to be a problem.

One value, not several flags. An earlier draft split this into an origin plus
independent `vt_prohibited` and `northeast_invasive` flags, on the grounds that
a native can be invasive and a sale ban is a legal fact independent of both.
That is true, and it was dropped anyway: tracking Vermont's Noxious Weed
Quarantine Rule means making a regulatory claim on a public website against a
list that changes, and this map does not need to make it. If a Vermont native
ever does need flagging as invasive here, that is the case this column cannot
express, and the flags would have to come back.

## Scientific names in prose

Latin names are italic everywhere on the site. The prose columns (Know it by,
Ecosystem connections, facts, habitat, photo captions, sources, and the
descriptive columns of `taxa.csv`) are plain text, so a name is marked between
asterisks: `the wild banana *Musa itinerans*`, `mining bees (*Andrena*)`. Mark
only the Latin, so a hybrid sign, a rank and a cultivar stay upright:
`*Quercus* × *schuettei*`, `*Syringa reticulata* subsp. *pekinensis*`. The
pages render the markup as italics, and alt text and meta descriptions drop it
(`scripts/lib/sci-names.mjs`).

The test suite fails on any known name left unmarked (`tests/sci-names.test.ts`).
`npm run check:names` lists them and `npm run check:names -- --write` marks them.
Names come from `taxa.csv` and `data/sci-names.csv`. That file holds every
other organism the prose names (kind `species` or `genus`), plus the phrases
where a genus word belongs to a common or proper name and stays upright (kind
`common`: "Magnolia scale", "Sequoia National Park"). When new text names a
species the site doesn't know yet, add it there, or the check can't see it.

## Validation

`npm run data` checks every row and refuses to write output if anything is
wrong:

**Errors** (build fails) — missing required field, duplicate `plant_id` or
`taxon_id`, `taxon_id`/`collection_id` with no matching row, non-numeric
coordinates or measurements, and a value outside a controlled vocabulary.

**Warnings** (build continues) — coordinates outside the campus bounds in
`config.json`, a plant with no `collection_id`, a tour stop on a tree no longer
standing, a count of campus areas whose geometry is still provisional, and a count
of taxa no active plant references. That last one is
summarised in a single line rather than one per taxon, because the species list
legitimately runs ahead of the survey: `taxa.csv` holds every species known to
be on campus, while `plants.csv` holds only what has actually been mapped.

CI runs the same check on every push, so bad data cannot reach the live site.
