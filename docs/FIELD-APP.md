# The field survey app

An installable web app at **`/field/`** on the same site as the map. It records
one tree at a time — which tree, species, position, measurements, photo — stores
everything on the phone, and exports a CSV that `npm run import` reads.

There is no server and no account. Nothing leaves the device until you export.

## Installing it

Open `<your site>/field/` in Chrome on Android, then **⋮ → Add to Home screen**.
It then launches full-screen like any other app and works with no signal.

Load it once on wifi before going out: that first load is what caches both the
app and the 2014 tree list for offline use.

## Using it

The app opens on one question — **what are you recording?** — with a map
underneath of every mapped tree within 40 m of you. The map is there so the
answer is something you can see rather than guess: if the tree in front of you
has a dot, it is already mapped, and tapping the dot opens it for an update. If
it has none, it is a new tree. (Positions on the map and from the phone are
both a few metres out, so in a tight group look at the crowns, not only the
dots. On a tagged tree, typing the tag settles it.)

It used to start with the metal tag, which made sense while the work ran off
the 2014 inventory. Now the map comes from the 2023–24 inventory, so most
visits are to a tree already on it, and the first question is *which one*.

### Where to go next: a route to trees that need a visit

Under the map on the opening screen, **Plan a route to trees that need a
visit** lists the nearest trees still missing what you tick: a trunk size, a
photo, or a species (trees named only to genus, such as "Crabapple" or "Elm").
Up to 12 trees within 500 m, in walking order, each the closest one left, with
the distance from the one before. They are drawn on the map as gold numbered
stops. Tap a stop, on the map or in the list, to update that tree.

The route is planned from where you stand when you open it, when you change
what to look for, and each time you save. A tree saved on this phone drops off,
so the list shrinks as you work; **Plan again from here** starts over from
where you are now. What you tick is remembered on the phone. Below the list, a
line says how much of the campus you are on has a trunk size. It counts the
published map, so it moves when your visits are imported, not as you save.

Removed and not-found trees never appear on a route.

### Update a mapped tree

1. **Which tree.** Type the number on its metal tag (or its UVM number from the
   map), or pick it from **Mapped trees near you** — the list or the coloured
   dots. Nothing else appears until a tree is picked. A typed number is looked up
   once you stop typing (or press Enter), not digit by digit: most short
   numbers are tags too, and "620" used to pick tree 62 on the way — and close
   the phone's keyboard while doing it.
