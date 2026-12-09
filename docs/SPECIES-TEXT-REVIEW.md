# Species text: what to check

Between 25 and 26 September 2026 the prose in `data/taxa.csv` was reviewed
species by species, and **169 of the 257 taxa were rewritten**: 60
descriptions and 135 fun facts. The old text repeated itself, gave planting
opinions, or talked about the inventory rather than the tree; the new text
is better written, but it was **written from general knowledge and not
checked against sources**. The source rule in
[DATA-MODEL.md](DATA-MODEL.md#fun_fact-and-story-the-source-rule) applies:
treat it as a good draft. Earlier spot checks found about one fun fact in
seven wrong, and dates and numbers are where the errors hide.

This page is for whoever reads it before the map goes on a university
domain — ideally someone who knows the trees. It lists the specific claims
most worth checking first. Some of the text has been revised since it was
written, so check each claim against the species page as it now stands.

**How to fix something.** Each species has one row in `data/taxa.csv`; the
last two columns are `description` and `fun_fact`. Edit the text there (a
fun fact must stay under 240 characters), run `npm run data` and
`npm run check:prose`, and open a pull request. Or note the problem against
the box below and pass it on. Blank is an acceptable answer for a fun fact
nobody can stand behind.

## 1. Claims to check first

Each of these is a specific date, number, name or story that the reviewer
of the batch it came from was least sure of. Quoted as they appear on the
site.

| | Species | The claim | What to check |
| --- | --- | --- | --- |
| [x] | Red maple | "Uncommon in many of the forests the first European settlers saw… Ecologists call this the red maple paradox" | Abrams, M.D. (1998), *The Red Maple Paradox*, BioScience 48(5). Does "uncommon" fit? |
| [x] | Pin oak | "wildlife managers flood pin oak stands in autumn to feed ducks on their way south" | Green-tree reservoirs; pin oak as a primary species |
| [x] | Willow (genus) | "Each bud is wrapped in a single cap-like scale, which no other northern tree has" | The "no other" |
| [x] | Cherry (genus) | "Many carry a pair of small glands on the leafstalk" | How general across *Prunus* |
| [x] | Dogwood (genus) | "a leaf torn gently apart stays joined by fine white threads" | True of all *Cornus*? |
| [x] | Washington hawthorn | "takes its name from Washington, DC, where nurseries were already growing it in the early 1800s" | The name's origin |
| [x] | River birch | "The only birch whose seed ripens in late spring rather than autumn" | The "only" |
| [x] | Sargent cherry | "brought its seed back from Japan in 1892" | The year |
| [x] | Common smoketree | "yields a yellow dye, called young fustic" | The dye name |
| [x] | Silver linden | "Research suggests they are starving as the nectar runs out, rather than being poisoned" | The bee research |
| [x] | Green Giant arborvitae | "a seedling raised in Denmark in 1937… reached the US National Arboretum in 1967" | Both dates |
| [x] | Katsuratree | "a traditional choice for the boards of the game go" | Katsura, not kaya? |
| [x] | Hackberry | "seeds of an Asian relative turn up in the Zhoukoudian caves… hundreds of thousands of years ago" | The site and its age |
| [x] | Amur maackia | "gets nitrogen from bacteria living in its roots" | Whether *Maackia* nodulates |
| [x] | Four-winged silverbell | "silverbells over 80 feet tall stand in the Great Smoky Mountains" | The height |
| [x] | Black tupelo | "more than 600 years old have been found in swamps in New Hampshire and Massachusetts" | The age and places |
| [x] | Heritage river birch | "found in the St. Louis area in the late 1960s" | Place and decade |
| [x] | October Glory red maple | "came from Princeton Nurseries in New Jersey" | The nursery |
| [x] | Nordmann fir | "a Finnish naturalist who came across it… in the 1830s" | Nationality and decade |
| [x] | Common larch | "much of Venice stands on piles of larch and oak" | Larch's share, against alder |
| [x] | Peking lilac | "Emil Bretschneider sent its seed west in the 1880s" | The introducer and decade |
| [x] | White poplar | "the tree of Heracles, who wore a crown of its leaves on his way back from the underworld" | The myth |
| [x] | Bigleaf linden | "bigleaf lindens over a thousand years old stand in village squares in Germany and Austria" | The ages |
| [x] | Prairifire crabapple | "Bred at the University of Illinois" | The breeder |

Checked on 3 November 2026 against extension, arboretum and published
sources. Thirteen held up as written. Reworded: willow (the single bud scale
is not unique; sycamore has one too), Washington hawthorn (late 1700s, not
early 1800s), river birch ("unusually", not "the only"), Green Giant (late
1930s; a single plant in 1967), black tupelo (nearly 700 years, New
Hampshire), Heritage river birch (around 1970), common larch (alder, larch
and oak), bigleaf linden (thousand-year ages are traditional; most are
probably 600 to 800). Softened: hackberry ("may have been eating"), Sargent
cherry (seed first reached the Arboretum in 1890). Four-winged silverbell
kept: the tallest Smokies trees are the mountain form, which some botanists
treat as a separate species.

### Worth a second look

Less doubtful, but each rests on one remembered detail:

- [x] **Autumn Blaze maple** — registered as 'Jeffersred', after Ohio nurseryman Glenn Jeffers
- [x] **Red Sunset red maple** — 'Franksred', J. Frank Schmidt's Oregon nursery, 1966
- [x] **Austrian pine** — resin tapping south of Vienna "now listed as Austrian cultural heritage"
- [x] **Spaeth alder** — raised at the Späth nursery in Berlin around 1908
- [x] **Tamarack** — "survives cold below minus 60 degrees Fahrenheit"
- [x] **Bur oak** — a seedling's taproot "can reach four feet down" in its first season
- [x] **American sycamore** — the Pringle brothers, "in the 1760s… for three years"
- [x] **Korean sun pear** — the Endicott pear, planted around 1630, "still bears fruit"
- [x] **Eastern cottonwood** — state tree of Kansas, Nebraska and Wyoming (Wyoming's is the plains cottonwood)
- [x] **Shantung maple** — seed oil rich in nervonic acid, grown as a crop in China
- [x] **Serviceberry** — the burial-service story is labeled folklore; is that fair?
- [x] **Larch (genus)** — tamarack root-and-trunk joints used as ship's knees

Checked on 3 November 2026. Seven held up as written. Changed: Austrian pine
(resin tapping continues; listed in Austria's intangible heritage inventory
in 2011), Spaeth alder (raised in the 1890s, sold from 1908), bur oak (more
than three feet, per the USDA plant guide), American sycamore (marked as a
story), Korean sun pear (planted in the 1630s). Serviceberry now gives the
likely origin of the name, from the European service tree, as well as the
folklore.


## Characteristics: where the sources disagree

On 27 September 2026 the characteristics columns (heights, spreads, zones,
colors, months) were compared with the Morton Arboretum's tree and shrub
pages. 175 of the 257 taxa matched a page. The rule was to change a value
only where Morton and a second source agreed it was clearly wrong; nothing
met it, which says the table holds up where Morton covers it. These are the
disagreements a person who knows the trees should settle:

- [x] **Seven-son flower** — we say yellow fall color; Morton says "little to no fall color"
- [x] **Russian olive** — we say zones 2–7; Morton says 3–10
- [x] **Chinese juniper** — we say 18 ft; Morton says 50–60 ft (Wikipedia: 3–65 ft, "very variable")
- [x] **Bigleaf linden** — we say hardy to zone 3; Morton says zone 5
- [x] **Sugar maple**, **katsura**, **black oak** — our fall colors (orange, orange, red) against Morton's yellow; Chicago against Vermont, probably, but worth a look
- [x] **American sycamore** — we say yellow fall color; Morton says brown

Settled on 4 November 2026 against extension and arboretum sources. Changed:
seven-son flower to no fall color (the leaves drop late without coloring;
the red is in the sepals), Russian olive to zones 3–7 (the range most often
cited), Chinese juniper to 50 × 15 ft (the species, not a garden cultivar),
American sycamore to yellow-brown. Kept: bigleaf linden at 3–7 (NC State
Extension gives the same), and sugar maple, katsura and black oak, whose
colors sit inside the ranges the sources give.

The Amber Glow dawn redwood's description and pest note were corrected the
same day from its introducer's and two other nurseries' descriptions (golden
new growth with a burgundy tinge, yellow through summer, no sun scorch).

## Origin labels: checked against USDA PLANTS

On 27 September 2026 each species' `origin` (Vermont native, introduced,
Vermont invasive) was compared with its native status in the
[USDA PLANTS Database](https://plants.usda.gov/). 157 of the 191 species
matched a USDA record; the rest are hybrids and garden trees USDA does not
list, all but one labeled introduced.

- Every species labeled **Vermont native** is native to the lower 48 states
  in USDA. None was wrongly called native.
- Every species labeled **Vermont invasive** is introduced in USDA, except
  black locust, which is native to the Appalachians and invasive here — as
  its entry already says.
- Thirty species labeled **introduced** are native elsewhere in the United
  States (tuliptree, black locust's relatives, baldcypress, Douglas fir and
  others). None is native to Vermont as far as is known, but USDA's
  state-by-state data could not be reached, so that last step rests on
  general knowledge. Worth a glance: **river birch**, which grows wild in
  neighboring states.
- The check could not test the **Vermont invasive** labels against Vermont's
  own noxious weed list: USDA's service returns those fields empty.

Found along the way, for a person to settle:

- [x] **Apple serviceberry** (and **Autumn Brilliance**) — labeled Vermont
  native. It is a hybrid of two native serviceberries that occurs wild where
  they meet, but the trees sold are nursery selections. Native, or introduced?
- [x] **Chestnut oak** — listed as *Quercus prinus*. USDA files that name under
  swamp chestnut oak (*Q. michauxii*); most current sources call chestnut oak
  *Q. montana*, as its description says. Which name should the record use?
- [x] **Laurel oak** (*Quercus hemisphaerica*) — USDA folds it into
  *Q. laurifolia*. A taxonomic difference, not an error.
- [x] **Common apple** (*Malus domestica*) — USDA calls it *Malus pumila*. The
  same.

Settled on 4 November 2026. Apple serviceberry and Autumn Brilliance stay
Vermont native: a natural hybrid of two Vermont natives, labeled the way
the file already labels cultivars of native species. Chestnut oak is now
*Quercus montana* (`quercus-montana`), the name Kew accepts; *Q. prinus*
stays as an alias. Laurel oak and common apple keep their names; *Malus
pumila* is an alias.

Corrected: pin cherry's scientific name was misspelled *Prunus pennsylvanica*;
it is *P. pensylvanica*, with one n.

## The rest

A full list of every species rewritten in September and added since, with
its text as it then stood, was kept here until December 2026. The current
text is on each species page; the old list is in git history (this file as
of commit `0c6e420`).
