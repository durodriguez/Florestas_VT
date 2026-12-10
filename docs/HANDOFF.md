# Picking up the project

A note for whoever opens this repository next, person or Claude session: how
the owner likes to work, and the practical things that are easy to get
wrong. Written 26 November 2026; cut down 10 December 2026.

## Where to look

- **What the site is and how to run it:** [README.md](../README.md), and the
  docs it lists.
- **What is left to do:** [TODO.md](TODO.md), the one list of open work.
- **Which species pages have gaps:** [SPECIES-PROGRESS.md](SPECIES-PROGRESS.md),
  written by the build.
- **The rule for anything written about plants:** CLAUDE.md, "Default method".

## How the owner works

- **The owner is not a programmer.** Explain in plain words, briefly, without
  jargon. Say what changed on the site, not which files.
- **Nothing is merged until the owner says so** ("merge it"). Work on a branch,
  push it, and report; then open a pull request and merge it with a merge
  commit only on that word. Run `npm run build`, not only the tests, before
  merging: it type-checks the tests too, and a type error there breaks the
  Pages deploy while CI stays green.
- **Scope:** only UVM Trees work belongs here (see [CLAUDE.md](../CLAUDE.md)).
  Ask where anything else should go.
- **Reliability first.** The species material is meant for campuses across the
  country, so every fact needs a source, and preferably two independent ones.
  - A fact may rest on one *expert* source (an extension service, Trees and
    Shrubs Online, Silvics, FEIS, Oregon State, or the original study), never
    on Wikipedia alone.
  - Check new facts against their sources after writing them, and check them
    against the species' fun fact in `data/taxa.csv` so a page never says the
    same thing twice.
  - Facts are at most 240 characters; fun facts too.
- **Photos:** clean, natural close-ups of the plant only; no hands, coins,
  rulers or other objects in the frame.
- **Licences:** the project is educational and non-commercial; openly licensed
  material that fits may be used, with credit.

## Working gently with outside sites

- **Wikimedia Commons** refuses cloud sessions that do not log in. The
  environment holds the owner's Wikimedia token for `commons.wikimedia.org`,
  which the proxy adds by itself; with it Commons answers normally. Keep a
  cookie jar, one request at a time. If Commons answers 429 to the first
  request of a session, the token is missing from that environment.
  ([SPECIES-PAGES.md](SPECIES-PAGES.md), "Reaching Commons".)
- **Sources that open from cloud sessions:** NC State, Trees and Shrubs
  Online, the Forest Service (Silvics, FEIS, the seed manual), Oregon State,
  USDA PLANTS and NRCS plant guides, GBIF and PubMed. Missouri Botanical
  Garden opens once its intermediate certificate is trusted
  (`scripts/ecology-tools/README.md`). Morton Arboretum answers scripts with a
  Cloudflare block; eFloras, the Gymnosperm Database and many journal pages
  refuse or fail. Ask the owner to read a page that matters.
- **Scheduled sessions** (set up from a chat) cannot push to this repository
  unless the repository is added to the scheduled task's sources. Schedule in
  the owner's time zone (Vermont, `America/New_York`), and check the date: it
  is easy to be a day off near midnight UTC.
- **A fresh session** needs `npm ci` before anything else. Scratch scripts do
  not survive a session.
