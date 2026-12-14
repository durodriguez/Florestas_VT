# UVM Arboretum Explorer

An interactive map of the University of Vermont's campus plant collection,
modelled on the [Purdue Arboretum Explorer](https://www.arboretum.purdue.edu/explorer/interactive-map/).

Search and filter every mapped tree, shrub and vine on campus; tap a plant for
its full record; scan a QR code on a physical label to land straight on that
plant's page.

> **2,146 plants are on the map**, almost all of them from UVM's ArcGIS tree
> layer, surveyed by Erin Camire in 2023–24 and used with her permission — see
> [docs/ARCGIS-IMPORT.md](docs/ARCGIS-IMPORT.md). What most do not have is
> measurements: the layer records a position, a species and a health rating,
> and nothing about trunk diameter or height. Those arrive one tree at a time,
> from the field app and older inventories (996 trees have a trunk size so
> far), and a re-survey adds to a tree's record rather than replacing it.
> `data/taxa.csv` carries 421 species, hybrids, cultivars and genera, each with
> its own page, so the species list runs well ahead of what has been mapped.
> Nine more records are kept but hidden by default (removed, or not found by a
> survey), for 2,155 in all.
>
> **New to the project, or picking it up in a new session?** Start with
> [docs/HANDOFF.md](docs/HANDOFF.md) for the working rules, and
> [docs/TODO.md](docs/TODO.md), the one list of open work.

## Quick start

```bash
npm install
npm run dev          # http://localhost:5173
```

## What it does

**Addresses** — on GitHub Pages the site lives at
`https://durodriguez.github.io/Florestas_VT/uvmtrees/`: a landing page there,
the map at `explorer/`, the field guide at `fieldguide/`, the species pages at
`species/`. Every address below is relative to that. The site lived one
folder up until December 2026; every old address forwards to its new one,
keeping `?plant=` and the rest, so QR labels and shared links keep working
(see [docs/DEPLOY.md](docs/DEPLOY.md)).


**Map** — plant markers over three keyless basemaps (OpenStreetMap,
Esri satellite, Esri topographic) — no API key, no account. Markers scale with trunk diameter, and can be
colored by plant type, origin, condition or campus area, with a matching
legend. A switch under the color menu chooses how they are drawn:
**Clusters**, the default, groups nearby trees into numbered bubbles so the
opening view is not a couple of thousand dots; **Every tree** draws each one,
smaller when zoomed out, so the collection's pattern shows. The choice goes
into the link (`?trees=every`), like the city trees. **Color by season** colors each tree by what it is doing in a month,
from its species' calendar in `taxa.csv`: in flower (in the flower's color),
fall color (in October, since the data gives the color but not the timing),
in fruit, evergreen, in leaf or bare. Arrows step through the months, starting
at the current one, and an *In season* list names the species worth seeing;
tapping one shows just those trees.

**How old each number is** — every trunk size, height and spread on a
record carries its date, and its age once it is two years or more: "49 in
(2014, 12 years ago)". The results list gives the year beside each trunk
size. **Color by when measured** shows which trees were measured within five
years, five to ten, over ten years ago, or not yet: a map of what to
re-measure.

**Notable trees** — a tree's record says, under *This specimen*, when it stands out: the largest
trunk measured on campus and the next nine (ranked); the tallest, the widest
crown or the most champion points measured on campus; the largest, tallest,
widest or highest-scoring of its species ("Largest trunk of the 27 on
campus"); or the only one of its species on campus. A campus-wide claim waits
until at least 30 trees have that measurement, and a species claim until the
species has at least 5 trees on campus, every one measured. **Champion points**, American
Forests' big-tree score (trunk circumference in inches + height in feet + a
quarter of the crown spread), show on any tree measured all three ways.
Burlington's street trees get the same, ranked only among themselves and
worded so ("Most champion points of the city's trees on campus"), never
against UVM's. Worked out from the inventory each time the page loads, so it
changes as trees are measured; "measured", because most trees aren't yet. A
*Notable trees* filter shows them all.

