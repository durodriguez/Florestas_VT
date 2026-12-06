# Where the data came from, and under what terms

Seven outside datasets feed this project, and one model's output. Each is recorded here with its
source, its licence and what was done to it, because attribution that lives
only in somebody's memory is attribution that gets lost on the next refresh.

## 1. The 2014 UVM campus inventory

**`public/field/reference.csv`** — 2,502 tagged trees, numbered 1–2555.

| | |
| --- | --- |
| Dataset | Burlington, Vermont UVM Campus Tree Inventory Data |
| Published by | Forest Ecosystem Monitoring Cooperative (FEMC), University of Vermont |
| Collected | 1 January – 31 December 2014 |
| Purpose, as stated | *"To estimate the composition and potential risk of damage to property and infrastructure during extreme weather events."* |
| Licence | **CC BY-SA 4.0** |
| Source | https://www.uvm.edu/femc/data/archive/project/burlington_vermont_street_tree_inventory/dataset/burlington-vermont-uvm-campus-tree-inventory |

**Preferred citation**, as the archive gives it:

> The University of Vermont (2019). *Burlington, Vermont UVM Campus Tree
> Inventory Data.* Available online at:
> https://www.uvm.edu/femc/data/archive/project/burlington_vermont_street_tree_inventory/dataset/burlington-vermont-uvm-campus-tree-inventory

**What was changed.** The archive download carries eleven columns:

```
Tree, Common_Name, Genus, Species, Botanical, DBH, Age_Class,
Height, Condition, Tree_Care_Priority, Notes
```

Six are published here — tree number, common and scientific name, DBH, age
class and condition. `Genus` and `Species` are `Botanical` split in two.
`Height` is a class (Small / Medium / Large) rather than a measurement.
`Tree_Care_Priority` and `Notes` were left out because the field app only
needs enough to autofill a form, and an arborist's internal notes do not
belong on a public URL.

