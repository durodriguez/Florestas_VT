# To-do

The one list of open work. Each item says what is left and why it is
waiting, and links to the doc with the details. **Delete an item when it is
done**; git history keeps it. Numbers are kept from the older list, because
other docs refer to them ("to-do #7"). The older, longer list, with every
finished item and the full reasoning behind each open one, is this file as of
commit `0c6e420`.

## Settled

- **The 2023–24 ArcGIS layer is the map's spine** (25 September 2026). It is
  corrected in place through the survey app, not replaced by a fresh
  inventory. The 2014 file is a reference to compare against and autofill
  from ([ARCGIS-IMPORT.md](ARCGIS-IMPORT.md)).
- **No China range maps and no ginkgo map** (November 2026): range maps come
  only from public data ([SPECIES-PAGES.md](SPECIES-PAGES.md), East Asian
  ranges).
- **Accessions never change; tags may.** `plant_id` is permanent (URLs, QR
  codes); the number on the trunk is its own `tag` column
  ([DATA-MODEL.md](DATA-MODEL.md)).

## Decisions for the owner

From the November 2026 assessment, still open.

1. **The UVM launch:** the final web address (before any labels are printed),
   the contact email, and the ETS request (`arboretum.uvm.edu/explorer/`).
   Raise in the same conversation: UVM licensing on whether the attribution
   is enough, and whether UVM Communications approves the V mark
   (`public/uvm-mark.png`, in place since 27 September 2026).
2. **Who checks the species text.** The descriptions and fun facts rewritten
   in September 2026 were written from general knowledge. A botanist could
   start with [SPECIES-TEXT-REVIEW.md](SPECIES-TEXT-REVIEW.md).