**Search** — free text across common name, scientific name, family, cultivar,
campus area and accession number. Every term must match, so extra words narrow
the result. A word you have finished typing matches whole words only, so "red
maple" finds red maples and not every maple on Redstone Campus; the word still
being typed can match part of one, so results keep up as you type.

**Filters** — faceted and combinable, in this order: campus area, plant type
(seven categories, trees split deciduous/evergreen), family, origin including
Vermont-invasive, condition, minimum trunk diameter, flowering month, and
whether the plant has a dedication plaque. Each option shows a live count,
computed with its own facet relaxed so the alternatives stay clickable.
Removed and missing plants are left off the map; one opens only from its old
QR label or link.
**Show all** on a record narrows the map to exactly that species — the same
number the record gives as mapped on campus — and says so under the search
box, with a × to lift it. Typing a new search lifts it too. Every filter
applies to the Burlington street trees as well, when they are shown.

**Plant records** — accession, species description, DBH, height, spread,
condition, planting year, age, last survey date, coordinates, notes, gift and
memorial dedications, photo, and species-level facts (foliage, flower and fruit color
and season, fall color, mature height, hardiness zones). Plus walking
directions, a "see all N of this species" jump, and a share button beside the
close button: on a phone it opens the phone's own share screen, and on a
desktop a menu to copy the link or share it to WhatsApp, LinkedIn, Facebook or
X. The link opens the map on that tree. The service logos are from Simple Icons
(CC0).

**Steward console** — the inventory for Grounds and planners, at
`/steward/`: how complete it is, a map of where the gaps are, recent survey
days, collection health (the 10-20-30 diversity guideline, pest and disease
exposure, origin, condition, how fresh the measurements are), and worklists of
the trees that still need a trunk size, a photo or a species, with CSV and
GeoJSON exports, a planting plan, and a review inbox for survey files (built,
not yet active). For administrators: no public
page links to it. See
[docs/STEWARD.md](docs/STEWARD.md).

**Field guide** — a second way into the same trees, at `/fieldguide/`, for
someone standing among them: a full-screen map in this month's colors, every
tree drawn, a few trees near you worth the walk and why, the walking tours
stop by stop, and a page for each tree with its year and the others of its
kind. See [docs/FIELDGUIDE.md](docs/FIELDGUIDE.md).

**Species pages** — a page of its own for every species in `taxa.csv`, at
`/species/<taxon-id>/`, with an index at `/species/`. Static HTML generated by
`npm run data`: readable by a search engine without JavaScript, and quick on a
phone outdoors. Each page leads with its name, then a watercolour
illustration with its sizes of the plant, loaded from a Cloudflare R2
bucket rather than kept in the repository; then the description, a box of
facts about the species, the year month by month, a map of
where it grows wild (from Little's *Atlas of United States Trees*, public
domain), how many are mapped and where with a small campus map, and a
characteristics table listing only what is actually recorded. See
[docs/SPECIES-PAGES.md](docs/SPECIES-PAGES.md). A plant record links out to
its species page; the species page links back to the map filtered to that
species. The one script, `species/search.js`, is the species search in the
green bar: a box after "All species" on a wide screen, a magnifier that opens it
on a phone. It suggests species by common name, scientific name or any alias,
ranked as the survey app ranks them, and fetches the species list only once the
search is used.

**Burlington street trees** — 358 of the city's street trees stand inside the
campus boundary, on Main Street, College Street, Colchester Avenue and the rest.
They are on the map behind **Show Burlington street trees**, off by default,
folded under *City trees* in the panel's *Layers*, in Burlington's flag blue and
white against UVM's green and gold. Above it, *Campus boundaries* shows or hides
the whole-campus outline and each campus area one by one, or all together. The
map opens with the outline alone, which carries every campus's name; an area
switched on shows its own name, and never a second copy of it. The map's own
layers control switches only the outline (*Campus outline*). They are kept
structurally separate from the collection — their own file, their own `BTV-` ids,
their own array in the payload — because they are the city's trees, not the
university's. See [docs/CITY-TREES.md](docs/CITY-TREES.md).

