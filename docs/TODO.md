# To-do

Open items first, finished ones after them. **Status lives in the heading, in
square brackets, and nowhere else** — a second copy is a second thing to go
stale, which is how this file got untidy in the first place.

| # | Item | Status |
|---|---|---|
| 7 | [Ecosystem services — the i-Tree question](#7-ecosystem-services--the-i-tree-question-in-progress-city-trees-done-8-october-2026) | **in progress** |
| 9 | [Renumbering tags by campus](#9-renumbering-tags-by-campus-open-the-label-not-the-numbering) | **open** |
| 10 | [Photos without overloading the repo](#10-photos-without-overloading-the-repo-part-done-21-september-2026) | **part done** |
| 13 | [Re-tagging: a tree gets a new number](#13-re-tagging-what-happens-when-a-tree-gets-a-new-number-open-ask-grounds) | **open** |
| 14 | [165 trees the two inventories disagree about](#14-165-trees-the-two-inventories-disagree-about-open-fieldwork) | **open** |
| 15 | [1,552 of the 2014 tags are not on the map](#15-1552-of-the-2014-tags-are-not-on-the-map-open-fieldwork) | **open** |
| 17 | [Sharper satellite imagery](#17-sharper-satellite-imagery-dormant-revisit-from-the-field) | *dormant* |
| 18 | [Two versions of the survey app](#18-two-versions-of-the-survey-app--advanced-and-basic-open) | **open** |
| 19 | [The Redstone pine grove, mapped in the wrong places](#19-the-redstone-white-pine-grove-is-mapped-in-the-wrong-places-open-fieldwork) | **open** |
| 20 | [LiDAR from the Spatial Analysis Laboratory](#20-lidar-from-the-spatial-analysis-laboratory-in-progress-crown-peaks-in-positions-7-october-2026) | **in progress** |
| 21 | [A "Did you know…?" bubble on the map](#21-a-did-you-know-bubble-on-the-map-idea-8-october-2026) | *idea* |
| 22 | [Updating the map without a programmer: upload and review](#22-updating-the-map-without-a-programmer-upload-and-review-open-10-october-2026) | **open** |
| 23 | [Tree Campus Higher Education recognition](#23-tree-campus-higher-education-recognition-open-11-october-2026) | **open** |
| 24 | [ArbNet arboretum accreditation](#24-arbnet-arboretum-accreditation-open-11-october-2026) | **open** |
| 25 | [Field-guide illustrations of each tree](#25-field-guide-illustrations-of-each-tree-open-24-november-2026-owner-to-give-further-instructions) | **open** |
| 26 | [The American chestnuts by the athletic fields](#26-the-american-chestnuts-by-the-athletic-fields-open-27-november-2026-ask-who-planted-them) | **open** |
| 27 | [Over-specific places and hedged phrasing in ecosystem sections](#27-over-specific-places-and-hedged-phrasing-in-ecosystem-sections-open-6-december-2026) | **open** |
| 1 | [Rename `memorial`, add `dedication_label`](#1-rename-memorial-add-dedication_label-done-11-september-2026) | done |
| 2 | [Dedication in the survey app](#2-dedication-in-the-survey-app-done-12-september-2026) | done |
| 3 | [`geolocation_notes`, right of `lng`](#3-geolocation_notes-right-of-lng-done-11-september-2026) | done |
| 4 | [A "fun fact" column](#4-a-fun-fact-column-done-12-september-2026) | done |
| 5 | [Species autocomplete in the survey app](#5-species-autocomplete-in-the-survey-app-done-11-september-2026) | done |
| 6 | [Finalise the detail panel](#6-finalise-the-detail-panel-done-18-september-2026) | done |
| 8 | [Matching surveyed trees to untagged mapped trees](#8-matching-surveyed-trees-to-untagged-mapped-trees-done-21-september-2026) | done |
| 11 | [Updating the data over time](#11-updating-the-data-over-time-done-11-september-2026) | done |
| 12 | [Burlington's street trees, inside the campus boundary](#12-burlingtons-street-trees-inside-the-campus-boundary-done-22-september-2026) | done |
| 16 | [The full 2014 download](#16-the-full-2014-download-answered-22-september-2026) | answered |

## Settled: the 2023–24 layer is the spine [25 September 2026]

Your call, and it closes a question that had been sitting under several of
these. The ArcGIS layer stays as the map's backbone. It gets corrected in
place through the survey app — positions adjusted, photos added, phantoms
marked — rather than replaced by a fresh inventory.

That changes how two items read. **14** and **15** were partly evidence for
*which dataset to trust*; they are now plain fieldwork worklists and block
nothing. The 2014 file keeps the job it already has: the thing
`check:inventories` and `check:coverage` compare against, and the thing the
survey app autofills from.

It also raises the stakes on **18**, because the survey app is now the
instrument the whole correction strategy runs on.

---

## Open

## 7. Ecosystem services — the i-Tree question [in progress: city trees done, 8 October 2026]

**Results are in for Burlington's 364 street trees on campus**, which carry
diameters. `npm run itree:export` wrote the i-Tree Eco inventory; i-Tree's
per-tree results came back on 8 October and `npm run itree:import` stored them
in `data/itree-city-trees.csv`, and each city tree's panel now shows them.
[ITREE.md](ITREE.md) is the round trip, step by step. UVM's own trees remain
blocked on DBH, as below.


**Ask.** Purdue and Missouri both show carbon sequestered, air pollution
removed, avoided runoff, and a dollar value. Missouri says "Powered by i-Tree"
(<https://www.itreetools.org/>). How hard would this be here?

**Short answer.** The software is the easy part. The data is the blocker, and
right now it is total.

**How it actually works.** i-Tree Eco is a USDA Forest Service model. Per-tree
benefits are a function of **species + trunk diameter (DBH) + location**, with
crown and condition refining it. Location sets the local climate, pollution
concentrations and rainfall; species sets growth rate and leaf area; DBH sets
the size, and it dominates — a 30-inch oak does not do twice the work of a
15-inch one, it does roughly four times. Those tables are published, and both
sites you looked at are showing precomputed numbers, not calling a live service.
Nothing about a static site prevents doing the same: `npm run data` computes a
number per tree at build time, and the map just displays it.

**Something to build it against (25 September 2026).** The 364 Burlington
street trees on campus each carry a diameter, a height and a crown spread
(`data/city-trees.csv`), so the calculation can be written and checked against
real numbers before UVM has any. It unblocks the *mechanism*, not the item:
they are the city's trees, many records date from 2013–14, and the heights
and spreads come in five-foot steps. See
[CITY-TREES.md](CITY-TREES.md#what-each-tree-carries).

**Since the ArcGIS import (21 September 2026):** the tree count went from 6 to
2,052 and the blocker did not move. The ArcGIS layer records a position, a
species and a health rating, and **no trunk diameter at all**. The 2014
inventory does hold a DBH for 950 of these trees, joinable by tag — but those
measurements are twelve years old, and DBH is the input i-Tree is most
sensitive to, so stale numbers would produce confident-looking wrong answers.
Deliberately left out of the import; worth revisiting only as its own decision.

**6 November 2026:** revisited. 896 of those diameters are now in
`observations.csv` as 2014 visits, so the map shows them, dated. That does not
unblock this item: a calculation must use a diameter measured recently, and
must skip, or explicitly age, any whose `dbh_on` is 2014.

**The blocker.** Of the 2,062 plants in `data/plants.csv`, **none** has a DBH
measured since 2014 — not even the few surveyed in the field since the import.
(896 have their 2014 diameter and 120 a 2022 one from the dendrology class,
as history; see above.) Without DBH there is
no calculation — not a rough one, not a defaulted one. Any number
shown would be invented, which is worse than showing nothing on a page with
UVM's name on it.

**So the order is:**

1. Capture DBH during survey. The field app already has the box; it needs to
   become expected rather than optional, and the ArcGIS data should be checked
   for a DBH field before anyone re-measures 2,000 trees by hand.
2. Once a real fraction of trees have DBH, add the calculation.
3. Show benefits only on trees that have one, plus a campus-wide total that
   says how many trees it covers. "2,060 trees sequester X" when 300 have been
   measured is a fabrication; "the 300 trees measured so far sequester X" is a
   fact, and a better argument for finishing the survey.

**Before UVM's own inventory goes to i-Tree, clear it with Grounds.** i-Tree's
license (see [SOURCES.md](../data/SOURCES.md#4-i-tree-eco-results-for-the-citys-trees))
says data run through the model is treated as **public-domain data** that
others may use and distribute, credited to whoever submitted it. That cost
nothing for the city's trees, which were open data already. UVM's trees are
on this map for anyone to see, but showing them is not the same as releasing
the inventory for anyone to reuse and redistribute. Running it through i-Tree
would, on those terms, do that. That is the university's decision, not this
project's. Check the Eco v6 installer's own license text first, since the
version read here may be out of date.

**Three ways to get the numbers,** cheapest first:

- **Export to i-Tree and import the results.** Run the inventory through i-Tree
  Eco (free, desktop), get benefits back per tree, store them as columns.
  Authoritative, zero modelling on our side, and the honest answer to "where did
  this number come from". Downside: a manual step to repeat after each survey.
- **Implement the published coefficients ourselves.** A species-group × DBH
  lookup, done at build time. Fully automatic, but it is our arithmetic, and
  getting a species group wrong is a silent error.
- **i-Tree API.** Check whether the current API suits a batch build step; it is
  designed around interactive use, and a build that depends on someone else's
  uptime is a build that breaks on a Tuesday.

I'd go with the first, and say "Powered by i-Tree" the way Missouri does,
because it would actually be true.

**Cost.** The display and the build step: a day or two. The DBH survey: months
of fieldwork, unless UVM's data already has it.

## 9. Renumbering tags by campus [open: the label, not the numbering]


> **Now live, not hypothetical.** The ArcGIS import issued numbers for 2,046
> trees on the rule below: a tagged tree keeps the number stamped on its tag,
> and the ~700 untagged ones were issued from a block starting `UVM-4001`. So
> the legacy numbers are already the primary key and already permanent, which
> is what this item recommends. What is left is the *label* — showing a
> campus-prefixed form alongside the accession — and that is still worth doing
> and still cheap.


**Ask.** `CTR0001` Central, `CNT0001` Centennial, `RST0001` Redstone, `ATH0001`
Athletic, `TRT0001` Trinity, `SST0001` Spear Street — matched back to the legacy
`UVM-0001` numbers.

**Suggestion.** Two things make this cheaper than it looks and one makes it
riskier.

Cheap: `npm run areas` already derives the campus from coordinates by
point-in-polygon, so the prefix is **generated, never typed** — no one decides
which campus a tree is in, and no one can get it wrong. Generating the numbers
is an afternoon.

Also cheap: keep `UVM-0001` as its own column, permanently. The legacy numbers
are stamped into metal on the trees. Whatever the database calls a tree, the
tag on its trunk still says `UVM-0762`, and a surveyor must be able to type that
and find it — for as long as those tags are on those trees, which is decades.
So: new id as the key, legacy id as a searchable second column, both shown.

The risk: a tree's campus can change. Not often, but boundaries get redrawn, and
a tree near a line can land on the other side of it. If the id encodes the
campus, either the id becomes wrong or the tree gets renumbered — and a
renumbered tree breaks every link, bookmark and QR code pointing at it. The
identifier should be permanent; the campus is already a column that can change
freely.

**My honest recommendation:** the campus prefix is genuinely useful in the
field, where knowing a number's campus at a glance saves time. But treat it as a
**label**, not the primary key — the URL, the QR code and the database key stay
on a number that never changes, and the campus code is displayed alongside it.
You get the readability without betting the permalinks on a polygon.

If you'd rather the prefixed number be the real id, that is a defensible call —
but then decide *now* what happens when a boundary moves, because deciding later
means deciding it while something is already broken.

**Cost.** Generating them: an afternoon. Deciding what is permanent: worth a
conversation before anything is generated.

## 10. Photos without overloading the repo [part done, 21 September 2026]


**Ask.** Photos of trees, ideally in different seasons, without the repository
becoming unmanageable.

**Suggestion.** Sizing first, because it decides everything: 2,500 trees × 4
seasons = 10,000 photos. At phone-camera size (~4 MB) that is 40 GB, which is
impossible. At 1600 px web size (~250 KB) it is 2.5 GB — still too much for a
normal Git repo, which starts hurting around 1 GB and where *every version of
every photo is kept forever*.

Realistically:

- **A gallery is not the goal; one good photo per tree is.** 2,500 × 250 KB =
  600 MB. Seasons multiply it by four for a feature most visitors will use on a
  handful of trees.
- **Store photos outside Git.** An institutional bucket (UVM ETS almost
  certainly has one), or a CDN, with the repo holding only filenames. This is
  what I'd push for: it separates "data that changes" from "images that
  accumulate", and it is the only option that still works at 10,000 photos.
- **Git LFS** is the middle road — photos versioned alongside the data, but
  GitHub's LFS quota is small and paid, and it complicates every clone. Fine for
  hundreds, not thousands.
- **Committing resized photos directly** is fine for a few hundred and becomes
  irreversible pain later, because rewriting history to remove them breaks every
  existing clone.

Whichever way: **resize on capture, in the field app, before the photo is ever
saved.** 1600 px on the long edge, stripped of EXIF except the coordinates. Not
doing this at the source is the decision that cannot be undone.

Seasonal photos, if you want them, are then a column of filenames per season
rather than a different storage system — worth designing for now even if only
one photo per tree is ever filled in.

**Cost.** Field-app resizing: half a day, and worth doing before the next survey
regardless of where the files end up. Storage: depends entirely on what UVM can
offer, which is worth asking about in the same conversation as the ETS request.

**Built so far.**

- **The field app resizes on capture** — 1200 px on the long edge, WebP where
  the phone can encode it and JPEG otherwise, at quality 0.72. That is the
  decision that cannot be undone, so it is made. A survey photo now lands at
  roughly 120 KB instead of 4 MB. One correction to what I said earlier: WebP
  came out about **10%** smaller than JPEG on a real survey photo at matched
  quality, not the 40–60% I first claimed. Don't plan storage around the big
  number.
- **Photos can live anywhere** — `photoBaseUrl` in `data/config.json`. Empty
  means "beside the site, in `photos/`", which is what happens today. Set it to
  a UVM address and every photo is fetched from there instead, with no code
  change and nothing in the repository but filenames. A filename that is
  already a full `https://` address is used as-is, so one collection can mix
  sources.
- **A page per species**, which is the Purdue-style explorer. See below.

**Species pages.** `npm run data` writes a static page for every taxon into
`public/species/<taxon-id>/index.html`, plus an index at `public/species/`.
They are plain HTML with one shared stylesheet: no JavaScript, readable by a
search engine, and fast on a phone in a field. Nothing on them is newly
authored — every word is already in `taxa.csv`.

Each page carries the description and fun fact, a characteristics table that
shows **only the facts that are recorded** (a species with no bark note shows
no bark row, rather than an em dash that reads as "somebody looked and found
nothing"), any campus photos of that species with the accession they came
from, and how many are mapped and on which campus. The map's detail panel
links out to it, and the page links back to the map filtered to that species,
so the two halves are a loop.

They are generated, not committed — `public/species/` is in `.gitignore`, the
same arrangement as the QR labels. The URLs are `/species/tilia-cordata/`,
which is what would be handed to UVM as-is if the site ever moves to a
university address.

**Still open.** Where the photos actually live. SharePoint is ruled out (the
`:f:` share link is a folder *view* with no file path to append, it is
auth-gated and CORS-blocked, the token expires, and a personal OneDrive is
tied to one person's account — it would break the day you leave). What is
wanted is a plain public folder on a UVM web host, which is the ETS
conversation. Multiple photos per species also still needs a place to put them:
today a page shows the photos taken of *mapped trees* of that species, which is
one per surveyed tree, not a curated seasonal set.

## 13. Re-tagging: what happens when a tree gets a new number [open: ask grounds]


**What was seen.** On 21 September 2026, tree **105** on the University Green —
an elm — was wearing a **new tag, 3497**, photographed. The tree is the same
tree and is standing and fine. Only the number screwed to it has changed.

Its observation records the new number and **nothing about its identity was
touched**, deliberately, because this is a question about process rather than
about one elm.

**The schema side is now done, 23 September 2026.** `plants.csv` carries a
`tag` column, accessions are no longer minted from tags, and `UVM-0105` is on
file wearing tag 3497 with its accession untouched. Typing 3497 into the map or
the field app reaches it. See [DATA-MODEL.md](DATA-MODEL.md#the-accession-and-the-tag-are-different-things).

**What is left is the conversation**, which is the part that was always the
item. The data can now hold whatever grounds tell us; nobody has asked them
yet, and nothing systematically detects a tree that has been renumbered — the
one known case surfaced because somebody walked past and looked.

**Why it was not a small thing.** This project's accession numbers *were* the
tag numbers: tag 763 is `UVM-0763`. That was chosen on purpose — the number on
the map should match the number on the trunk — and
[ARCGIS-IMPORT.md](ARCGIS-IMPORT.md) spells it out. Re-tagging broke the rule
from the other end:

- `plant_id` has to be **permanent**. It is in the URL, it is what a QR code
  encodes, and it is what a bookmark or a printed label points at. Renumbering
  `UVM-0105` to `UVM-3497` would break every one of those.
- The metal tag is **consumable**. It corrodes, it gets engulfed by growth, it
  falls off, and apparently it gets replaced.

Two things that must both be true cannot be the same column.

**What the data already suggests.** 3497 sits inside an unused run of **444
numbers** (3357–3800) in the 2023-24 survey. The tags recorded then stop at
3849 and are clumped: 3200-3399 is dense, 3400-3800 is completely empty. So
either the survey never reached a block of trees, or grounds issues replacement
tags from a range the survey did not cover. Those have different consequences
and only grounds can say which it is.

**A second case, October 2026, and a worse one.** The ash mapped as
**UVM-3326** (tag 3326 in the 2023-24 survey, Athletic Campus) was found
wearing tag **3849**, photographed. In the same survey 3849 belongs to
**UVM-3849, a Norway spruce 233 m away**. Neither number is in the 2014 file, so
both tags date from after 2014. Both accession numbers were copied from the tag
numbers the 2023-24 surveyor recorded — this project only invents numbers from
UVM-4001 up, for trees with no usable tag — so "3326" on the ash is a field
reading, not ours.

This is not a renumbering like tree 105, where a tree simply gained a new
number. Here a number already on file for one tree is on another, and the map
cannot tell which record is right. Possible explanations, each with a
different fix:

- the 2023-24 survey wrote down the wrong number for one of the two trees;
- the tag was nailed to the wrong tree;
- the same number was issued twice.

**Nothing has been changed on either record.** Both are as the 2023-24 survey
left them. Two things to check before asking grounds, because each rules an
explanation in or out:

- **Does the spruce, UVM-3849, also wear 3849?** If it does, the number has
  been issued twice.
- **Does the ash wear any other tag, such as 3326?**

There could be more of these. **Since 6 October 2026 the survey app looks for
them**: a typed tag whose tree is mapped more than 50 m away is stopped and
questioned rather than claimed, and a tree picked from the map has a **Tag on
the trunk** box whose disagreements arrive at import as `TAG MISMATCH` notes.
The ash would have been caught both ways. See
[FIELD-APP.md](FIELD-APP.md#update-a-mapped-tree).

**Questions worth asking them.**

0. How are tags issued and recorded — who assigns the number, and where is the
   list? Can the same number end up on two trees?
0. **What range of numbers do they issue?** This project issues accessions
   from UVM-4001 up for untagged trees, on the assumption that no real tag is
   above 3849, the highest the 2023-24 survey recorded. If grounds has tags at
   4001 or above, an accession like UVM-4100 will be read as tag 4100 by
   anyone looking at it. Records stay correct (the tag is its own column), but
   the block may need to move.
1. When a tag is replaced, does the new number come from a fresh sequence, or
   is it reused from a pool?
2. Is there a record kept of *old number → new number*? If so that record is
   worth more to this project than anything else on this list.
3. Are replacements logged anywhere, or does the tag simply change and the
   knowledge live with whoever did it?
4. Does 3497 mean anything in their system — a block, a year, a crew?
5. Would they be willing to tell us when they re-tag? Even a yearly list would
   keep the map honest.

**What I would build once that is answered** — not before, because the answer
changes the shape:

- A **`tag` column on `plants.csv`**, separate from `plant_id`. The accession
  never changes; the tag is current and searchable. `UVM-0105` would keep its
  id and gain `tag: 3497`, and typing either number would find the tree.
- To-do **#9** already reached the same structure from the opposite direction —
  "new id as the key, legacy id as a searchable second column, both shown". The
  two items want the same column for different reasons, which is usually a sign
  it is the right column.
- The survey app would need a **"this tag is new"** path, so a surveyor finding
  a number that resolves to nothing can say *this tree already has a record,
  under a different number* rather than creating a duplicate.

**Until then**, a re-tagged tree is a tree whose record cannot be found by the
number on it. One is known. There may be others, and nothing currently detects
them — the only reason this one surfaced is that somebody walked past and
looked.

**Cost.** The column and the search are half a day. The conversation is the
whole item.

## 14. 165 trees the two inventories disagree about [open: fieldwork]


`npm run check:inventories` compares the 2014 walk-through against the ArcGIS
mapping for the 950 tags that appear in both. They agree on 711, one is merely
more specific on 74, and **they disagree on 165** — 53 about the genus.

Full findings in [INVENTORY-CROSSCHECK.md](INVENTORY-CROSSCHECK.md). What makes
this a to-do rather than a bug:

**Nothing here can be fixed at a desk.** Neither file is authoritative. The
only way to settle "bur oak or swamp white oak" is to stand under the tree.
The check produces a worklist; the work is a season of walking.

**It is smaller than 165.** Ninety of them are one of sixteen repeated pairs,
running in blocks of consecutive tags — nine lindens from UVM-1047 to UVM-1064,
eight birches from UVM-1477 to UVM-1485. Those are plantings that one surveyor
labelled one way and the other labelled the other. One tree settles a row.

**Start with the mature ones.** Young trees disagree at 25.3% and mature ones
at 11.3%, and the gap is probably replanting: a 2-inch sapling in 2014 can be
dead and replaced by 2024, tag and all, in which case neither file is wrong.
A 32-inch tree has not moved, so one of the two files is simply wrong about it
— and a big tree is the easiest kind to name. **UVM-2553** (32", red oak vs
scarlet oak) and **UVM-1679** (18", blue vs white spruce) are the shape of it.

**Do not let it write.** No record should be changed in bulk from this, and no
observations should be generated: an observation means somebody looked on that
day. Findings come back through the field app like any other survey.

**Cost.** The check is written and tested. The fieldwork is the item, and it is
the largest one on this list.

## 15. 1,552 of the 2014 tags are not on the map [open: fieldwork]


The 2014 inventory tagged 2,502 trees. 950 of those numbers are on the map.
`npm run check:coverage` accounts for the rest; full findings in
[TAG-COVERAGE.md](TAG-COVERAGE.md).

**It is not one problem.** The 1,552 are removals, lost tags, renumbering and
campus that was never walked, mixed together in proportions that vary by area
— Central retains 57% of its numbering, Trinity 22%. The species of the
missing trees separates the causes: 192 missing tags across 33 species is an
unwalked route, 37 missing tags that were all young saplings is a planting
that did not survive, and ten paper birches in eleven metres is one clump.

**Renumbering cannot explain all of it.** Even counting every new tag and every
untagged tree as a renumbered 2014 tree, 440 are left over.

**One thing is settled.** No map tag inside 1–2555 is a number 2014 never
issued, so nothing was renumbered within the old range. `check:coverage`
prints that figure every run; if it stops being zero, this needs rethinking.

**It cannot be finished at a desk.** `reference.csv` has no coordinates and the
ArcGIS layer has no diameters, so a missing tag cannot be matched to a standing
tree by position or size. The fuller 2014 file was the obvious way out and it
is not one — the full archive download has eleven columns and no coordinate
among them ([#16](#16-the-full-2014-download-answered-22-september-2026)).
What remains is one ask rather than two: any field in the ArcGIS layer the
import did not read (it takes `OBJECTID`, `Species`, `Tag_ID`, `GlobalID`,
`Health`, `CreationDate` and geometry).

**Cost.** The accounting is written and tested, and `data/coverage-gaps.csv`
ranks the gaps whenever somebody wants them. Walking them was considered and
**dropped on 25 September 2026** — the answer would be interesting and changes
nothing anyone is going to do.

## 17. Sharper satellite imagery [dormant: revisit from the field]


**Half of this was free and is already done, 23 September 2026.** Both the map
and the survey app pinned `maxNativeZoom` at 19 while Esri publishes **z20**
over Burlington, so every zoom past 19 was Leaflet stretching the same pixels.
Raising the cap doubled the ground detail — **0.213 m/px to 0.107 m/px** — at
no cost, no licensing question and no hosting. z21 is not published, so 20 is
the ceiling rather than another guess. Coverage was checked at one tile per
campus area first, Spear Street included, because a missing tile at the native
zoom renders blank rather than blurry.

**What is left is seasonality, and it may not matter.** Esri's Burlington
imagery is not obviously leaf-on, and canopy is easiest to read against a
summer flight. Whether that is worth chasing is a question for somebody
standing on the green with a phone, not for this file. Revisit only if
placing a pin still feels imprecise at z20.

### If it does come back, the groundwork is here

**Google's imagery is not an option.** Google Maps and Earth terms do not
permit extracting tiles or screenshots for use as a basemap in another
application. It is the sharpest and most reliably leaf-on thing available, and
it is off the table for a map published under a university domain. Worth
writing down because it is the obvious first idea and the answer does not
change.

**The lead to pull is UVM's own Spatial Analysis Laboratory.** High-resolution
imagery and LiDAR for Vermont, in-house, and a campus tree map is the kind of
project they would share with. [FIELD-SURVEY.md](FIELD-SURVEY.md) already
mentions orthophotos and LiDAR canopy as a QGIS backdrop. **This is an email,
not a build.**

Others, with their trade-offs:

- **VCGI** (Vermont Center for Geographic Information) — state orthoimagery,
  openly licensed, published as tile services. State ortho is often flown
  leaf-*off* on purpose, so it may be sharper and worse for canopy.
- **NAIP** (USDA) — public domain and flown in the growing season, so
  genuinely leaf-on, but typically around 0.6 m. Right season, wrong direction
  on sharpness.
- **Fly the campus with a drone** — most work, best result: chosen resolution,
  chosen season, UVM owns it outright and no licensing question at all.
  Plausibly a student project.

### Self-hosting, if imagery ever arrives

Campus is **2.10 x 3.83 km, 8.03 sq km**. Whole-campus tile pyramids over that
box:

| Zoom | m/pixel | Tiles | At 25 KB each |
| ---: | ---: | ---: | ---: |
| 18 | 0.426 | 756 | 18.5 MB |
| 19 | 0.213 | 2,840 | 69 MB |
| 20 | 0.107 | 11,076 | 270 MB |
| 21 | 0.053 | 43,992 | 1.07 GB |

Too big for the repository, which keeps every version of every file forever
and is published from a Pages site that stops at 1 GB. Fine on UVM web space
or object storage — and `photoBaseUrl` in `data/config.json` is already the
precedent for exactly that, so the pattern does not need inventing.

### Two things that would help and are not imagery at all

- **Cache tiles for offline use.** The survey app deliberately caches none, so
  it needs a signal in the field ([FIELD-APP.md](FIELD-APP.md), known limits).
  At z18-19 the whole campus is about 88 MB, which is genuinely cacheable, and
  it is an improvement whoever's imagery is underneath.
- **Give the pin something to aim at.** Blur was one reason a pin lands
  imprecisely; having no reference is another. The app already knows which
  mapped trees are nearby, and a crosshair with a live coordinate readout
  costs nothing. Neither is fixed by sharper imagery.

## 18. Two versions of the survey app — advanced and basic [open]


**Ask.** Two builds of the field app. The **advanced** one is what we have
been building: it can add trees and record that a tree is gone. The **basic**
one is more limited — measurements, condition, notes, photos on trees that are
already on the map, and nothing that changes the roster.

**Who the basic tier is for: a team of undergraduates adding field data to
trees that are already mapped.** That is the use case, and it settles more of
this item than it first appears to. A crew is several pairs of hands filling in
the 2,000-odd trees that already exist, working from the tag on the trunk; none of them
need to invent a tree, and none of them should be the one who decides a tree is
gone. You hold the advanced build. This is also the first time the app will be
used by somebody who was not in the room while it was built, which raises the
value of every hint, every disabled control and every refusal that explains
itself — an undergraduate on their first afternoon cannot ask what a field
means.

**The line is the roster, not the form.** Almost every card in the app is safe
in anybody's hands: DBH, height, spread, condition, notes, the photo, the
plaque wording, the planting year. Each of those is an observation, dated and
attributed, appended beside whatever was there before; a wrong one is visible
and correctable because the old one is still in the file. Two things are not
like that, and they are exactly the two you named:

- **Minting an accession.** "No tag" issues a permanent number from the 4001
  block. Accessions are opaque and never reused, so a number handed out by
  mistake is a number that exists forever — the correction is a `removed`
  record, not a deletion ([DATA-MODEL.md](DATA-MODEL.md), accession vs tag).
- **Saying a tree is not there.** `removed` and `not-found` take a tree off the
  public map. They are the right answer for a felled tree or a phantom, and the
  wrong answer for "I could not find it in the rain."

So the basic tier is the app minus the "No tag" button and minus two of the
three status values, and the advanced tier is the app as it stands. Everything
else is shared.

**Build one app with a mode, not two apps.** A second entry point beside
`/field/` would mean a second HTML file, a second bundle, and two copies of a
1,000-line `main.ts` that must stay in step; the first divergence nobody
notices is the one that eats a survey. A single build that reads its tier —
from the URL (`/field/?mode=basic`), stored on first load — keeps one code
path, one test suite and one thing to deploy. The cost of that choice is that
the tier is not a security boundary: anyone who can read the URL can change it.

**Which is fine, because the importer is the gate.** A phone that offers no
"No tag" button still produces a CSV a person could hand-edit, and the export
is a file on their own device either way. What actually protects the roster is
`npm run import`, which refuses an unknown tag, refuses an absent row that
names no tree, and prints every new accession it issues before writing
anything. The tiers reduce *mistakes*, not *tampering*, and this item should
not be sold as the latter.

**The one thing a crew needs that neither tier has yet: somewhere to put a
tree they cannot resolve.** An undergraduate standing at a trunk whose tag is
unreadable, or at a tree with no tag at all, is the case the basic tier makes
unrecordable — the "No tag" button is the escape hatch, and removing it removes
the only exit. Losing that record is worse than the mistake the tier prevents,
because the tree is right there and the surveyor is walking away from it. The
fix is not to give the button back but to let the observation land somewhere a
lead can resolve later: a record with a note, a photo and a position, queued
against no accession, that the importer reports rather than writes. **This
needs designing before the tier ships**, and it is the part of this item most
likely to be underestimated.

**What is deliberately not decided yet.**

- **How a surveyor gets their tier** — a link you send, a setting on first run,
  or a code typed once. With a crew, "a link you send" is probably it, and the
  practical question is what happens when one of them bookmarks the page or
  shares it with a friend. That is a survey-day question; the code follows.
- **Whether the basic tier sees the "Is the tree there?" card at all** — hiding
  it loses the signal that somebody looked and found nothing, which is the
  evidence [#15](#15-1552-of-the-2014-tags-are-not-on-the-map-open-fieldwork) wants. A crew
  walking mapped trees is exactly who will meet the phantoms, so the signal
  matters more, not less. The middle answer is now the likely one: leave the
  card, keep only *Still here*, and let *I could not find it* be a flagged note
  a lead resolves, not a status the undergraduate sets.
- **How a crew's exports come back** — several phones, several zips, the same
  afternoon. `npm run import` already skips known duplicates and reports what
  it issued, but nobody has yet run it against four exports from four people
  who overlapped on a few trees.

**Cost.** Small, if it is one build with a mode: a tier constant, two
conditionals in `main.ts`, a line in the export so a record carries which tier
produced it, and tests for both. Large, if it becomes two apps. The escape
hatch above is its own piece of work and is the reason not to call this a
half-day. Worth doing before the crew goes out, and the crew is the thing that
makes it worth doing.

---

## 19. The Redstone white pine grove is mapped in the wrong places [open: fieldwork]

Found on the 5 October 2026 survey. The 2023–24 layer's positions in the white
pine grove on Redstone Campus (roughly 44.4704–44.4718 N, 73.1975–73.1990 W:
87 mapped plants, 68 of them white pines) do not match the ground, by more than
GPS error can explain:

- **UVM-2702** was mapped among leafless broadleaf trees on the east side of
  the grove, where no pine stands. Its tag was found on a pine **41 m** away.
- **UVM-2777** was found **22 m** from its mapped position.
- **A column of points sits on the asphalt of the parking lot** on the grove's
  west side, where no tree can be.

Both moves were made by pin on the satellite imagery and imported as they
stand; the surveyor confirmed both. The two records now say "Position set by
pin on imagery".

**One loose end from those moves.** UVM-2777's corrected position is 2.7 m from
**UVM-4593**, an untagged white pine whose record already carries a tag dispute
from the source ("tag 2764 is also on UVM-2764"). Either two pines really stand
that close, or UVM-4593 is a second point for the same tree. The surveyor's
judgement is that 4593 is misplaced like the rest, and that **every position in
the grove needs correcting**, not only the ones caught so far.

**What to do.** Correct the grove in [`/positions/`](POSITIONS.md), the desk
tool built for this on 6 October 2026: drag each dot onto its crown on the
imagery, export, `npm run positions`. Where the imagery cannot settle which
crown is which, walk it with the survey app — the same thing that fixed 2702
and 2777. Start with the points on the
parking lot, which are wrong by definition. Do not shift the grove in bulk from
a desk: the errors run in different directions and distances, so there is no
single offset to apply.

## 20. LiDAR from the Spatial Analysis Laboratory [in progress: crown peaks in /positions/, 7 October 2026]

**7 October 2026:** you emailed **Ernie Buford** at UVM's Spatial Analysis
Laboratory (SAL) to ask about their LiDAR data. The hope is that SAL will
share it for this project. Nothing here waits on it; it would add to the
fieldwork, not replace it.

You see three uses for it.

1. **Automate position adjustments, so trees are accurately geolocated.**
   Today [`/positions/`](POSITIONS.md) moves dots by hand ([19](#19-the-redstone-white-pine-grove-is-mapped-in-the-wrong-places-open-fieldwork)).
2. **Estimate the number of trees in areas that cannot be surveyed
   completely.** Examples are Centennial Woods and parts of Spear Street.
3. **Estimate how many trees on main campus have not been inventoried, and
   locate them.**

**What each one would take.** This is a first view, written before seeing the
data, and should be corrected once it arrives.

- **Positions.** LiDAR gives a height surface of the canopy. Each local high
  point in it is a likely treetop. The tool would offer the nearest treetop as
  a *suggested* move for each mapped tree, for a person to accept in
  `/positions/`. It would not move trees on its own. Open-grown trees should
  match cleanly. Dense stands, where crowns merge, will not: the Redstone pine
  grove is exactly that case.
- **Unsurveyable areas.** Treetop counts from above miss the trees under the
  canopy, so in woods they **undercount**, less so with dense leaf-off data
  that reaches the smaller trees. A sounder method combines canopy
  from LiDAR with a few field plots: counts per plot, scaled up to the
  canopy's area. This is also how i-Tree Eco's *sample* projects work. A tree
  in those areas would not appear on the map individually; it would be a
  stated estimate with a margin of error.
- **Trees not yet inventoried.** These would be treetops on main campus with
  no mapped tree within a few metres. They would form a worklist for the
  survey app: places to walk to, not trees to add from a desk.

**Questions for SAL.** They decide what is possible.

- **Point density (points per square metre). This matters most.** The
  scanner looks almost straight down, and a trunk is a narrow, vertical target.
  At about 2 points/m² (from memory, roughly the standard US statewide
  specification) a trunk often gets no hits at all: the data shows branches
  and ground, not stems. From about 8/m², or from a drone, trunks start to
  show, and positions and counts can come from the stems themselves. *The
  public 2023 data, below, puts this to the test: at about 10/m² leaf-off,
  trunks still barely show.*
- **Leaf-on or leaf-off.** This matters second, and cuts both ways.
  - **Leaf-off** sends more pulses through to trunks, smaller trees and the
    ground, which suits all three uses above. Dense *and* leaf-off would be the
    best case. It is the better season for counting the trees under the
    canopy in Centennial Woods.
  - **Leaf-on** gives solid crowns. Treetops are easier to pick out, and crowns
    can be measured, but smaller trees hide underneath.
  - **Conifers** look the same either way.
  - **Sparse and leaf-off** still gives a usable layer of treetops for
    open-grown trees and conifers, but not positions or counts from the stems.
- **Flight year.** Trees planted or removed since then will differ.
- **Derived layers.** They may already have a canopy height model or a tree
  canopy layer, such as the one behind their Burlington Tree Canopy
  assessment.
- **Terms.** This repository and its site are **public**. Positions derived
  from their data would be published, so the terms must allow it.

**A possible bonus: crown measurements.** Leaf-on LiDAR can measure crown width
and height to crown base. These are the fields i-Tree had to guess for the
city's trees ([7](#7-ecosystem-services--the-i-tree-question-in-progress-city-trees-done-8-october-2026)), and its pollution and runoff figures rest on those guesses.
That is not a reason to ask for it, and one flight is unlikely to give both
trunks (leaf-off) and crowns (leaf-on).

### The public data, checked on 7 October 2026

If SAL cannot share theirs, the public data is a workable substitute. A
sample was pulled and looked at:

- **What it is.** Vermont's 2023 statewide collection, flown to the USGS QL1
  standard (at least 8 points/m²). Published by VCGI, with the raw points
  served by USGS as `VT_Statewide_2_A23` (the campus part). **Public domain**,
  so derived positions can be published without asking anyone.
- **Where to get it.** VCGI's own site blocks the environment this was checked
  from. The USGS copy in the cloud does not: its points can be fetched area by
  area, without downloading whole tiles. An 80 m square took under a minute.
- **Measured in an 80 m square around UVM-0493**, the littleleaf linden on
  Central Campus:
  - **About 10 points/m².** The USGS tile index gives about 19 for the tiles
    around it. The difference is not explained yet.
  - **Flown on 21 April 2023, so leaf-off.** This was read from the points'
    own timestamps.
  - **Points come in two classes only: ground, and everything else.**
    Buildings and trees are not separated. They have to be told apart by
    building outlines, or by roofs' flat surfaces.
  - **The crown is clear.** It shows as a distinct round crown about 14 m
    across and 16 m tall, even leaf-off, and the map's pin is within about a
    metre of its centre.
  - **The trunk is not.** There are almost no points between the ground and
    about 5 m. The work therefore rests on **crown peaks, not trunks**.

**So, for the three uses:**

1. Position suggestions from crown peaks are the most achievable. They work
   for open-grown trees and are harder in merged groves.
2. Woods counts are an estimate: crown peaks corrected by a few counted field
   plots.
3. Untraced trees are crown peaks on main campus with no mapped tree nearby,
   filtered by height. They become a worklist for the survey app.

All of it is as of April 2023. A crown peak is not always above the trunk,
especially on a leaning tree.

**First step, 7 October 2026.** Crown peaks across the whole campus boundary
(8,284), made from the public data and drawn in `/positions/`. Details are in
[LIDAR.md](LIDAR.md). Surveyed city trees sit a median 1.3 m from theirs.

An attempt to pair peaks with mapped trees, and suggest moves one tree at a
time, was taken out the same day. Checking hundreds of trees one by one
defeats the purpose, and the pairing hid what the data shows: the evergreen
clump at Trinity tags 2646–2648 is one crown with one peak, so two of its trees
read as "no peak".

**SAL's tree centroids, 7 October 2026.** Ernie Buford sent SAL's *Tree Centroids
Derived from LiDAR for Burlington, VT, 2023* (Paige Brochu, SAL, December 2024):

- 111,912 crowns citywide, each with height and radius; 6,641 inside the
  campus boundary;
- **covering the City of Burlington only.** The file stops at the city line,
  so the parts of campus in South Burlington have no SAL crowns: about a
  third of Centennial, most of Spear Street and the south edge of Athletic.
  **Compare it with the crown peaks only where both exist.** Over the same
  ground, SAL has more crowns than there are peaks on every campus but
  Centennial, where the two are close (2,842 against 2,982). A first
  comparison over the whole campus missed this, and wrongly found more peaks
  than crowns in the woods;
- made from a hand-edited canopy outline split into crowns;
- against surveyed city trees, a median 2.0 m to the nearest centre, against
  5.2 m for this project's peaks.

`/positions/` draws them as crown circles from a file loaded on the user's own
computer, kept in that browser only ([POSITIONS.md](POSITIONS.md)), because
**SAL has not been asked whether it may be published.** Their radius is also
the crown width i-Tree had to guess ([7](#7-ecosystem-services--the-i-tree-question-in-progress-city-trees-done-8-october-2026)).

**Next:**

1. Look at peaks and crowns against the imagery for patterns before
   automating anything.
2. Ask SAL whether the centroids may be published, or used to derive published
   positions.

SAL may still save steps: a canopy layer with buildings already removed, or
leaf-on data for crown measurements.

## 21. A "Did you know…?" bubble on the map [idea, 8 October 2026]

**The idea.** A small floating bubble, banner or card appears when someone
first lands on the map. It runs through random facts about UVM's trees, or
trees in general, and can be closed with an ×. Facts could be about a
species, a single tree, or the collection as a whole: the longest-lived or
tallest species on campus, why a baldcypress drops its needles in winter,
how much carbon the campus trees take up, the threat emerald ash borer poses
to ash trees, and dozens more. (The examples first suggested were
illustrations, not claims to verify.)

**Two kinds of fact, from two sources:**

- **Counted from the data, so always current.** For example:
  - the most common species ("Eastern white pine is the most common tree on
    campus: 183 of them");
  - how many of a given species there are ("There are 27 ginkgos on campus");
  - the species with a single tree on campus;
  - how many trees each campus has;
  - how many are native to Vermont.

  These can be generated when the site is built, so they change as the
  inventory does and are never out of date.
- **Written by hand,** about species or trees in general. Every species in
  `taxa.csv` already has a fun fact (257 of them), shown in each tree's record
  and under a botanist's review ([SPECIES-TEXT-REVIEW.md](SPECIES-TEXT-REVIEW.md)),
  so there is a ready-made pool. New ones, especially any with a number in
  them such as carbon per tree, should carry their source. Facts about the
  collection's age or carbon wait on measurements and i-Tree
  ([7](#7-ecosystem-services--the-i-tree-question-in-progress-city-trees-done-8-october-2026)).

**How it could work, when built:**

- **Keep written facts in a file of their own,** say `data/facts.csv`: the
  text, its source, and optionally the tree or species it is about. The data
  build checks the file like the others, and adds the counted facts. A fact
  about a tree or species can open its record or species page when tapped.
- **Show it once, then step aside.** It appears on a first visit. Closing it
  keeps it closed (remembered in the browser), and a small "Did you know?"
  button can bring it back.
- **Never cover what someone came for.** A visitor arriving from a QR label
  (`?plant=`) wants that tree, so the bubble waits or stays away. On a phone
  it must not cover the map's controls or the search box.
- **Accessible.** Readable by screen readers, closable from the keyboard, and
  with no sliding animation for anyone who has asked their device to reduce
  motion.
- **Random, but not repetitive:** shuffle the facts and avoid showing the
  same one twice in a row.

## 22. Updating the map without a programmer: upload and review [open, 10 October 2026]

**Why.** The aim is for UVM to run the map, with Grounds or the Office of
Sustainability keeping the inventory up to date. Today every update needs
someone technical: a survey export is run through `npm run import`, its
report read, the change committed and merged. Whoever takes it over will not
have that, and should not need it.

**What the people updating it would do,** after a day of surveying:

1. Export from the survey app as now: the survey CSV and the photos zip.
2. On the repository's website (GitHub or GitLab, below), open an `inbox/`
   folder and upload both files.
3. Within a few minutes a review appears with a summary in plain words, for
   example: "2 new trees, 11 visits, 11 photos. UVM-2777's position moved
   22 m: check this before publishing." If anything is wrong (an unknown
   species, two different reports of the same visit) it says so in the same
   plain terms and publishes nothing.
4. They read it and click **Merge**. The map updates a few minutes later.

The position tool's export ([POSITIONS.md](POSITIONS.md)) would take the same
route.

**What to build:**

- The work itself as one script (say `npm run inbox`) that runs the importer
  (`npm run import`, `npm run photos`, `npm run data`) on whatever is in
  `inbox/`, writes the summary and clears the inbox. Kept apart from any one
  host, so it does not matter yet which one UVM chooses.
- A thin job on the host that runs it when files land in `inbox/` and opens a
  review with the result: a GitHub Actions workflow and pull request, or a
  GitLab CI pipeline and merge request.
- The summary, written for a reader who is not a programmer: what is new,
  what changed, and anything a person should look at (a position moved more
  than a set distance, a condition getting worse, a tree marked removed or
  not found). It is the importer's existing report, reworded.
- On failure, a comment or issue that says what to fix, in the same plain
  terms, and nothing merged.
- A one-page guide in `docs/` with screenshots of the four steps.
- Tested end to end on a real survey before anyone else relies on it.

**What it keeps.** Every check the importer and the data build make today,
the full history of every change, and a person approving each one before it
is public. It costs nothing to run.

**Still needs a person to judge.** The workflow can flag a tree that moved
41 m; it cannot say whether that is right. Whoever reviews needs to know the
campus, not the code.

**Questions to settle first:**

- **Who reviews and merges?** One or two named people in Grounds or
  Sustainability, with an account on the host and about 15 minutes of
  training.
- **Where does the repository live?** It should move from a personal account
  to one UVM owns, so that nothing depends on one person. UVM appears to use
  its own **UVM GitLab** rather than GitHub (unconfirmed). GitLab has the same
  pieces: upload in the browser, merge requests for review, and CI pipelines
  to build. Ask ETS:
  - Can a project live on UVM GitLab, under which group, and can Grounds or
    Sustainability staff sign in with their UVM accounts?
  - Does UVM GitLab have CI runners for projects to use?
  - Does it offer GitLab Pages, or should the built site be copied to a UVM
    web server instead?

  Moving means rewriting the three jobs in `.github/workflows/` (checks,
  link check, publish) as a `.gitlab-ci.yml`. The map, survey app and
  position tool are plain web pages and do not depend on GitHub; `BASE_PATH`
  already sets where the site is served from. The alternative is a GitHub
  organization UVM owns, if ETS would rather.
- **The web address.** ETS would point an address such as
  `arboretum.uvm.edu` at the site, wherever it is hosted.
- **A technical steward.** Some things stay outside the routine: a species not
  yet in `taxa.csv`, a broken basemap, an i-Tree or LiDAR rerun. Plan for a
  named person (GIS staff, the Spatial Analysis Lab, or a student position)
  for a few hours a semester.
- **Does Grounds work in ArcGIS?** If its staff already keep records in UVM's
  ArcGIS, a nightly sync from there (`npm run import:arcgis` exists) might suit
  them better. It would lose the survey app and the review step, though, and
  an error in ArcGIS would reach the public map overnight. Ask before
  deciding.

**Later, not first:** the survey app sending results straight to the inbox,
with no download and upload. That needs a small server holding a GitHub key,
and so a security review by ETS.

## 23. Tree Campus Higher Education recognition [open, 11 October 2026]

**Task.** Review what the Arbor Day Foundation asks for, and begin preparing
the documents: <https://www.arborday.org/our-work/tree-campus-higher-education>.

**First, find out where UVM stands.** UVM was recognized as a Tree Campus USA,
the program's earlier name, in 2013 (UVM news, "Arbor Day Foundation honors
UVM", and its 2014 AASHE STARS report, which says Middlebury was the first in
Vermont). Recognition is renewed every year, so either someone at UVM still
applies (most likely in Grounds or the Office of Sustainability) or it has
lapsed. Ask before drafting anything: if it is current, this item becomes
helping whoever applies, not starting over. The Foundation's network directory
lists the campuses recognized now.

**The five standards,** as the Foundation's page puts them on 11 October 2026:

1. **A campus tree advisory committee,** with students, faculty, facilities
   staff and the community.
2. **A campus tree care plan:** policies for planting, maintaining and
   removing trees. The Foundation offers a free template and a sample plan
   from Virginia Tech.
3. **Annual expenditures** on tree care: planting, maintenance, staff time,
   volunteer time or education.
4. **An Arbor Day observance,** or other tree celebration, each year.
5. **A student service-learning project** about trees.

Applications are yearly: meet the standards over the calendar year, apply in
the fall or winter through the Foundation's online portal, recognition is
announced in spring. Deadlines vary by state. No fee is mentioned.

**What this project already has towards them:**

- **The inventory and map** for the tree care plan: what is planted, where,
  in what condition, and how that is kept up to date ([11](#11-updating-the-data-over-time-done-11-september-2026), [22](#22-updating-the-map-without-a-programmer-upload-and-review-open-10-october-2026)).
- **Student surveying with the field app** as a service-learning project, and
  the map as material for an Arbor Day event (a guided walk, the "Did you
  know" facts of [21](#21-a-did-you-know-bubble-on-the-map-idea-8-october-2026)).
- **i-Tree estimates** ([7](#7-ecosystem-services--the-i-tree-question-in-progress-city-trees-done-8-october-2026)) for describing the trees' benefits.

The committee and the expenditure figures are for UVM to supply; this project
cannot.

## 24. ArbNet arboretum accreditation [open, 11 October 2026]

**Task.** Review what ArbNet asks for, and begin preparing the documents:
<https://arbnet.org/accreditation/>. ArbNet publishes a tool kit for
university and college arboreta (`Tool-Kit-University-College-Arboretum`,
November 2025, on arbnet.org).

**First, check UVM's status.** Nothing found so far says UVM holds ArbNet
accreditation; ArbNet's directory of accredited arboreta would say.

**How it works,** from ArbNet's pages on 11 October 2026: four levels, each
building on the last; a self-assessment, with no site visit; free; valid for
five years, then renewed. Public access can be limited to scheduled events or
appointments, and the collection must be documented, "preferably in a
database".

| Level | Labeled woody plants | Also needs |
|---|---|---|
| I | at least 25 species | an arboretum plan, a governing group, one or more employees or volunteers, some public access |
| II | at least 100 kinds | paid staff, enhanced public education, a documented collections policy |
| III | at least 500 taxa | a collections curator, substantial education, collaboration with other arboreta, tree science and conservation work |
| IV | not specified | scientists publishing research, collections managed for conservation |

**Where UVM might fit.** The map holds 112 kinds of woody plant, so Level II
is within reach on numbers, but ArbNet counts **labeled** plants: kinds with a
physical label on a tree. `npm run labels` prints QR labels; how many are on
trees today is the number to find out. Level I would need an arboretum plan,
a governing group and someone responsible, which overlap with Tree Campus
standards 1 and 2 ([23](#23-tree-campus-higher-education-recognition-open-11-october-2026)).

**What this project already has towards it:** the documented collection (the
inventory itself, in a database of a kind), public access through the map and
species pages, and printable labels. The plan, the governing group and the
collections policy are for UVM to write; the inventory can supply their facts.

## 25. Field-guide illustrations of each tree [open, 24 November 2026: owner to give further instructions]

The drawing of a tree at maturity on each species page (tree-drawing.mjs) is
generated in code and looks rough. The owner wants field-guide plates
instead: one per species, ink and watercolor on off-white paper, made with an
image generator (Nano Banana) from a prompt the owner has written, with
`{description}` filled from taxa.csv. A test plate of red maple looked right.

To do, once the owner gives the go-ahead and any further instructions: a
prompts file, one prompt per tree species in taxa.csv (about 250), then
placing the images on the species pages, scaled to each species' recorded
height and width beside the 6 ft person. Suggested changes to the prompt:
no lettering in the image (the page prints the name), the same framing every
time (trunk base at a fixed point, a fixed size) so the scaling works, and a
check that the generator's terms allow publishing. Each image needs checking
against the species' recorded crown shape before it goes up.

## 26. The American chestnuts by the athletic fields [open, 27 November 2026: ask who planted them]

The inventory has ten American chestnuts (`castanea-dentata`), all rated
good in the 2023–24 survey: nine in a tight group by the athletic fields
(UVM-4284 to 4287, 4303, 4304, 4336, 4338, 4340) and one on central campus
(UVM-4008, 1.8 in DBH in 2022). A tight group usually means a deliberate
planting. Chestnut blight reaches campus trees as it does wild ones; young
trees often stay clean for 10 to 20 years, until the bark thickens and
cracks, then a canker girdles the stem and the roots resprout.

To find out, from UVM's forestry program (Rubenstein School) or Physical
Plant: who planted the group and when; whether the trees are pure American
chestnut, a blight-resistance trial (the American Chestnut Foundation's
backcross trees, for example) or something else; and whether any show
cankers. Worth a look in the field too: Chinese chestnut, sometimes recorded
as American, has leaves downy beneath.

If it is a resistance trial, it is a story for the trees' records (`story`
in plants.csv) and a good stop for a tour. Record the planting year in
`planted_year` once known.

## 27. Over-specific places and hedged phrasing in ecosystem sections [partly done, 7 December 2026]

The owner read the redbud "Forest structure" paragraph and objected to two
habits: examples tied to one place that add nothing for a general reader ("as
under old-field shortleaf pine in North Carolina", "in eastern Kansas it
arrives 10 to 30 years after fires stop"), and vague hedges such as "one idea
is that". Redbud is fixed (6 December). The rule is now in
`scripts/ecology-tools/rules.md` for new sections; the sections already
written have not been checked.

To do: search `data/ecology.csv` for the pattern, roughly "in [state or
country]" and "near [place]" used for a single study site, "one idea",
"it has been suggested", "may", "appears to", "some think", and rewrite or
cut each. Keep a place where it is the finding (a named study whose result is
the point, a species that grows in one region). Where a source only
hypothesizes, say so by naming the source ("The Forest Service suggests ...")
or drop the sentence; do not trade a vague hedge for a false certainty.
Rebuild and run the tests afterwards.

Progress, 7 December: about 20 older rows were re-opened against their own
sources. Hedges were attributed to the source ("the authors judged", "the
Forest Service review says"), stated plainly where the source does, or cut
where the source did not bear them out (Heptacodium's "largest population",
Callery pear's "likely pollinators", rowan's "boom-and-bust" clause, spruce
long-eared owl roosting). Second pass, same day: every ecology sentence with "probably", "likely",
"seems to", "is thought" and no named source was checked (22 sentences);
11 were attributed to FEIS, Silvics, Illinois Wildflowers or the RBGE site,
and unsupported ones in Japanese barberry and alder were replaced or cut.
The place scan found about 126 sentences with a state or region; nearly all
are the finding of a named study or a regional range, and three Illinois
Wildflowers lists (fox squirrel, persimmon, Virginia creeper) lost the place.
Third pass: the 37 plain "may" sentences with no named source were checked
against their sources. Eight were attributed or cut (balsam fir moose energy,
black cherry ants, sassafras allelopathy, horse chestnut seed dispersers,
Japanese barberry turkeys, Japanese spirea, Green Giant seedling browsing,
barberry nitrate). The rest are ordinary conditional statements (fire,
floods, seed carriers) and were left. Still to do: the Gymnocladus Ontario clones claim, whose
Canadian sources do not open from cloud sessions. Rows whose sources do not
open from cloud sessions (Morton, Missouri Botanical Garden, J-STAGE, some
DOIs) could not be re-confirmed and were left as written.

## Finished

## 1. Rename `memorial`, add `dedication_label` [done, 11 September 2026]


**Ask.** `plants.csv`'s `memorial` column should cover gift, dedicated and
memorial trees generally, marked `yes` or blank. A second column holds the note
— "in memory of John Dewey", "A gift from the class of 1985", "Dedicated to xyz".

**Built.** `memorial` became a single `dedication_label` column. A tree is a
gift, memorial or dedicated one exactly when somebody has written down what its
plaque says.

It shipped first as a flag *plus* a label, on my recommendation. You pushed
back, and you were right: I had already made the label imply the flag, so the
flag's only unique contribution was one rare, temporary state — and it cost a
constant, a validation rule, a consistency warning, boolean coercion across
four spellings, and five tests. Two columns that must agree are where a
hand-edited CSV drifts. The rare state is better said in the label itself:
*"Gift of the class of 19??, rest illegible"* says what was seen and why.

What the simplification costs: a source with a yes/no `memorial` column, mapped
onto this one, would put "Yes" on a public record as plaque wording. Both the
build and the importer refuse a label that is only a boolean word.

Searching the map by plaque wording works: "John Dewey" finds the linden.

## 2. Dedication in the survey app [done, 12 September 2026]


**Ask.** The surveyor should be able to tick that a tree is a gift/memorial/
dedicated tree and write a note about it.

**Built.** A *This tree has a plaque* tickbox reveals a field for what it says,
using the same show-on-demand pattern as the species-mismatch flag, so the form
does not grow for the 95% of trees with no plaque. It prompts for a
transcription rather than a summary: transcription is a reliable field task and
summarising is not.

The tickbox is pure UI state and is never stored — with one column, a tree is
dedicated exactly when the wording is filled in. That makes two behaviours
necessary rather than optional:

- **Ticked with an empty field refuses to save.** It would record nothing at
  all, and the surveyor's finding would vanish between the phone and the CSV.
  The message says so and suggests what to type instead.
- **Unticking clears the field**, so wording typed and then dismissed cannot
  leak into the export.

The saved list marks a tree carrying a plaque, so it is visible without opening
the record.

## 3. `geolocation_notes`, right of `lng` [done, 11 September 2026]


**Ask.** Rename the `notes` column and move it to the right of `lng`. (You
chose `geolocation_notes` over my suggested `coordinates_notes`.)

**Built.** Because to-do 11 had already moved `notes` onto `observations.csv`,
this was an *add* rather than a rename: `plants.csv` gains
`geolocation_notes` immediately after `lng`, and the six existing remarks —
all positional — moved into it.

The split I flagged when recording this is now real. The field app writes both
columns from one form: GPS accuracy and whether the pin was moved go to
`geolocation_notes`, and everything the surveyor typed or flagged goes to the
observation's `notes`. So "leaning badly" and "GPS ±3 m" no longer share a
column.

`geolocation_notes` is not shipped to the browser at all, which settles the
first half of to-do 6 for free: "Position set by pin on imagery" no longer
appears on the public record, because it never reaches it.

## 4. A "fun fact" column [done, 12 September 2026]


**Ask.** Either in `taxa.csv` (generic to the species) or in `plants.csv`
(specific to the tree). Still deciding.

**Built.** Both, because they are two different things — which is what made the
choice feel hard.

- `taxa.csv` gets **`fun_fact`**: one line about the species, written once and
  shown on every one of that species on campus. All 257 are filled in.
- `plants.csv` gets **`story`**: one line about an individual tree. Blank
  everywhere today, deliberately — a story about a specific UVM tree needs
  someone who can vouch for it, and inventing one would be exactly what the
  source rule forbids.

The source rule is written down in `docs/DATA-MODEL.md`, because no validator
can check whether a fact is true. A fun fact is horticultural or historical and
checkable; a story needs a person or a record behind it; and blank is a
perfectly good answer. `npm run data` polices the one thing a machine can — a
240-character cap, so neither column becomes a second description.

**On accuracy.** All 257 facts were authored here. Seven were spot-checked
against published sources and two needed correcting — the Hiroshima ginkgos are
a kilometre or two from the blast, not within a mile, and the Tidal Basin story
belonged to the Yoshino cherry rather than to Japanese flowering cherry. That is
worse than the roughly one-in-six measured on the horticultural columns, and it
is the expected direction: facts carrying dates and numbers are easier to get
slightly wrong. Worth a read-through by someone who knows the subject before
this goes public.

## 5. Species autocomplete in the survey app [done, 11 September 2026]


**Ask.** Typing a few digits of a tag auto-populates; typing a species name does
not. It should, from `taxa.csv`, for the many trees with no tag.

**Built.** The species box suggests from `taxa.csv` as you type and records the
`taxon_id`, not just the text — so the importer has nothing left to resolve.
Both names search, part-words match ("sug map" finds sugar maple), aliases are
searchable, and equally good matches are ranked by how many of that species are
already mapped. Free text still saves and is flagged in the notes.

Two things worth knowing, both found by driving the real app rather than by
reasoning about it:

- Typing a species' **full correct name** without tapping a suggestion counts
  as picked. The first version told you *Metasequoia glyptostroboides* was not
  on the list, when it is.
- A name **two taxa share** is not a match. "Swedish whitebeam" is both
  *Sorbus intermedia* and *Sorbus hybrida*, and only the surveyor can say
  which, so the app asks instead of choosing.

The list is `public/field/species.json`, ~38 kB, cached on the device for
offline use, and versioned so a phone picks up a new one rather than serving
its first copy forever.

## 6. Finalise the detail panel [done, 18 September 2026]


**Ask.** The look was right; the contents needed deciding. Specifically:
"position set by pin on imagery" should not appear, and the contact address
needed to be real.

**The address.** `campustrees@uvm.edu`, deliberately not `arboretum@`: a UVM
arboretum has not been discussed or approved, so the map should not assert the
name anywhere a reader can see it. Three other places carried the word and were
changed with it — the mailto subject line (which arrived in a reader's inbox as
"Arboretum record UVM-0493", and is now derived from `siteName` so the two
cannot drift apart), the Export CSV filename, and the survey app's browser tab.

The address is a **placeholder and does not yet receive mail**. A visitor who
writes in gets a bounce rather than silence, but the correction is lost either
way. Worth revisiting when a real mailbox exists — it is one line in
`data/config.json`.

**Still open, deliberately:** `config.json`'s `publicUrl` is
`https://uvm.edu/arboretum`. That is what QR codes encode and what gets stamped
into metal labels, so it asserts the same unapproved name somewhere far more
permanent than a page string — and it does not resolve. The honest placeholder
would be the GitHub Pages URL, which works today.

**The panel.** The positioning line went with to-do 3. The rest:

- **"This specimen" reordered** around what someone standing under the tree
  actually wonders: Location, Condition, Planted (with age), then the
  measurements, then Last surveyed and Coordinates as provenance. Measurements
  used to sit above condition and age despite almost no tree having any.
- **Coordinates stay**, last, at six decimals.
- **"On campus: N mapped plants" stays**, and the button below it shrank from
  "See all N Littleleaf linden" to **"Show all"** — the row above already says
  what and how many.
- **Notes came off**, and not only off the panel: an observation's `notes` is
  now internal, absent from `plants.json` entirely and dropped as a column from
  the map's Export CSV. Not sending it is a stronger guarantee than filtering
  it, and a downloaded file travels further than a panel row does.

## 8. Matching surveyed trees to untagged mapped trees [done, 21 September 2026]


**Ask.** Once the sustainability office data is in, many mapped trees will have
no tag. A surveyor standing in front of a tree needs to match it to one of them.

**Built.** Leave the tag box empty and, once there is a fix, the survey app
lists the mapped trees within 25 m — nearest first, as "3 m northeast" with the
species. Tap one and the record becomes a visit to that tree rather than a new
accession; the species is seeded from the map's record to confirm or correct.

`public/field/trees.json` carries the mapped trees to the phone, cached for
offline use and versioned, exactly as the species list is.

The three things the note said this had to get right:

- **"None of these — it is a new tree"** is a button, not a fallthrough.
- **Claims are provisional until import.** Two surveyors claiming the same tree
  on the same day collide on the `(plant_id, surveyed_on)` rule that came out of
  to-do 11 — verified, and it needed no new code.
- **Metres and a compass point**, not a map pin.

Two departures from the recorded suggestion, both deliberate:

- **All nearby trees are offered, not only the unsurveyed ones.** Filtering by
  survey state would have made re-surveying an untagged tree impossible, since
  proximity is the only way to find one. Surveyed trees are offered and labelled.
- **A claim does not move the tree.** The export carries the position the map
  already has, and leaves `geolocation_notes` blank so the existing one
  survives. Standing three metres away is not evidence about where a tree is,
  and without this every claim would quietly drag a curated position onto a
  footpath — once per visit, invisibly. Dragging the pin onto the crown is the
  deliberate act that says the map is wrong, and then the surveyor wins.

**Worth knowing:** with six mapped trees this is hard to exercise for real. It
comes into its own with the ArcGIS import, which is what it was built for.
It still wants a genuine test on campus before it is trusted.

## 11. Updating the data over time [done, 11 September 2026]


**Ask.** The system handles a one-time inventory well. It needs to support an
inventory in 2026, an update in 2028, and keeping the history.

**Built.** `plants.csv` now holds identity only — what a tree is and where it
stands. Every measurement moved to `data/observations.csv`, one row per plant
per visit, append-only. The map shows each plant's most recent observation, so
nothing about it looks different; the detail panel grows a **Survey history**
section once a plant has been visited twice, with a line saying how much the
trunk grew between the first and last measured visit.

The importer no longer overwrites anything measured: a re-survey appends an
observation, and only a correction to the tree's *identity* touches
`plants.csv`. Re-importing the same export is refused, because the tree already
has an observation on that date.

Two things fell out of it worth knowing:

- A plant with **no observations at all** is now a valid, normal record — a
  tree somebody plotted but nobody has surveyed. That is most of what the
  ArcGIS import will hand us, and it would have needed inventing otherwise.
- Removal is a final observation with `status: removed`, not an edit. The
  tree's whole life stays readable, which is what makes a "trees we have lost"
  view possible later.

Still open, deliberately: `status` is derived from the latest observation
rather than cached on `plants.csv`. Deriving cannot drift; caching would make
"show me the removed trees" a one-file lookup. Worth revisiting only if that
query gets slow, which at 2,061 rows it will not.

## 12. Burlington's street trees, inside the campus boundary [done, 22 September 2026]


**Ask.** Take the Burlington tree inventory, keep the trees that fall inside the
campus boundary, and show them on the map — **off by default**, behind a filter
checkbox. They are not part of the UVM inventory and must stay visibly separate,
but being able to look up the trees along Main Street or College Street is worth
having. Any species not already in `taxa.csv` would need adding.

**On the name.** Of your two, *City Trees* beats *BTV Trees* — BTV is the
airport code and locals' shorthand, and half this map's audience is a visiting
parent who has never seen it. But I would go further and call it **Burlington
street trees**: it says both whose they are and what they are. These are
right-of-way trees, which is precisely why they line Main and College, and
"street trees" tells a visitor why the campus lawns are empty of them.

**Keep them in their own file.** `data/city-trees.csv`, merged into
`plants.json` at build time with a `source` field, rather than rows in
`plants.csv`. Two independent reasons land on the same structure:

- `plants.csv` means *the UVM collection*. Accession numbers, QR labels and the
  survey workflow all assume it. `npm run labels` must never print a label for a
  tree the university does not own, and `npm run import` must never renumber
  one. A separate file makes that impossible rather than merely discouraged.
- The licence points the same way (below).

They should still be real `Plant` objects in the runtime dataset, though —
search, the detail panel, deep links and clustering all work on those, and
looking up a Main Street tree *is* the feature. What changes is that they
default to hidden, draw differently, and carry no accession.

**Numbering.** Keep Burlington's own id with a prefix — `BTV-12345` — never a
`UVM-` number. A UVM accession implies UVM stewardship and a QR label on the
trunk, and once issued it is permanent.

**Licence — check before building.** The Burlington-area inventories in UVM's
FEMC archive are **CC BY-SA 4.0**, not public domain. Attribution is easy and we
would want to credit them anyway. ShareAlike is the part to think about: it
requires derivative works to carry the same licence, and how far that reaches
into a combined dataset is genuinely murky for data-plus-software. Keeping the
city data in its own file, attributed, with its licence recorded next to it, is
the structure least likely to create a problem — which is the same structure the
editorial argument already wanted. Worth confirming which source the CSV came
from (the FEMC archive and Burlington's own BTVstat / Navigate Burlington portal
may carry different terms) and asking whoever at UVM handles licensing.

**Clipping.** The machinery exists: `campusAt()` in `scripts/lib/geo.mjs` is the
same point-in-polygon test `npm run areas` uses. One caveat that matters here —
a right-of-way tree sits in the strip between the pavement and the kerb, and
whether that is inside the traced boundary depends on whether the boundary was
traced to the property line or the street centreline. **The trees you most want
are exactly the ones most likely to fall just outside.** Expect to clip to the
boundary *plus a buffer* of a few metres, and to eyeball the result along Main
Street before trusting it.

**Species coverage is measurable before committing.** `npm run check:species`
already reports resolution against `taxa.csv` for any CSV. Run it on the clipped
subset first. Two things known from the full city file: the best-resolving
column is `botanic`, not `species` (which holds things like `ash,gr patmore`),
and over a thousand rows are `Malus spp` — genus-level, which resolves to
`malus-sp` and should stay genus-level rather than being guessed at. The clipped
subset should score better than the whole city did, since street trees near
campus are the common ones.

**Make the separation visible, not just structural.** A city tree on the map
must not look like a UVM tree — a different marker (hollow rather than filled
reads well at a glance), and a detail panel that says plainly it is a City of
Burlington street tree, outside the UVM collection, with no accession and no QR.

**Watch the counts.** `taxa[].count` drives "N mapped plants" on every record
and the unreferenced-taxa warning in the build. Decide whether city trees count
toward it — I would say no by default — or the map will quietly start
overstating the size of the university's collection.

**Record the snapshot.** Burlington's inventory has its own survey dates and
will drift from ours. Note where the file came from and when it was downloaded,
and expect to refresh it rather than maintain it.

**Cost.** Medium. The clip, the merge and the filter are each small and the
species check is a script that exists. The work is in the decisions above and in
verifying the clip along the streets you actually care about.

**Built.** 337 of Burlington's 14,429 street trees stand inside the campus
boundary — Main St (155), South Prospect (58), South Williams (49), Colchester
Ave (46), East Ave, College St, Summit St. On the map behind **Show Burlington
street trees**, off by default, in Burlington's flag blue with white edges
against UVM's green and gold. `?city=1` shares the view. Full write-up in
[CITY-TREES.md](CITY-TREES.md).

The separation went further than a `source` field, and is better for it. City
trees live in `data/city-trees.csv` with `BTV-` ids and travel to the browser as
their own array, so the map still reports **2,052 plants** with the layer on and
`npm run labels` could not print a label for a city tree if it tried. The
prediction in the ask — that two independent reasons would land on the same
structure — held.

Three things that were not obvious going in:

- **The positions are not in degrees.** Burlington publishes NAD83 / Vermont
  State Plane in *US survey feet*, and there is no projection library here. The
  inverse Transverse Mercator is written out in `scripts/lib/vtsp.mjs` and
  checked at the projection origin, against 68 rows that carry metres as well as
  feet (67 agree to a centimetre), and against the street names the clip lands
  on. Using the international foot instead would have put every tree 4 m out.
- **63 of the 398 records inside the boundary are not trees** — stumps,
  removals and vacant planting sites. The `site_typ` codes are undocumented, so
  only `T` is imported and the reading is written down where somebody can
  correct it.
- **Species needed nothing.** 337 of 337 resolved, because the alias table was
  built against this file months ago. The one genuine surprise was how much the
  earlier groundwork paid off.

**And a windfall:** every one of the 337 carries a trunk diameter, which is more
than the university's own 2,052 records manage. That does not unblock #7 — city
trees are not UVM's to report ecosystem services for — but it does mean the
mechanism could be built and tested against real measurements before UVM has
any.

## 16. The full 2014 download [answered, 22 September 2026]


Checked. **There is nothing in it that solves anything**, and the hope that
there might be is now closed rather than left hanging.

The archive download has eleven columns:

```
Tree, Common_Name, Genus, Species, Botanical, DBH, Age_Class,
Height, Condition, Tree_Care_Priority, Notes
```

**No coordinates.** The reasoning that there might be — a storm-risk
assessment needs to know what a tree could fall on — was sound and wrong. The
survey identified risk by tag number and left locating the trees to whoever
held the tags.

**The six columns published here are byte-for-byte identical to the source**
on all 2,502 rows. Zero differences, zero rows missing either way. Whoever
reduced this file did it faithfully.

**Three columns are genuinely new**, and the case for each is weak to fair:

- `Height` — **Small / Medium / Large**, not a measurement. DBH already says
  size, and says it better. i-Tree ([#7](#7-ecosystem-services--the-i-tree-question-in-progress-city-trees-done-8-october-2026))
  needs a number, so this does not unblock it.
- `Notes` — free text on **48 of 2,502 trees**. Real arborist observations:
  *recent construction*, *soil erosion*, *stump sprout*, *dead stem*,
  *sapsucker damage*, *verify*. Small, and genuinely interesting on those 48.
- `Tree_Care_Priority` — **1, 2 or 3 on 1,492 trees**; N/A on the rest. The
  strongest of the three and the only one worth arguing about. A professional
  care ranking speaks directly to a facilities audience. Against it: it is
  twelve years stale, and a 2014 priority-1 tree has since been dealt with,
  or has come down.

`Genus` and `Species` are just `Botanical` split in two.

**Left unimported, for now.** The original reduction excluded `Notes` and the
care ratings as *"not worth putting on a public URL"*, and that reasoning still
holds for the file the field app serves. It would not preclude keeping them in
a non-published file — but nothing currently needs them, and importing data
because it exists is how a schema fills up with columns nobody reads.

**If that changes**, the argument to revisit is `Tree_Care_Priority`, and the
question to answer first is whether a 2014 care ranking is a useful thing to
show or a misleading one.

## Also outstanding (not code)

Things that need a person rather than a commit.

- **Tag 762** needs an in-person check: 13 m position disagreement and a species
  conflict (recorded *Quercus michauxii*; ArcGIS says swamp white oak). The
  import records this on the tree's 2023 observation, so it is in the data
  rather than only in this list.
- **15 more tags need an in-person check** — 8 numbers found on two different
  trees, 7 the surveyor could not read (`1818 or 1942`). `grep 'TAG ' data/observations.csv`
  lists them.
- **10 ArcGIS records did not import** — 8 need identifying, 2 need a position.
- **Botanist review** of the authored descriptions and traits in `taxa.csv`.
  169 species had their description or fun fact rewritten on 25–26 September
  2026; [SPECIES-TEXT-REVIEW.md](SPECIES-TEXT-REVIEW.md) lists the claims to
  check first and every species to read.
- **UVM V mark** — the official mark is in place since 27 September 2026
  (`public/uvm-mark.png`, from UVM's own social-media avatar, cropped to its
  circle). UVM Communications may still prefer a particular web file or want
  to approve the use; worth mentioning in the ETS conversation.
- **ETS request** for `arboretum.uvm.edu/explorer/`.
- **UVM-0100, the dawn redwood on the Green**, has a planting story to add
  to its record. The story is waiting on the planting year and the planter's
  permission to be named. The tree is thought to be about 30 years old, despite
  its 40″ trunk in 2014. It has been stressed by dry summers since the Green's
  irrigation was removed, and a field-app visit should record that.

Three conversations are yours to have when you want them, and are listed here
so they are not forgotten rather than because anything is waiting on them:
UVM licensing, about whether the attribution is sufficient before the map goes
on a university domain; grounds, about re-tagging ([13](#13-re-tagging-what-happens-when-a-tree-gets-a-new-number-open-ask-grounds)); and UVM's
Spatial Analysis Laboratory, about leaf-on orthoimagery ([17](#17-sharper-satellite-imagery-dormant-revisit-from-the-field)), which is
only worth asking if z20 disappoints in the field. The LiDAR question went to
SAL on 7 October 2026 ([20](#20-lidar-from-the-spatial-analysis-laboratory-in-progress-crown-peaks-in-positions-7-october-2026)); the imagery question
could ride along on the reply.