3. **Who updates the site after you:** whether to switch on the review inbox
   (#22), and who at UVM would approve survey files.
4. **The steward console:** public but unlinked (as now, `noindex`), or behind
   a login ([STEWARD.md](STEWARD.md)).
5. **Photos:** keep linking to Wikimedia and iNaturalist, or host them with
   the site and accept a larger repository (#10).
6. **A survey crew:** whether to build the basic field app (#18) and recruit
   students or a class for a measuring push, and when.
7. **Illustrations:** go-ahead, or not, for the field-guide plates (#25).
8. **Other campuses:** whether to split the species library (pages, facts,
   ranges, photos) into its own shared project, with each campus a small
   folder of its own trees, areas, tours and settings; and which campus to
   try second.
9. **Scope:** whether to pause new tools for a while and put the effort into
   data and polish.

## Ask someone at UVM

- **#13 Grounds, on tags.** Tree 105 was found wearing a new tag, 3497; the
  ash mapped as UVM-3326 wears 3849, which the 2023–24 survey gave to a Norway
  spruce 233 m away. The data can now hold whatever Grounds says (the `tag`
  column; the survey app flags a tag mapped more than 50 m away). Questions:
  who issues tag numbers and where the list is; can one number reach two
  trees; what range they issue (this project mints accessions from UVM-4001
  for untagged trees, assuming no real tag is that high); whether a
  replacement comes from a fresh sequence; whether old-to-new numbers are
  recorded; and whether they would tell us when they re-tag. Before asking,
  check whether the spruce UVM-3849 also wears 3849.
- **#26 Forestry (Rubenstein School) or Physical Plant, on the American
  chestnuts.** Nine in a tight group by the athletic fields (UVM-4284 to 4287,
  4303, 4304, 4336, 4338, 4340) and one on central campus (UVM-4008). Who
  planted them and when; pure American chestnut, a blight-resistance trial or
  something else. If a trial, it is a story for their records and a tour stop.
- **#20 The Spatial Analysis Laboratory.** Whether their tree centroids
  (*Tree Centroids Derived from LiDAR for Burlington, VT, 2023*) may be
  published, or used to derive published positions; and, only if the z20
  imagery disappoints in the field, whether they have leaf-on orthoimagery
  (#17). Details in [LIDAR.md](LIDAR.md) and [POSITIONS.md](POSITIONS.md).
- **#23 Tree Campus Higher Education.** UVM was recognized as a Tree Campus
  USA in 2013; ask Grounds or the Office of Sustainability whether it is still
  renewed before drafting anything. The five standards: an advisory
  committee, a tree care plan, annual tree-care spending, an Arbor Day
  observance, a student service-learning project. The inventory, the survey
  app and the map support the plan, the project and the observance
  (<https://www.arborday.org/our-work/tree-campus-higher-education>).
- **#24 ArbNet accreditation.** Check ArbNet's directory for UVM first. Level
  I needs 25 labeled woody species plus a plan, a governing group and someone
  responsible; Level II, 100 labeled kinds, paid staff and a collections
  policy. The map holds 112 kinds of woody plant, but ArbNet counts plants
  with a physical label: find out how many are labeled today
  (<https://arbnet.org/accreditation/>).
- **UVM-0100, the dawn redwood on the Green:** its planting story waits on the
  planting year and the planter's permission to be named.

## Fieldwork

- **Walk the *Native or not* tour once** and fix any stop that is wrong. It
  went on the map on 24 November 2026 without being walked. Check that each
  "what to compare" note holds on the actual tree, that the young dogwoods
  (stop 5) are worth a stop, and that two spruce pairs (stops 3 and 6) are
  not one too many.
- **#19 The Redstone white pine grove** is mapped in the wrong places: tags
  found up to 41 m from their points, and a column of points on the parking
  lot. Correct it in `/positions/` ([POSITIONS.md](POSITIONS.md)), starting
  with the points on the asphalt, and walk what the imagery cannot settle. Do
  not shift the grove in bulk: the errors run in different directions.
- **Single trees and records** ([ARCGIS-IMPORT.md](ARCGIS-IMPORT.md), "Still
  to do"): tag 762 (a 13 m position and a species conflict); 15 flagged tags,
  8 on two trees and 7 unreadable (`grep 'TAG ' data/observations.csv`); 10
  ArcGIS records not imported (8 to identify, 2 to place); 20 `Cedar` records
  resolved to *Thuja* on an assumption.
- **#14 165 trees the two inventories disagree about**
  ([INVENTORY-CROSSCHECK.md](INVENTORY-CROSSCHECK.md)). Ninety are sixteen
  repeated pairs in runs of consecutive tags, so one tree settles a run. Start
  with the big trees, such as UVM-2553 and UVM-1679. Nothing changes in bulk
  from a desk; findings come back through the field app.
- **Trunk diameters** for i-Tree (#7): record DBH on every visit.
- **The GNSS receiver** ([GNSS-RECEIVER.md](GNSS-RECEIVER.md), "Not yet
  checked"): whether the R1 sends its readings without being told to, and in
  which datum.
- **The chestnuts** (#26): look for cankers, and check none is a Chinese
  chestnut (leaves downy beneath).
- **The dawn redwood UVM-0100:** a field-app visit should record its
  drought stress since the Green's irrigation was removed.

## Build

- **#7 i-Tree benefits for UVM's own trees.** Done for the city's 364 street
  trees ([ITREE.md](ITREE.md)). For UVM's trees it is blocked on trunk
  diameters measured since 2014: none has one. Once a real share do, export,
  run and import as for the city trees, and show benefits only on measured
  trees, with a total that says how many it covers. **Clear it with Grounds
  first:** i-Tree treats data run through it as public domain.
- **#18 A basic tier of the survey app** for a student crew: the same app with
  a mode (`/field/?mode=basic`), without "No tag" and without marking a tree
  removed or not found. Design first the escape hatch for a tree the crew
  cannot resolve (unreadable or no tag): a record with a note, photo and
  position that the importer reports rather than writes. Try the importer on
  several overlapping exports before the crew goes out.
- **#22 Upload and review, for updating the map without a programmer.** A
  script (`npm run inbox`) that runs the importer on files uploaded to
  `inbox/` and writes a plain-words summary, and a job that opens a review
  with it, for a named person at UVM to merge. Ask ETS first whether the
  repository should move to UVM GitLab or a UVM-owned GitHub organization.
- **#21 A "Did you know…?" card on the map:** facts counted from the data at
  build time ("27 ginkgos on campus") and drawn from the checked facts, shown
  once on a first visit, never over a QR-label arrival, closable from the
  keyboard.
- **A third tour, and a seasonal one** (spring bloom, fall color): the season
  data already says what is worth seeing each month. Athletic Campus has an
  English oak (UVM-1672) two metres from a white oak (UVM-1673), if a second
  comparison walk is wanted.
- **A "most wanted photos" list on the site**, asking visitors to post to
  iNaturalist, built from [PHOTO-GAPS.md](PHOTO-GAPS.md).
- **#9 A campus label beside the accession** (`CTR`, `RST`, `ATH` and so on),
  generated from the campus areas and shown, never used as the key.
- **#25 Field-guide plates**, waiting on the owner's go-ahead: one image per
  species, ink and watercolor, from the owner's prompt with `{description}`
  from `taxa.csv`, placed on the species pages at recorded size beside the
  6 ft figure. Suggested: no lettering, fixed framing, a check that the
  generator's terms allow publishing, and each image checked against the
  recorded crown shape.
- **#20 LiDAR:** compare crown peaks and SAL's crowns against the imagery for
  patterns before automating anything ([LIDAR.md](LIDAR.md)).
- **#17 Small helps for placing pins:** cache campus tiles for offline use in
  the survey app (about 88 MB at z18–19), and a crosshair with a live
  coordinate.

## Species pages

- **Ecosystem connections photos:** work down
  [ECOSYSTEM-PHOTOS-QUEUE.md](ECOSYSTEM-PHOTOS-QUEUE.md).
- **Know it by photos and notes:** the pages short of four tiles or notes are
  counted in [SPECIES-PROGRESS.md](SPECIES-PROGRESS.md); the photos being
  looked for, and those to replace, are in [PHOTO-GAPS.md](PHOTO-GAPS.md).
  Also: blue ash's flower and fruit tiles, Purple Robe locust's pods and Tom
  Thumb cotoneaster's fruit have no photo of their own (the build warns; Tom
  Thumb seldom fruits, so its tile shows creeping cotoneaster's berries,
  marked as the species', and it still wants a fall-color photo, which no
  open source had in December 2026); oak catkin photos are rare, so try
  each species' Commons category page rather than a search; the 460 Commons
  photos were never checked for hands and props; and swaps worth making as
  photos turn up (bitternut hickory's sulfur-yellow buds, Osage orange's
  thorns, balsam poplar's sticky buds, Hinoki cypress's white Y marks).
- **Page text that disagrees with the sources**, found while writing the
  ecosystem sections and not yet changed:
  - highbush blueberry: a fact says its leaves feed brown elfin caterpillars;
    the sources found name other heath-family hosts;
  - bitternut hickory: "too bitter for anything but squirrels" (FEIS, Silvics
    and Illinois Wildflowers say wildlife make little use of them, and none
    single out squirrels);
  - pignut hickory: "usually bitter" (FEIS calls them highly palatable, UF/IFAS
    bitter);
  - Virginia creeper: a fact says the berries are "harmless to birds",
    unchecked;
  - red mulberry: scarce "because it interbreeds" with white mulberry (Silvics
    and FEIS say possibly a bacterial disease);
  - chinkapin oak: acorns with "far less tannin than most", unverified;
  - Christmas fern: a fact says deer browse it only lightly (three sources say
    mainly in hard winters, and overpopulated herds now graze it).

## Parked

Not being worked on, and why; reopen only with a reason.

- **#15 The 1,552 2014 tags not on the map** ([TAG-COVERAGE.md](TAG-COVERAGE.md)).
  Walking them was dropped on 25 September 2026: the answer would be
  interesting and would change nothing. One ask stays open: any ArcGIS field
  the import does not read.
- **#17 Sharper imagery.** z20 is the most Esri publishes; Google's imagery is
  off the table on licensing. Revisit only if placing pins still feels
  imprecise in the field.
- **#10 Where survey photos live.** The field app already resizes on capture,
  and `photoBaseUrl` in `data/config.json` can point anywhere. What is left is
  a public UVM web folder, which is the ETS conversation (decision 5).
- **Bigger ideas from the assessment:** a "new campus" starter (a settings
  file and an importer for a plain spreadsheet), a way for alumni and staff to
  send a tree's story, an accessibility and language check, and simple,
  privacy-friendly visit counts.