2. **Is the tree there?** Still here, Gone, or Nothing here — see
   [below](#recording-a-tree-that-is-not-there).
3. **Species**, filled in from the map. Change it only if the record is wrong;
   the app notices the correction by itself.
4. **Dedication.** A plaque on record is filled in, to check against the
   plaque; a tree without one can be given one. The app cannot *remove* a
   dedication on record — a blank is read as "no change" — so say so in the
   notes if a plaque has gone.
5. Photo, measurements and condition, notes. Save.

**A typed tag whose tree is mapped more than 50 m away is not taken on
trust.** The app stops and says so, because that is far more often a tag on a
different tree than the record says than a tree mapped 50 m out — tag 3849 was
found on an ash whose record says 3326, and on file 3849 is a spruce 233 m
off. Two ways on: **Pick the tree in front of me** offers the trees around you
and carries the reading to whichever you pick; **It is UVM-… — the map has it
in the wrong place** takes the far record and puts the pin on you to correct
its position.

**A tree picked from the map asks what its tag reads.** The **Tag on the
trunk** box on the picked tree's card takes the number on the metal, if there
is one. Agreement is noted on screen and nothing more. A different number, or a
tag on a tree the map has none for, goes in the export as a `TAG MISMATCH` or
`TAG ON TRUNK` note, which `npm run import` lists for review.

One case is acted on: a `TAG ON TRUNK` reading on a tree whose number is from
the untagged block (`UVM-4001` and up). If no other tree wears that tag and its
number is free, the importer renumbers the tree to it (`UVM-4521` wearing 2805
becomes `UVM-2805`), as the grounds crew numbers trees. The dry run lists each
one. Its earlier visits move with it, and old links still find it; see
[renumbered.csv](DATA-MODEL.md#renumberedcsv). A `TAG MISMATCH`, a tag already
on another tree, or a tree numbered below 4001 is left for review, because
which number is right is then a question for the records and for grounds.

**The tree keeps its mapped position** unless you press **Its mapped position
is wrong** and move the pin. Until then a tap on the map does nothing, so a
finger that misses a dot cannot drag a curated position onto a footpath. For
the same reason an update needs no GPS fix unless the tree is being moved.

### Add a new tree

1. **Does it have a metal tag?** Yes opens a box for the number. A tag the map
   already has is refused, with **Update that record instead**; a tag in the
   2014 file fills in the species.
2. **Species.** Start typing and the box suggests matches from `taxa.csv`; pick
   one and the app records the taxon itself, not just the text.
3. **Dedication**, if there is a plaque.
4. **Position.** The accuracy chip shows how good the GPS fix is. Tap the map
   to drop the pin on the tree's crown — on satellite imagery this usually
   beats the receiver, especially under canopy. The mapped trees around it
   show as white dots, labeled with the first four letters of their genus and their tag,
   or `#` and the accession — *Gink* (778), *Pinu* (#4263) — once
   zoomed in, so the new tree can be placed against its neighbors. Two genera
   that start alike get as many letters as it takes to tell them apart:
   *Cercis* (redbud) and *Cercid* (katsura). They are
   for reference only: a tap on one drops the pin there, as anywhere else on
   the map, and they hide when zoomed out too far to help. If the pin lands within 5 m of
   a mapped tree the app says so and offers **Update it instead**; it is a
   warning, not a refusal, because hedges and clumps really are that close.
   On a laptop in Chrome or Edge, **Connect receiver** under the map takes the
   position from a Bluetooth GNSS receiver such as the Trimble R1: see
   [GNSS-RECEIVER.md](GNSS-RECEIVER.md).
5. Photo, measurements and condition, notes. Save.

There is no "is the tree there?" question for a new tree. The importer issues a
fresh accession number, with the tag beside it if there is one.

After a save the form clears and goes back to the opening question.

### When the tree is not what 2014 says

There used to be a tickbox here reading *This is not what the 2014 record
says*. It is gone, and nothing replaced it on the form.

The 2014 file is an eleven-year-old claim, not a fact: the identification may
have been wrong to begin with, the tree may have been removed and replaced with
the tag staying on the spot, a loose tag may have been nailed to a neighbour, or
the entry may have been genus-level and you can now be specific. So the
disagreement matters. But the app already knows about it — the species box
resolves to a `taxon_id`, and so does the 2014 name — which made the tickbox a
trap: the most valuable finding of the survey depended on somebody remembering
to declare something the app could see for itself.

Now it detects it. Correct the species, and the tag card says:

> The 2014 file records tag **1421** as **Picea abies**. You have recorded
> **Picea pungens**, which is saved as a correction.

Nothing to click, and **no warning when you save** — correcting an old
identification is the work, not a mistake to confirm. The record is marked
*species changed* in the saved list, and the export carries a line naming both
species so whoever adjudicates it does not have to open the 2014 file.

**What it compares against depends on how you identified the tree**, and the
message names it either way: the 2014 file or the current inventory, and the
tag you typed or the accession you claimed by position. Claiming a tree makes
that tree's own record the thing your species is measured against — which is
what you would expect, and was not what happened until 24 September 2026.

Until then, emptying the tag box left the previous tag's lookup in place, and a
tree claimed by position afterwards was compared against it. On the Green that
put *"SPECIES CHANGED: 2014 record for tag (none) says Acer saccharinum"* on
UVM-1099, a swamp white oak that both records agree about and always did. The
note reached the import before anyone read it against `reference.csv`. If you
see a species-change message naming a tree you have not touched, that is the
shape of it — but both holes are closed, and the message now names its source
and its subject so a wrong one is obvious on the phone rather than at the desk.

Picking the same taxon under a different name does not count: *Norway spruce*
and *Picea abies* are one taxon, and the app compares ids rather than text.

If you can see it is wrong but cannot say what it is, write that in the notes
— "not a spruce, needles all wrong" is more use to the desk than a bare flag
would have been.

**Dedication plaques.** Tick *This tree has a plaque* and a field appears for
what it says. Transcribe it rather than summarising it — transcription is a
reliable field task and summarising is not.

The tickbox is only there to keep the field off screen for the 95% of trees
with no plaque; nothing about it is stored. A tree counts as dedicated exactly
when the wording is filled in, which is why saving with the box ticked and the
field empty is refused: it would record nothing at all, and the finding would
vanish between the phone and the CSV. If you cannot read the whole plaque, type
what you can and say so — *"Gift of the class of 19??, rest illegible"* is a
real record. Unticking clears the field, so text typed and then dismissed
cannot leak into the export.

The GPS accuracy and whether you moved the pin are exported separately from
your notes, into `geolocation_notes` — so a remark about how the position was
fixed stays beside the coordinates it describes, and out of the public record,
where it answers a question no visitor is asking.

**Year planted** takes a four-digit year, or press **Unknown**. The two are
different findings: Unknown means the surveyor checked and nobody knows, while
leaving it blank means nobody has looked yet. Unknown is written into the notes
so that distinction survives the export. A year outside 1700 to the present is
refused as a typo.

### Photos

**Take photo** opens a bare in-app camera; **Choose from library** takes a
photo already on the phone — one taken with the phone's own camera app, with
its focus, exposure and HDR settings. Either is resized the same way below, so
the library route buys a better-exposed picture, not a bigger one.

**A photo from an earlier day dates the survey.** The map dates every photo by
the survey it arrived with, so when a photo is chosen the app reads the date
the camera wrote into it (EXIF `DateTimeOriginal`, `src/field/exif.ts`) and
puts it in **Date**, saying *Date set from the photo*. That is how plants are
added afterwards from photos taken weeks before. A date the surveyor has
typed is never replaced: the app only notes that the photo is from another
day. Removing the photo puts the date back to today. Where the phone has
stripped the date on the way to the browser, the app falls back to the file's
modified time, which it only mentions, because on some phones that is when
the file was copied rather than taken.

Every shot is resized before it is stored — 1200 px on the long edge, with the
EXIF rotation baked in, so a portrait photo is not filed sideways. A phone
produces about 4 MB and 12 megapixels a shot; the map shows a photo a few
hundred pixels wide.

It is written as **WebP** where the device can write one, and JPEG where it
cannot. The fallback is not a formality: a browser asked for a format it cannot
encode does not fail, it quietly returns PNG — several times *larger* than the
JPEG it was meant to beat. Safari only learned to write WebP from a canvas in
17, and iPhones are most of what a surveyor will be holding.

At 1200 px and quality 0.72 a real survey photo lands at 228 kB, against 540 kB
at the 1600 px / 0.82 used before — the cheapest saving available, and it
applies to every photo taken from here on. On that same photo WebP came in about
10% under JPEG at matched quality. Useful across a few thousand trees, but not the 40-60%
sometimes quoted for the format — that figure compares against an unoptimised
original, and these are already resized. The filename extension follows whatever
was actually produced.

### Trees with no tag

Most of campus is mapped without ever having been tagged — an inventory gives
you a position and a species, not a number on a trunk. So for most trees there
is nothing to type in the tag box, and the app matches on **position** instead,
which is the one thing you and the map both have.

In an update, leave the tag box empty and, once there is a fix, **Mapped trees
near you** lists what the map has within 25 m, nearest first:

> **3 m northeast** `Tag 1421` — Littleleaf linden *Tilia cordata* · UVM-1421

Each entry shows the tree's metal tag beside the distance (or "No tag"), and
its accession underneath, so a tagged tree can be matched by the number on its
trunk rather than by distance alone.

Tap one and the rest of the form fills in against that tree: the record becomes
a visit to it rather than a new accession, and the species is seeded from the
map's record for you to confirm or correct.

- **Nearest first, and nothing else.** Not sorted by species, not preferring the
  ones nobody has surveyed. Three maples at 8, 11 and 14 m is the ordinary case,
  and you are the one who can tell which is which — a clever sort would just
  make one of them look like the answer.
- **"None of these — it is a new tree" is a real answer**, and switches to
  adding one. A fix under a canopy is routinely 5–10 m out and the map's own
  positions are imperfect. Use it whenever you are not sure: a wrong claim merges two trees into one, which is
  the one mistake that is genuinely hard to undo later.
- **A tree that has already been surveyed is still offered**, and says so. An
  untagged tree can only ever be found this way, so hiding it would make
  re-surveying it impossible rather than merely awkward.
- **Type a tag and the list disappears.** A number read off a trunk is certain;
  position is the fallback for when there is no number, not a second opinion
  about one.

**Claiming a tree does not move it.** The export carries the position the map
already has, not where you were standing — you are three metres away, and that
is not new evidence about where the tree is. If the map has it in the wrong
place, press **Its mapped position is wrong** and move the pin onto the crown:
that is the deliberate act that says so, and then your position wins. This now
applies to a tree found by typing its tag, too — it used to export the phone's
position for those.

Every claim is recorded with the distance it was made from, so whoever imports
the data can weigh it — `npm run import` lists them, and a match at 20 m
deserves more doubt than one at 3 m. If two surveyors claim the same tree on the
same day, the import refuses both rather than guessing.

### The species box

Most trees on campus have no metal tag, so for most of them the tag lookup
cannot help and the name is typed. Typed names go wrong in every way a name
can — *Acer platenoides*, `Sugar Maple `, `quercus rubra` — and each one is a
row the importer stops on weeks later, by which time the tree is a hundred
miles away and nobody remembers which one it was.

So the list comes to the field. Type two characters and the box suggests
matches from the same `taxa.csv` the importer resolves against, showing the
common name, the scientific name, and how many of that species are already
mapped. Pick one and the app records its **`taxon_id`**, which leaves the
importer nothing to resolve.

- **Both names search.** "sugar maple" and "Acer saccharum" find the same tree,
  and so does "sug map" — every word you type only has to start a word in the
  name. Accents, capitals and apostrophes are folded away, by the same function
  the importer uses, so the phone and the desk agree about what "Scot's pine"
  means.
- **The commonest tree comes first** among equally good matches, ranked by how
  many are already on the map. On 2,000 trees with a long tail, that is the
  difference between "map" reaching sugar maple and reaching paperbark maple.
- **Typing the whole name is enough.** Spell a species correctly and it counts
  as picked; you do not have to tap the suggestion to confirm what you already
  spelled.
- **A name two taxa share is not a match.** Both *Sorbus intermedia* and
  *Sorbus hybrida* are called Swedish whitebeam, and only the person under the
  tree can say which — so the app asks rather than choosing.
- **Free text always saves.** A species not on the list is the most interesting
  thing you can find, and the app takes what you type and flags it in the notes
  for the desk. An autocomplete that refused unknown input would be worse than
  none at all.

The list is fetched once and kept on the device, so it works with no signal. It
is `public/field/species.json`, regenerated by `npm run data` from `taxa.csv`
and `data/species-aliases.csv` — about 38 kB for 257 taxa. Nothing needs doing
to publish an updated one: the URL carries the data version, so a phone picks
up a new list on its next load rather than serving the first one it ever saw
out of the service worker cache forever.


**Don't know yet.** Under the species box, **Don't know yet: save as Unknown
(TBD)** maps a tree nobody can identify yet, such as one planted this season.
It is saved with the placeholder species *Unknown (TBD)* (`unknown` in
`taxa.csv`) and imports like any other tree. On the map it reads "Species not
identified yet", in gray, with no species page. To name it later, update the
tree and pick its species: that is saved as a correction, as for any wrong
species. Until then it carries the "Species?" flag on a route to trees that
need a visit.
### The app will not let you save a bad position

Above ±10 m it refuses, because a fix that loose puts the tree in the wrong bed
and nobody will notice until the map looks wrong. Either wait for the fix to
tighten, or tap the pin onto the tree yourself — placing it by hand overrides
the check, since you can see more than the receiver can.

## Getting the data back

On the **Saved** screen:

- **Download CSV** — the survey records.
- **Download photos (zip)** — unzip into `public/photos/`.

Then at a computer:

```bash
npm run import -- survey-2026-09-01.csv
npm run import -- survey-2026-09-01.csv --write
npm run photos -- --write    # any photo the phone sent as JPEG becomes WebP
npm run data
```

Export before you finish for the day. The records live only in that browser's
storage; clearing site data or losing the phone loses the work.

### The order matters: export, import, check, then clear

**Do not clear the phone before a survey.** Nothing is gained by it and the
afternoon's work is at risk until the import has actually landed. The order is:

1. **Export** from the phone — CSV and photo zip.
2. **Import** at a computer, dry run first, then `--write`.
3. **Check what it says.** It prints what it added, what it skipped as already
   on file, and anything it refused.
4. **Only then clear the phone.**

Steps 2 and 3 are why clearing first is the wrong instinct: the importer can
refuse a row, and until it has not, the phone holds the only copy.

**Re-exporting old records is free.** The app exports everything it has saved,
so a phone that was never cleared sends last month's trees again. The importer
recognises a row identical to one on file, skips it, and says how many — on 24
September it skipped eleven without being asked. What it will *not* do is
silently overwrite: a row that matches an existing `(tree, date)` but disagrees
about anything is refused, and a person decides. That is the case worth
understanding, because it is the one that stops the import.

**Each device keeps its own records.** There is no account and no sync, so a
phone's saved trees never appear on a laptop, and a laptop showing zero saved
records is not a fault — it is a different browser. Survey on one device and
export from that same device; a tree begun on the phone cannot be finished on
the laptop.

## A tag is looked up, not turned into an accession

Tag `772` used to *become* accession `UVM-0772`. It no longer does, because
that welded a permanent identifier to a piece of metal that gets replaced —
and one already has: `UVM-0105` wears tag 3497.

The tag now lives in its own column, and typing a number into the app searches
it. Type `772` and you reach the tree wearing 772, whatever its accession says.
Re-surveying still works the way it always did: type the number again next year
and the importer adds an observation rather than a second record.

A number nobody has on file is a tree nobody has recorded, so it gets its tag
as its accession (or a number from the untagged block, if that accession is
taken), with its tag beside it. A mistyped tag
therefore creates a spurious tree rather than being refused — which is what the
position-collision check and the dry run are for. Read the dry run.

See [the accession and the tag](FIELD-SURVEY.md#the-accession-and-the-tag).

## Tag lookup: two sets of records, newest first

A typed tag is checked against **the current inventory first**, and only then
against the 2014 file.

The order matters. `data/plants.csv` holds the trees surveyed from 2023-24 on,
and the 2014 inventory knows nothing about any of them planted after it. Asking
2014 first meant a surveyor could type a tag that exists, stand in front of the tree
wearing it, and be told *"No tree 3235 in the 2014 inventory"* — which is how
this was found. Where both know a tag, the newer identification is the one
worth seeding.

The current inventory reaches the phone as `public/field/trees.json`, which the
app already carried for matching an untagged tree by position. A hit shows the
accession, that the tree is already on the map, and when it was last surveyed:

```
Thuja occidentalis
Northern white cedar
UVM-3235 · already on the map · last surveyed 2023-11-10
```

A miss now says **"No tree 3235 in the records"** rather than blaming 2014, and
offers neighbouring tags from both sets, since a tag that has lost a digit could
belong to either.

Two things the lookup will not do:

- **It never overwrites the surveyor's own typing.** A species the surveyor
  entered themselves survives any tag change; only an autofilled value is
  replaced. Where the two disagree, the form says so and files it as a
  correction.
- **It clears an autofilled species on a miss.** Correcting a tag from 763 to
  9999 used to leave *Betula nigra* sitting in the box, and a filled box looks
  the same whether or not it still means anything.

### The 2014 reference

The fallback is the 2014 inventory, published at
`public/field/reference.csv`. The app fetches it on first load and caches it,
so surveyors never have to do anything — open the app and tag lookup works.

**It is FEMC's data, CC BY-SA 4.0**, and this app redistributes a copy of it.
Since 6 November 2026 the public map also shows its diameters and conditions,
as dated 2014 visits in `observations.csv`; neither the map nor the survey app
shows a credit for it. The full citation and licence are in
[data/SOURCES.md](../data/SOURCES.md), and that is where to put a credit back if
the app is ever opened to the public.

Only the columns the lookup needs are published: tree number, common and
scientific name, DBH, age class and condition. The inventory's free-text
`Notes` column and its care-priority ratings are deliberately left out — they
are not needed to autofill a form, and they are not worth putting on a public
URL. The archived dataset has eleven columns against these six; checked in
September 2026, the others are a size class (Small, Medium, Large), free-text
notes on 48 trees and a 2014 care priority, and **no coordinates**. They are
left out until something needs them.

A surveyor can still load a different file by hand from the Saved screen, which
overrides the published copy on that device. Any CSV with a tree-number column
and a scientific-name column will do; common header spellings are recognised.

The app works without any reference at all — you just type the species yourself
and lose the cross-check against 2014. The current-inventory lookup is
unaffected either way, since it rides on `trees.json` rather than on this
file.

### Replacing it

Overwrite `public/field/reference.csv` and merge. Phones that have already
cached the old copy keep using it until their app cache is cleared, so bump
`CACHE` in `public/field/sw.js` when the contents change materially.

## The trees on offer are drawn on the map

When there is no tag to type, the app offers the mapped trees around the
surveyor. Each one now carries a colour, and the same colour is drawn as a
circle on the imagery above the list — so the box and the tree point at each
other without a legend.

Six colours, one per offered tree, in `NEARBY_COLOURS`. They are chosen to sit
on aerial imagery, which is mostly canopy, grass, asphalt and roof: no green,
because it vanishes into the first two, and nothing gold or blue, because the
pin is gold and the accuracy ring is blue. Each circle carries a white stroke
so it reads against dark and light ground alike.

**Colour is reinforcement, not the only signal.** Every box still leads with
its distance and bearing, which is what a surveyor actually reads — "9 m east"
identifies a tree whether or not the dot beside it can be told from the one
above.

**Tapping a circle claims that tree**, exactly as tapping its box does.
Standing under a tree and pointing at it on the imagery is the more natural
gesture of the two.

The circles are rebuilt whenever the list is, rather than moved. The set
changes as the fix drifts, and which tree holds which colour changes with it —
a stale circle in an old colour would point at the wrong box.

## Recording a tree that is not there

The app used to describe only trees that exist. Condition runs excellent to
dead, and **dead still means a standing trunk** — something with a diameter to
measure and a hazard to deal with. A tree that has been taken down, or one the
2023–24 survey recorded and nobody can find, fell through that gap entirely.
Tree 101 reached the data only because its removal was hand-edited into
`observations.csv`.

**Is the tree there?** is asked in an update only, before the measurements, with three answers:

| Button | Records | What the surveyor saw |
| --- | --- | --- |
| Still here | `active` | a tree, with a condition |
| Gone | `removed` | a stump, or a mark where it stood |
| Nothing here | `not-found` | no tree, and no sign there ever was |

**The last two are kept apart on purpose.** A removal is an event in a tree's
life and belongs in its history. A not-found is a fault in the source data, and
counting the two together would hide how often the 2023–24 layer records
something that is not there — which is evidence about that survey rather than
about any tree.

**The labels ask what was seen, not what it means.** Standing on the spot, a
tree removed years ago with the stump ground out looks exactly like one that
was never there. Only the mark tells them apart, so the buttons ask about the
mark and leave the inference to a desk.

### What changes when the answer is not "still here"

- **Measurements and condition are disabled and cleared.** An absent tree has
  no diameter and no condition. They are dimmed rather than hidden so the
  reason stays on screen beside them.
- **The photo stays.** A picture of the empty ground is the evidence, and the
  only thing that makes the record checkable later.
- **A species is no longer required**, because nobody can identify what is not
  there — the record it attaches to already carries one.
- **It must name a tree.** "Nothing here" is meaningless without a record it is
  denying, which is why it is only asked once an update has picked one. The
  importer refuses the same thing from the other end: a tag nobody has on file
  cannot be reported absent, because that is a misread number far more often
  than it is a discovery.

An export from a build predating the column still imports: a blank status
reads as `active`.

## Known limits

- **Basemap imagery needs a signal.** Tiles are deliberately not cached — a
  campus-wide basemap would fill the phone. With no signal the pin still works,
  you just place it without the aerial view underneath.
- **Photos are shrunk before they are stored** — 1600 px on the long edge, about
  250–600 kB each, down from roughly 4 MB straight off the camera. That is more
  than the map's record panel can display, and it keeps a day's photographs
  small enough to zip and email off the phone. Even so, photographing all 2,500
  trees would come to well over a gigabyte, which is more than a GitHub Pages
  site can hold: photograph selectively — specimen trees, defects, anything a
  future surveyor will want to see rather than re-walk.
- **One device, one dataset.** Two surveyors produce two CSVs; the importer
  merges them and flags any trees recorded twice.
