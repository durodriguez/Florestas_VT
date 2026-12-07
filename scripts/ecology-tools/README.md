# Ecosystem connections: helper kit

Used for the 5 December 2026 campus batch (72 species). `$WORK` is any scratch
folder (a session's scratchpad); make `drafts/`, `checked/` and `ctx/` in it.

1. `python3 scripts/ecology-tools/mkctx.py $WORK <ids>` writes each page's existing text.
1b. `python3 scripts/ecology-tools/fetch_sources.py $WORK <ids>` writes a short source pack per species, `$WORK/src/<id>.txt` (2,000 to 16,000 characters: Tallamy genus count, FEIS, Silvics, Illinois Wildflowers, NC State, Trees and Shrubs Online, Missouri Botanical Garden). Run it AFTER drafting, never before: the drafter must not see it. The checker reads it first and searches only for gaps.
2. Drafter (Sonnet, no web): reads `rules.md` and `examples.txt`, writes `$WORK/drafts/<id>.json`.
3. Checker (Sonnet; Opus only for heavily planted species): reads `checker.md`, writes `$WORK/checked/<id>.json`.
4. `python3 scripts/ecology-tools/assemble.py $WORK <ids>`, then `npm run data`, `npm run build`, `npx vitest run`.

Replace `$WORK` in the agents' prompts with the real path. Drafts and checks
write to separate files per species, so helpers never overwrite each other;
tell each helper not to touch other files (two helpers once clobbered each
other's scripts). Run at most two or three helpers at a time.

## Sources that do not open from a cloud session (tested 6 December 2026)

Checked with `curl --cacert /root/.ccr/ca-bundle.crt` and no disguised
browser identity; TLS verification was never turned off.

- **Morton Arboretum** (`mortonarb.org`, not `morton.org`): Cloudflare answers
  403 "Sorry, you have been blocked" to this session's address, with or without
  a browser-like identity. The earlier note here blamed an expired certificate
  but had tested `www.morton.org`, a different site. It is a block on automated
  visitors, not a network-policy or certificate problem. Do not try to get
  round it (headless browsers, spoofed headers): the site opens fine in a
  person's browser, so ask the owner to read the page and paste what it says.
  **What does work: a search limited to the site.** A web search with
  `allowed_domains: ["mortonarb.org"]` returns summaries of Morton's current
  pages (tested 7 December 2026: the red maple page, a trees-that-attract-birds
  page, Plant Health Care reports), because the search service reads them from
  its own systems. Use it to check one specific claim or to find a page's
  current address (Morton's pages moved from `plant-and-protect/trees-and-plants/`
  to `trees-plants/tree-plant-descriptions/`; the old addresses in the data may
  be stale). Limits: it returns a paraphrase, not quotable text, so a claim
  seen only this way is reported as "search summary" and counted as
  single-source; and Morton's wildlife entry is only a category label (red
  maple: "game mammals, insect pollinators, small mammals, songbirds"), which
  names no species and is not a finding (see rules.md, "No database wording").
  The Internet Archive's copy does not help from here (tested 7 December
  2026): `archive.org/wayback/available` answers and says a Morton snapshot
  exists, but the pages themselves are on `web.archive.org`, and every request
  to that host dies at the proxy tunnel (`ws_closed_mid_exchange`), twice, for
  the root page too. A person can open the snapshot in a browser.
- **Missouri Botanical Garden** (`plantfinder.mobot.org`): works, with one
  extra file. The server sends only its own certificate and leaves out the
  intermediate (GeoTrust TLS RSA CA G1), which browsers fetch for themselves
  and curl does not ("unable to get local issuer certificate"). Fixed 7
  December 2026 by trusting that one certificate, kept in this folder:

  ```bash
  cat /root/.ccr/ca-bundle.crt scripts/ecology-tools/geotrust-tls-rsa-ca-g1.pem > /tmp/mobot-bundle.pem
  curl -s --cacert /tmp/mobot-bundle.pem "https://plantfinder.mobot.org/PlantFinderDetails.aspx?kempercode=j170"
  ```

  Verification stays on. Both `plantfinder.mobot.org` and the old
  `www.missouribotanicalgarden.org/PlantFinder/` address open this way (an
  earlier note here said the old one did not; it had been tested without the
  certificate). `fetch_sources.py` now adds Missouri to every source pack: it
  searches the site for the species (a hybrid is searched with a real
  multiplication sign, which Missouri requires; a cultivar falls back to its
  own entry), takes the page for the species itself, and trims the footer.
  Its text is thin on wildlife but has the "Problems" line (pests and
  diseases) and the habitat and culture notes; its "attracts birds" style
  tags are database labels, not findings (see rules.md).

- **Gymnosperm Database** and the Forest Service's old Silvics host
  (`www.srs.fs.usda.gov`): the proxy's upstream answers 502 (host cannot be
  reached from here). Silvics itself opens at `research.fs.usda.gov/silvics`.
- **eFloras**, **Flora of North America** (`floranorthamerica.org`) and
  **maine.gov** (the Tallamy list copy): the site answers 403 to this
  session's address. Not a proxy denial.
- Open and usable: FEIS (`www.fs.usda.gov/database/feis`), Silvics at
  `research.fs.usda.gov`, Illinois Wildflowers, NC State Plant Toolbox,
  Trees and Shrubs Online, Oregon State Landscape Plants, Native Plant Trust,
  Plants of the World Online, USDA PLANTS.

So the network allowlist is not what blocks these sites; adding hosts would
not help. Tell checkers to skip the blocked ones (Morton, the Gymnosperm
Database, eFloras, Flora of North America, maine.gov) and to use the
Missouri recipe above.