**Also in `data/observations.csv`, since 6 November 2026:** for the 896
trees whose tag is on the map and whose 2014 species agrees with the map's at
least on genus, its DBH and condition as a 2014 visit, with the tree number and
age class in the notes. See [DATA-MODEL.md](../docs/DATA-MODEL.md#the-2014-inventorys-rows).
The public map shows these in each tree's history and, where no later visit
measured the trunk, as its diameter, dated 2014.

**The published copy was verified against the source on 22 September 2026**:
all 2,502 rows present, zero cell differences across the six shared columns.
The reduction is faithful.

**There are no coordinates in the source.** The archive page describes the
dataset as 12 fields against the download's 11; either way, nothing in it
locates a tree. This is recorded because it is a reasonable thing to go
looking for twice — the survey's purpose was storm risk to buildings, which
sounds like it would need positions, and it did not record them.

**The dataset's stated purpose is worth remembering when reading it.** It was
built to assess storm risk to buildings, not to name trees precisely. DBH,
condition and age class carry that purpose directly. That does not make its
species wrong — but it does mean species identification was a means rather
than the point, which is context for the 165 places where it disagrees with
the 2023–24 mapping. See [INVENTORY-CROSSCHECK.md](../docs/INVENTORY-CROSSCHECK.md).

## 2. UVM's ArcGIS tree layer, 2023–24

**Imported into `data/plants.csv`.** Not redistributed — the source export is
deliberately not committed, and the `Creator` / `Editor` columns holding a
named individual's email are dropped on import.

Surveyed by Erin Camire as a UVM undergraduate; permission to use the data was
given directly, 21 September 2026. See [ARCGIS-IMPORT.md](../docs/ARCGIS-IMPORT.md).

## 3. The City of Burlington street tree inventory

**`data/city-trees.csv`** — 364 trees, clipped from 14,429 to the campus
boundary. Open data from the City of Burlington. See
[CITY-TREES.md](../docs/CITY-TREES.md).

Note that the FEMC archive also carries Burlington-area inventories under
**CC BY-SA 4.0**, and the city's own portal may carry different terms. The
committed file came from the city's public export; if it is ever re-sourced
from FEMC, the licence line above applies to it too.

## 4. i-Tree Eco results for the city's trees

**`data/itree-city-trees.csv`** — estimates for the 364 trees in
`data/city-trees.csv`, made with **i-Tree Eco v6.0.41** (USDA Forest Service
and partners, <https://www.itreetools.org/>) on 8 October 2026. The run's
settings are in `data/itree-run.json`; the steps are in
[ITREE.md](../docs/ITREE.md).

They are model output from the city's measurements, not measurements. They are
reduced from i-Tree's per-tree report to its value columns, and nothing else
was changed.

**Terms.** i-Tree's end-user license agreement
(<https://api.itreetools.org/eula>) releases the *i-Tree Software Suite* to
the public domain, on condition that credit is given to the **i-Tree
Cooperative**:

- USDA Forest Service
- Davey Tree Expert Co.
- National Arbor Day Foundation
- Society of Municipal Arborists
- International Society of Arboriculture
- Casey Trees

Users may not claim it as their own work. i-Tree's own pages add that i-Tree
is a registered trademark to be credited, and offer "Powered by i-Tree" logos
for the purpose
(<https://www.itreetools.org/support/resources-overview/marketing-i-tree>).

**How it is credited here.** Every city tree's *Ecosystem services* ends
"Powered by i-Tree". That links the site's i-Tree estimates page (`/itree/`),
which names the model and version and links i-Tree's own site.

**What is not confirmed.** The license was read from search excerpts on
9 October 2026: its page was not reachable from where this was written. It may
predate Eco v6, and the Cooperative's membership may have changed. The license
screen in the i-Tree Eco v6 installer is the version that applies; check it
against the above, or ask info@itreetools.org.

## 5. FOR 1210 Dendrology, 2022, via OpenStreetMap

**In `data/observations.csv`, since 6 November 2026:** 120 trunk diameters,
as 2022 visits by surveyor `FOR 1210 Dendrology, 2022`.

Students in RSENR's FOR 1210: Dendrology mapped about 215 campus trees in
OpenStreetMap in 2022, each with its species and trunk diameter. There is no
master list outside OpenStreetMap; permission to include the class's data
here was given to this project directly (November 2026).

**What was taken, and what was not.** Only the diameter, and only where one
OSM tree sits within 6 m of exactly one mapped tree of the same genus (145
such pairs). For 7 of the 8 trees that two or three OSM trees matched (a tree
mapped twice, or a clump of stems), the diameter is the average of their
readings. The eighth, UVM-3822, is left out: one of its two readings was
entered as a circumference, and which it is could not be told. Left out entirely: 7 whose 2022 diameter is
implausible against the 2014 inventory's (most smaller), and 2 recorded
without a unit. Six more, smaller in 2022 than in 2014 by up to 2.6 in, are
held back until they are measured in the field: UVM-0095, 0115, 0116, 0354,
1313 and 1838. Species and positions from OSM are
not used. Each row's `notes` names its OSM node and the diameter exactly as
recorded (in cm or in, converted to inches here).

The collection date is known only to the year; the rows are dated
2022-12-31 and shown as "2022" (see DATA-MODEL.md).

## 6. Native ranges: Little's *Atlas of United States Trees*

**`data/ranges/<species>.json`** — where each of 126 species in `taxa.csv`
grows wild, drawn on its species page.

| | |
| --- | --- |
| Dataset | Digital representations of the range maps in Elbert L. Little Jr.'s *Atlas of United States Trees* |
| Published by | U.S. Department of Agriculture (the atlas, 1971–1978); digitized by the U.S. Geological Survey |
| Licence | **Public domain** (a work of the U.S. federal government, 17 U.S.C. § 105) |
| Source | The USGS copy, withdrawn in 2017, as kept at https://github.com/wpetry/USTreeAtlas |

**Citation**, for the volume most species come from:

> Little, E.L., Jr., 1971, *Atlas of United States trees, volume 1, conifers
> and important hardwoods*: U.S. Department of Agriculture Miscellaneous
> Publication 1146.

The other volumes (3, 1976; 4, 1977; 5, 1978) are cited in that repository's
README, with each species' volume and map number.

**What was changed.** `npm run ranges:fetch` (`scripts/fetch-ranges.mjs`)
matches the atlas to `taxa.csv` by genus and species, cuts each range to the
lower 48 and the edges of Canada and Mexico, simplifies it to about 4 km (half
a pixel on the page's map) and drops specks smaller than a few square km. Eight
species are matched under the older name Little used (listed in the script):
chestnut oak, for one, is *Quercus prinus* in the atlas. Where later
sources overrule Little, the script corrects his map every time it runs
(`RANGE_EDITS`) and the page says so under the map. One so far, December
2026: mockernut hickory's two small outlying areas, near Burlington and in
central New Hampshire, are left off; the regional flora (Go Botany) and BONAP
count it absent from both states. The main range is kept as drawn.

**Known limits.** The maps are hand-drawn at continental scale, half a century
ago, and the USGS warned of digitizing errors in some. They show the range in
broad strokes; whether a town near an edge is inside one is not reliable. They
cover species native to the United States only.

## 7. Map outlines: Natural Earth

**`data/ranges/basemap.json`** — the lower 48 states, Canada, Mexico and the
large lakes, that the range maps are drawn on. From Natural Earth's 1:50m
cultural and physical vectors (https://www.naturalearthdata.com), **public
domain**, cut and simplified as the ranges are.

## 8. Native ranges in Europe: Caudullo, Welk and San-Miguel-Ayanz

**`data/ranges/europe/<species>.json`** — where each of 36 European species
in `taxa.csv` that Little's atlas does not map grows wild, drawn on its
species page.

| | |
| --- | --- |
| Dataset | Chorological data for the main European woody species, version 19 (January 2026) |
| Published by | European Commission Joint Research Centre, on Mendeley Data, DOI 10.17632/hr5h2hcgg4.19 |
| Licence | **CC BY 4.0** (https://creativecommons.org/licenses/by/4.0/): free to use and change, with credit and a note of what was changed |
| Source | https://data.mendeley.com/datasets/hr5h2hcgg4 |

**Citation**, as the authors ask:

> Caudullo, G., Welk, E., San-Miguel-Ayanz, J., 2017. Chorological maps for
> the main European woody species. *Data in Brief* 12, 662–666.
> https://doi.org/10.1016/j.dib.2017.05.007

Each species page carries it, with the licence, under *Map credit*.

**What was changed.** `npm run ranges:fetch-europe`
(`scripts/fetch-ranges-europe.mjs`) matches the dataset to `taxa.csv` by
genus and species; keeps each species' native range and isolated stands and
leaves out where it was introduced; puts subspecies mapped apart together;
cuts everything to the equator-to-Arctic, Azores-to-Bering-Strait box;
simplifies outlines to about 2 km; and turns areas under about 20 km² into
points. The page states that introduced areas are left out.

**Known limits.** The authors describe the maps as showing the general range
at continental scale; presence or absence at a given place is not reliable.
See SPECIES-PAGES.md for two misspelled file names, two taxonomic
questions (Cyprus cedar, Siberian spruce), and walnut, whose map shades
western Europe as native where other accounts do not.

## 9. Map outlines for Europe and Asia: Natural Earth

**`data/ranges/europe/basemap.json`** — the countries and large lakes from
the equator to the Arctic and from the Azores to the Bering Strait, that the
European and East Asian range maps are drawn on. From Natural Earth's 1:50m vectors,
**public domain**, as in section 7.

## 10. Native ranges in East Asia: specimens via GBIF, within Kew's checklist

**`data/ranges/asia/<species>.json`** — where each of 8 species in
`taxa.csv` native only to Japan, Korea and nearby (Taiwan, the Kurils,
Sakhalin, Primorye) grows wild, drawn on its species page. No one has
published chorological maps of East Asia like Little's or Caudullo's, so
these are drawn for this site from two sources:

| | |
| --- | --- |
| Where it is native | Kew's World Checklist of Vascular Plants (WCVP), by botanical country, downloaded November 2026 from https://sftp.kew.org/pub/data-repositories/WCVP/ ; **CC BY 4.0** |
| Region outlines | TDWG's World Geographical Scheme for Recording Plant Distributions, level 3, https://github.com/tdwg/wgsrpd ; **CC BY 4.0** |
| Where in those regions | herbarium specimens with coordinates, from the GBIF.org occurrence API, November 2026; records published under **CC0**, **CC BY** or **CC BY-NC** (non-commercial: this site is educational and non-commercial; were it ever not, maps drawn with CC BY-NC records would have to be drawn again without them) |

**Citation** for the checklist:

> Govaerts, R., Nic Lughadha, E., Black, N., Turner, R., Paton, A., 2021. The
> World Checklist of Vascular Plants, a continuously updated resource for
> exploring global plant diversity. *Scientific Data* 8, 215.
> https://doi.org/10.1038/s41597-021-00997-6

Each species page carries a short form of it, with GBIF.org, under *Map credit*.

**What was done.** `npm run ranges:fetch-asia`
(`scripts/ranges-asia/fetch_ranges_asia.py`) leaves out specimens whose label
says they were planted or grown in a garden, park, temple, school or
plantation, any placed less precisely than 25 km, and any outside the
species' native regions; joins records close together and cuts the result to
the coast; draws a record with no neighbour as a dot, if a second specimen was
taken within 25 km of it, and leaves out a single one. Where a Japanese flora
gives a northern limit the specimens overrun (hinoki, sawara, Japanese
barberry), the map is cut there; see SPECIES-PAGES.md.

**Known limits.** A specimen map shows where botanists have collected, not
everywhere a species grows: thinly collected ground can look empty, and a
planted tree whose label does not say so can still slip through. Species
native in China are left out until a source covering China is found: GBIF's
Chinese specimens are too few to draw from (see SPECIES-PAGES.md).

## 11. Native ranges traced from a published map: Kurylo et al. 2007

**`data/ranges/traced/<species>.json`** — native ranges traced by hand for
this site from a published map, for species no dataset maps. One so far:
common buckthorn, which Caudullo et al. do not map and Little's atlas, being
of US natives, does not either.

| | |
| --- | --- |
| Map | Figure 1, "The native range of *Rhamnus cathartica* based on compiled literature" |
| Published in | Kurylo, J. S., Knight, K. S., Stewart, J. R., Endress, A. G., 2007. *Rhamnus cathartica*: native and naturalized distribution and habitat preferences. *Journal of the Torrey Botanical Society* 134, 420–430. https://doi.org/10.3159/1095-5674(2007)134[420:RCNAND]2.0.CO;2 |
| Used | the range's outline only, redrawn in our own map; the figure itself is not copied. A copy of the paper was supplied by the owner, December 2026. |

Each species page carries the citation under *Map credit*.

**What was done.** The figure is drawn in plain longitude and latitude; it
was fitted to Natural Earth's borders (section 9) to within about 3 km, and
the outline's corners were read off it, magnified. Where the outline runs
under a coast, the range is cut to Natural Earth's coastline.
`npm run ranges:traced` (`scripts/ranges-traced/trace_ranges.py`) holds the
fit and the corners and writes the file again; it needs no network.

**Checked against** Kew's World Checklist (section 10), which mostly agrees
and differs in three places: it also counts Portugal and Lebanon–Syria, and
not Afghanistan, which the figure reaches. The Forest Service's FEIS review
gives the paper's limits word for word. The page's Distribution stays
general (Europe, northwest Africa, western Asia), as the owner prefers.

**Known limits.** The figure is a hand-drawn outline at continental scale,
compiled from floras; it is good for the shape of the range, not for whether
a given place is inside.

## On ShareAlike

CC BY-SA requires that derivative works carry the same licence. How far that
reaches into a combined dataset-plus-software project is genuinely unsettled,
and this note is not legal advice. The structure that seems least likely to
create a problem is the one already in place: each outside dataset in its own
file, attributed, with its terms recorded beside it, rather than melted into a
single table whose provenance can no longer be separated.

**Still to do:** ask whoever at UVM handles licensing whether this is
sufficient before the map is published under a university domain.