**QR labels** — `npm run labels` generates a printable label sheet and
individual QR SVGs. Each code encodes `?plant=<accession>`, so scanning a sign
on a tree opens that record. Removed plants still resolve from their old
labels.

**Campus areas** — UVM's six campuses, as an optional overlay drawing the boundary and its
five named campuses (Central, Trinity, Centennial, Redstone, Athletic), toggled
from the same layers control as the basemaps. The shapes shipped today are
hand-drawn estimates, marked as such on the map; `/tracer/` replaces them with
traced ones. See [docs/CAMPUS-AREAS.md](docs/CAMPUS-AREAS.md).

**Walking tours** — listed at the foot of the side panel, below Filters and Layers, from
`data/tours.csv` and `data/tour-stops.csv`. Choosing one shows only its stops,
numbered and joined in walking order, and opens the first; each stop's record
starts with the tour's name, the stop number, a note on why the tree is on the
tour, and the way to the previous and next stops. The link names the tour
(`?tour=giants-of-the-green`), so a tour can be shared or printed as a QR code.
The first, *Giants of the Green*, visits ten of the largest trunks measured on
campus. See [docs/DATA-MODEL.md](docs/DATA-MODEL.md).

**Near me** — sorts results by distance from the visitor's location, for
"what am I standing under?"

**Export** — the current result set as CSV, for staff working in a spreadsheet.

**Field survey app** — an installable offline web app at `/field/` for
recording trees on a phone. It opens on a map of the mapped trees around you
and one question — update a mapped tree, or add a new one — then asks only
what that kind of visit needs: tag or nearby-tree lookup, GPS with an accuracy
gate, tap-to-place pin on satellite imagery, camera, and CSV export that feeds
the importer. See [docs/FIELD-APP.md](docs/FIELD-APP.md).

**Boundary tracer** — an internal tool at `/tracer/` for drawing the campus
areas over satellite imagery. *Split* carves the sub-campuses out of the traced
boundary with boolean clipping, so rough shapes snap to the real campus edge and
only the lines between campuses are ever drawn by hand; *Edit* moves land
between areas that already have owners, labelling pieces too small to find;
*Trace* clicks out an outline from scratch. It saves nothing; it hands you a GeoJSON file to commit.
See [docs/CAMPUS-AREAS.md](docs/CAMPUS-AREAS.md).

**Position editor** — an internal tool at `/positions/` for correcting where
trees sit, at a desk: every mapped tree on satellite imagery, drag a dot onto its
crown, dozens or hundreds in a session, saved in the browser as you go. Trees
with nothing there can be marked one by one or by dragging a rectangle or
circle; they become `not-found` records, history kept. **Export changes** hands
you a file that `npm run positions` applies. A correction is not a survey visit
and the public map does not show it as one. See
[docs/POSITIONS.md](docs/POSITIONS.md).

**Image calibration** — an internal tool at `/imagery/` for aerial images:
add and align them as in the position editor (the two share the same images
and alignments), then merge overlapping images, clip them to the campus
boundary or a campus area, and compress them, kept in the browser and exported
with a world file for GIS. See [docs/IMAGERY.md](docs/IMAGERY.md).

**Survey intake** — `npm run import` merges a field export into the dataset:
assigns accession numbers, resolves species from common or scientific names,
normalises `EXC`/`Very Good`/`g` onto the condition vocabulary, reads whatever
coordinate format your GPS app emitted, applies re-surveys in place, and
refuses to write anything if a row has a problem. Dry run by default. See
[docs/FIELD-SURVEY.md](docs/FIELD-SURVEY.md).

Mobile-first throughout, since most visitors arrive by scanning a label
outdoors. Keyboard accessible; `/` focuses search, `Escape` closes a record.

