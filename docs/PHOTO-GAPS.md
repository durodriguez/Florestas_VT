# Missing photos

The species pages' **Know it by** section shows a photo of each species' bark,
leaves, flowers and fruit (SPECIES-PAGES.md). These are the ones still
missing: no photo on Wikimedia Commons or iNaturalist showed the right part
of the right species clearly enough to be sure. Each line says when to look
and which trees on campus to try first (the largest measured).

Delete a line once its photo is in `data/part-photos.csv`. `npm run data`
warns about any line whose photo has been added, so the list does not go
stale.

## How a photo gets onto a page

The pages link to photos rather than holding them, and only from Wikimedia
Commons or iNaturalist, so a photo needs to be posted to one of them first,
under a license that allows reuse with credit (CC0, CC BY, CC BY-SA, or the
non-commercial CC BY-NC and BY-NC-SA):

- **iNaturalist** is the easier: post the photo as an observation of the
  species, with its license set to CC BY (Account settings → Content &
  display → default photo license). Once others confirm the species it
  becomes research grade, and its link can go in `part-photos.csv`.
- **Wikimedia Commons** takes an upload with its own licensing form.

A close photo of the one part, in focus, works best: the tile is small.

## The list

- **Northern white cedar**, pollen cones (`thuja-occidentalis`, flowers).
  Tiny yellow pollen cones at the tips of the sprays in April and May. Not
  the red-pink cones of some other *Thuja*: the photo used before was one of
  those.
- **Three-flower maple**, samaras (`acer-triflorum`, fruit). Brown, in
  September and October.
- **Hinoki falsecypress**, pollen cones (`chamaecyparis-obtusa`, flowers). Brown, April.
- **Bigleaf magnolia**, bark (`magnolia-macrophylla`, bark). Smooth pale gray; any time of year.
- **Wafer ash**, bark (`ptelea-trifoliata`, bark). Smooth gray-brown with warty lenticels; any time of year.
- **Peking willow**, bark, leaves, flowers and fruit (`salix-matsudana`).
  Both iNaturalist and Commons now file it under weeping willow, *Salix
  babylonica*, so neither has photos labelled as this species. A campus photo
  of the dragon's claw willow's leaves or catkins is the likeliest way in.
- **Coast redwood**, needles (`sequoia-sempervirens`, leaves). Flat, in two
  rows; a grown shoot, not a seedling.
- **Boxwood**, bark (`buxus-sempervirens`, bark). Pale, corky old stems.
- **Cistena plum**, fruit (`prunus-x-cistena`, fruit). Black, July and August.

## Photos to replace: hands and props

Rule 5 of SPECIES-PAGES.md ("Choosing a photo") asks for a clean close-up: the
part itself, against a blurred background, with no hands, napkins, rulers,
coins or other objects. In November 2026 every photo on the site was looked
at for this; these still show a hand or a prop, and no clean photo of the
same part was found yet. They stay up until one is: a photo with a hand is
better than none. Delete a line once its photo is replaced.

- **Japanese zelkova**, fruit — `zelkova-serrata` (34 on campus)
- **Common baldcypress**, flowers — `taxodium-distichum` (13 on campus)
- **Bigtooth aspen**, flowers — `populus-grandidentata` (4 on campus)
- **Dragon's claw willow**, fruit — `salix-matsudana-tortuosa` (2 on campus)
- **Allegheny serviceberry**, bark — `amelanchier-laevis`
- **Atlantic white cedar**, fruit — `chamaecyparis-thyoides`
- **Black willow**, leaves — `salix-nigra`
- **Blue ash**, flowers — `fraxinus-quadrangulata`
- **Blue ash**, fruit — `fraxinus-quadrangulata`
- **Christmas fern**, leaves — `polystichum-acrostichoides`
- **Inkberry**, fruit — `ilex-glabra`
- **Mariesii doublefile viburnum**, leaves — `viburnum-plicatum-tomentosum-mariesii`
- **Old-fashioned weigela**, leaves — `weigela-florida`
- **Peking willow**, fruit — `salix-matsudana`
- **Post oak**, leaves — `quercus-stellata`
- **Scarlet oak**, leaves — `quercus-coccinea`
- **Slippery elm**, flowers — `ulmus-rubra`
- **Sugarberry**, fruit — `celtis-laevigata`
- **Weeping willow**, fruit — `salix-babylonica`
- **White Chiffon rose of Sharon**, leaves — `hibiscus-syriacus-notwoodtwo`
