# Ecosystem connections: helper kit

Used for the 5 December 2026 campus batch (72 species). `$WORK` is any scratch
folder (a session's scratchpad); make `drafts/`, `checked/` and `ctx/` in it.

1. `python3 scripts/ecology-tools/mkctx.py $WORK <ids>` writes each page's existing text.
2. Drafter (Sonnet, no web): reads `rules.md` and `examples.txt`, writes `$WORK/drafts/<id>.json`.
3. Checker (Sonnet; Opus only for heavily planted species): reads `checker.md`, writes `$WORK/checked/<id>.json`.
4. `python3 scripts/ecology-tools/assemble.py $WORK <ids>`, then `npm run data`, `npm run build`, `npx vitest run`.

Replace `$WORK` in the agents' prompts with the real path. Drafts and checks
write to separate files per species, so helpers never overwrite each other;
tell each helper not to touch other files (two helpers once clobbered each
other's scripts). Run at most two or three helpers at a time.
