# Rules for an "Ecosystem connections" section (UVM Trees site)

A section on each species page about what eats the plant, lives on or in it, and what it does to the ground and the forest around it. Plain prose for a general reader, no jargon, no bullet points. Read $WORK/examples.txt first for the voice (one introduced tree, one native).

## Superseded length rules (owner, 9 December 2026)
Length now follows the material; see docs/ECOSYSTEM-CONNECTIONS.md, "How a section is judged". The LENGTH targets below are history. Tallamy genus counts go only on native species.

## Structure (one species = one set of rows)
- ONE summary paragraph (heading blank): 3 sentences, names the main connections in plain words. Each point is then taken up under a subhead.
- Then 3 subheads (4 only for a native with plenty to say), each ONE paragraph. Sentence-case subheads, chosen from this list: Pollinators and insects; Wildlife food; Wildlife shelter; Wildlife habitat; Soil and nutrient cycling; Forest structure; Light and competition; Floodplains; Stream banks; Insects and fungi; Insects; Forest food web; Wildlife food and shelter; Browse; Soil and fungi. Two topics may share one (Insects and fungi). No narrow species-specific subheads. Order by what matters most for the species.
- LENGTH, whole section (summary + paragraphs), counted in characters:
  * kind native-elsewhere, TREES (plant_type deciduous-tree or evergreen-tree): 1,500-2,000 (summary ~300, paragraphs 300-500).
  * kind native-elsewhere, NON-TREES (shrub, vine, fern/perennial, grass; owner, 6 December 2026): 1,100-1,500, same as the foreign-introduced range. Substantive and shorter beats long and thin; do not pad.
  * kind foreign-introduced or invasive: 1,100-1,500 (summary ~250, paragraphs 250-400). These plants simply have fewer connections here; do not pad.
  * kind hybrid-or-cultivar-no-parent: 1,100-1,500, drawing on both parents (or the genus) and saying so.

## Content rules
- Do NOT repeat what the page already says: the context file lists the description, fun fact, Worth knowing facts, Know it by notes, habitat and pests line. A section may take up a subject the page touches, from a further or different side, never the same sentence again.
- Say what a study found and where ("in a Norwegian study", "near Chicago") only when the place is part of the finding. Do not add a state, county or site just to sound concrete ("under old-field pine in North Carolina", "in eastern Kansas"); state the general point instead.
- No vague hedges ("one idea is that", "it has been suggested", "some think"). Where a source only hypothesizes, say so and name the source ("The Forest Service suggests ..."), or leave the sentence out.
- **Do not credit a source in the prose as a habit** (owner, 7 December 2026). Sources go in the `source` and `source_url` columns, never in every sentence (the page shows them as numbered footnotes and a Sources list, so write each `source` name as a reader should see it): no "NC State says...", "NC State tags...", "NC State lists...". Name a source in the text only where a single study or an unsettled question makes it part of the finding ("in one Norwegian study", "the Forest Service suggests"), and then at most once or twice in a section. When the only source for a claim is a plant database, state the claim plainly, or say "references disagree" where they do. A database tag that names no animal ("wildlife food source") is not a finding to repeat; say what is known or say little.
- **No database wording** (owner, 7 December 2026). Plant databases carry labels ("wildlife food source", "attracts pollinators", "bee friendly", "bird friendly", "tagged for bees") that name no animal, no plant part and no observation. Never turn a label into a sentence, with or without the database's name. Write the finding: which animal, eating or visiting what, where. Where only the label exists, say what is not known ("bees are reported to visit it, though which kinds is not recorded") or leave it out. Every sentence must make sense to a visitor who has never seen the database; also never start a sentence "It lists ...", "It says ..." with "It" standing for a source.
- Counts as the source gives them, saying what they count (Tallamy's caterpillar counts are for a whole genus: "maples as a group, about 285 kinds").
- Partners by common name (rosy maple moth, wood thrush). Name real animals, insects and fungi; do not invent.
- Kind native-elsewhere ("introduced" is measured from Vermont): write it as a native species, on its connections where it grows wild; add a line on how it does planted outside its range only where a source says.
- Kind foreign-introduced: each paragraph starts with what the plant does in North America, then widens to its home range as far as it deserves. Where the tree does little here, the summary says so plainly.
- Kind invasive: what it does to the places it invades, with a line on its home range only where that adds something.
- Cultivars/varieties with their own pages borrow this section. For each row set cultivars to yes unless the paragraph would be false for them (e.g. a seedless or sterile selection: a fruit/seed paragraph is "no"; the summary is "no" if nothing is lent). Use blank only when the species has no such cultivars.
- Do not state anything you are not fairly sure of; a thinner section is better than a wrong one.

## Output
Write ONE JSON file per species (path given in your task): {"taxon_id": "...", "kind": "...", "rows": [{"heading": "", "text": "...", "cultivars": "yes|no|"}, ...], "notes": "anything you are unsure of, claim by claim, so the checker knows where to look"}. The first row is the summary (heading ""). Keep text plain ASCII-friendly punctuation except normal quotes/apostrophes; no markdown.
