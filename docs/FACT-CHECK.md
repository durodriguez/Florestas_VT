# Worth knowing facts: how they are checked

Every fact in `data/facts.csv` (the *Worth knowing* items on the species
pages) rests on two independent sources, or on one expert reference that
nothing contradicts. None rests on Wikipedia alone. The owner asked for this
in November 2026, because the taxa file is meant for campuses across the
country, and all of the facts were checked that month: species, genus,
cultivar and hybrid pages alike. New facts are written and checked by the
default method in CLAUDE.md.

## What counts as a source

- **Expert references:** NC State Extension, Trees and Shrubs Online, the
  Forest Service's Silvics and FEIS, Oregon State Landscape Plants, Missouri
  Botanical Garden, Morton Arboretum, university extension services and
  arboreta, the Gymnosperm Database, Flora of North America, and named
  primary sources (a paper, a state agency, the record holder).
- **State and provincial trees:** State Symbols USA, the provincial
  government or The Canadian Encyclopedia.
- **Named cultivars:** often nothing is written about one beyond nursery or
  breeder copy, plant patents and award listings, so these may serve. Copy
  from a single retailer does not.

## What to do with a fact

- **Confirmed:** list every source that confirmed it in the `source` column.
- **Partly confirmed:** trim it to the confirmed part.
- **Not confirmed:** replace it with something the sources do bear out, and
  check the replacement against the page's fun fact and description so
  nothing repeats.

The batch-by-batch record of the November check (which facts changed, and
why) is in git history: see this file as of commit `0c6e420`.