**Submitting a search gets out of the way.** `Enter` — the magnifying glass on a phone keyboard — closes the search drawer, lowers the keyboard and moves the map to what was found. **Zoom to results** closes the drawer too, and so does touching the map beside it, which is lightly shaded while the drawer is open: that touch only closes the drawer, so it cannot select a tree by accident. A tree's record on a phone is a sheet over the lower map, and a tap on the map above it puts it away as its × does; a tap on another tree opens that one instead, and dragging the map leaves it be. A bare tag number goes straight to that tree and opens its record: typing `772` lists both UVM-0772 and UVM-2772, but the map flies to the one whose tag actually reads 772 and shows it, because somebody typing a number is usually standing under it. Typing a different tag reloads the record on that tree; searching for anything else closes it, since a record left open from the last search describes none of what is now on screen.

## How it is put together

```
data/*.csv          the source of truth — humans edit these
                    (except city-trees.csv, which is clipped from the city's)
  ↓ npm run data    validates every row, fails loudly on bad data
public/data/*.json  compact generated files the site loads
public/species/     a static page per species, generated at the same time
  ↓ npm run build
dist/               a static site — no server, no database
```

Editing the collection means editing a CSV and opening a pull request. CI
validates the data on every push, so a mistyped coordinate or an unknown
species never reaches the live site.

The docs fall into three groups.

**Open work** — what is left, in one place:

| | |
|---|---|
| **The to-do list** | [docs/TODO.md](docs/TODO.md) |
| **Picking up the project: working rules** | [docs/HANDOFF.md](docs/HANDOFF.md) |
| **Species pages with gaps** (written by the build) | [docs/SPECIES-PROGRESS.md](docs/SPECIES-PROGRESS.md) |
| **Photos still wanted for Know it by** | [docs/PHOTO-GAPS.md](docs/PHOTO-GAPS.md) |
| **Ecosystem photos, in order** | [docs/ECOSYSTEM-PHOTOS-QUEUE.md](docs/ECOSYSTEM-PHOTOS-QUEUE.md) |
| **Species text claims for a botanist to check** | [docs/SPECIES-TEXT-REVIEW.md](docs/SPECIES-TEXT-REVIEW.md) |

**The map and its data** — how things work:

| | |
|---|---|
| **Data model & validation rules** | [docs/DATA-MODEL.md](docs/DATA-MODEL.md) |
| **Data sources, citations and licences** | [data/SOURCES.md](data/SOURCES.md) |
| **The ArcGIS import** | [docs/ARCGIS-IMPORT.md](docs/ARCGIS-IMPORT.md) |
| **Campus boundaries & the tracer** | [docs/CAMPUS-AREAS.md](docs/CAMPUS-AREAS.md) |
| **Burlington's street trees** | [docs/CITY-TREES.md](docs/CITY-TREES.md) |
| **Surveying and mapping trees** | [docs/FIELD-SURVEY.md](docs/FIELD-SURVEY.md) |
| **The field survey app** | [docs/FIELD-APP.md](docs/FIELD-APP.md) |
| **The GNSS receiver** | [docs/GNSS-RECEIVER.md](docs/GNSS-RECEIVER.md) |
| **Correcting positions at a desk** | [docs/POSITIONS.md](docs/POSITIONS.md) |
| **Crown peaks from LiDAR** | [docs/LIDAR.md](docs/LIDAR.md) |
| **Aerial imagery tool** | [docs/IMAGERY.md](docs/IMAGERY.md) |
| **The steward console** | [docs/STEWARD.md](docs/STEWARD.md) |
| **The field guide** | [docs/FIELDGUIDE.md](docs/FIELDGUIDE.md) |
| **Where the two inventories disagree** | [docs/INVENTORY-CROSSCHECK.md](docs/INVENTORY-CROSSCHECK.md) |
| **What became of the 2014 tags** | [docs/TAG-COVERAGE.md](docs/TAG-COVERAGE.md) |
| **Ecosystem services with i-Tree** | [docs/ITREE.md](docs/ITREE.md) |
| **Hosting, domains, scaling** | [docs/DEPLOY.md](docs/DEPLOY.md) |

