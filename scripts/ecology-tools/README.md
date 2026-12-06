# Ecosystem connections: helper kit

Used for the 5 December 2026 campus batch (72 species). `$WORK` is any scratch
folder (a session's scratchpad); make `drafts/`, `checked/` and `ctx/` in it.

1. `python3 scripts/ecology-tools/mkctx.py $WORK <ids>` writes each page's existing text.
1b. `python3 scripts/ecology-tools/fetch_sources.py $WORK <ids>` writes a short source pack per species, `$WORK/src/<id>.txt` (2,000 to 16,000 characters: Tallamy genus count, FEIS, Silvics, Illinois Wildflowers, NC State, Trees and Shrubs Online). Run it AFTER drafting, never before: the drafter must not see it. The checker reads it first and searches only for gaps.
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

- **Morton Arboretum** (`www.morton.org`): the site's own certificate has
  expired ("certificate has expired"). Not a policy block. Not usable here
  until Morton renews it; open in a person's browser.
- **Missouri Botanical Garden**: "unable to get local issuer certificate" -
  the server does not send its full certificate chain. Same position.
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

So the network allowlist is not what blocks the first five sites; adding hosts
would not help. Tell checkers to skip them rather than try.