**Species pages** — how each section is written:

| | |
|---|---|
| **Species pages and their sources** | [docs/SPECIES-PAGES.md](docs/SPECIES-PAGES.md) |
| **Worth knowing facts: how they are checked** | [docs/FACT-CHECK.md](docs/FACT-CHECK.md) |
| **Know it by** | [docs/KNOW-IT-BY.md](docs/KNOW-IT-BY.md) |
| **Ecosystem connections** | [docs/ECOSYSTEM-CONNECTIONS.md](docs/ECOSYSTEM-CONNECTIONS.md) |
| **Light and growth values** | [docs/LIGHT-GROWTH.md](docs/LIGHT-GROWTH.md) |

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Rebuild data, start the dev server |
| `npm run data` | Validate `data/*.csv` and regenerate `public/data/`, `public/field/` and `public/species/` |
| `npm run build` | Validate, typecheck and build to `dist/` |
| `npm run import -- <file.csv>` | Merge a field-survey export into `data/plants.csv` and `data/observations.csv` (dry run by default) |
| `npm run positions -- <positions.csv>` | Apply position corrections exported from `/positions/` to `data/plants.csv`, and trees marked not there to `data/observations.csv` (dry run by default) |
| `npm run import:arcgis -- <layer.geojson>` | Load UVM's ArcGIS tree layer (dry run by default) |
| `npm run import:city -- <file.csv>` | Clip Burlington's street-tree inventory to campus (dry run by default) |
| `npm run areas` | File each plant under the campus area its coordinates fall in (dry run by default) |
| `npm run check:species -- <file>` | Report how a source file's species names resolve against `taxa.csv` |
| `npm run check:inventories` | Compare the 2014 inventory against the map, tree by tree, and list every disagreement |
| `npm run check:coverage` | Account for the 2014 tags that are not on the map, and rank the gaps worth walking |
| `npm run check:prose` | Report any taxon whose fun fact merely restates its description |
| `python3 scripts/lidar/crown_peaks.py` | Find crown peaks in the 2023 LiDAR for `/positions/` (Python; see `docs/LIDAR.md`) |
| `npm run photos` | Check every photo is WebP ≤ 1200 px; `-- --write` converts any that are not |
| `npm run itree:export` | Write the i-Tree Eco inventory file for the city's campus trees (see `docs/ITREE.md`) |
| `npm run labels` | Generate QR label sheet and SVGs into `public/labels/` |
| `npm run check:links` | Check every `wikipedia_url` in `taxa.csv` still resolves |
| `npm test` | Run the test suite |
| `npm run typecheck` | TypeScript, no emit |

`npm run labels` takes optional flags:

```bash
npm run labels -- --collection university-green
npm run labels -- --ids UVM-0763,UVM-4704
npm run labels -- --base https://arboretum.uvm.edu/
```

## Configuration

`data/config.json` holds the site name, tagline, contact address, public URL
(what QR codes encode), and the map's centre, zoom and campus bounds.
Coordinates outside those bounds produce a build warning — a cheap catch for
a transposed sign or a dropped minus.

## Stack

Vite, TypeScript, [Leaflet](https://leafletjs.com/) and
[Leaflet.markercluster](https://github.com/Leaflet/Leaflet.markercluster).
Two runtime dependencies, no API keys, no accounts. Chosen so that a student
worker can pick this up in an afternoon and so it still builds in five years.

## Getting started for real

1. Survey an area with the [field app](docs/FIELD-APP.md) — start with the
   University Green.
2. Add any species not already in `data/taxa.csv`.
3. `npm run import -- your-export.csv` to see what it makes of the
   field data, then again with `--write`.
4. `npm run data` until it is clean, then commit.
5. `npm run labels`, print, and install signs.

Repeat area by area. Each one is a real improvement to a live site.
