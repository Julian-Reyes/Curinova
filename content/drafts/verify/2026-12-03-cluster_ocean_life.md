# Verification: Life in the ocean

- Verifier: Codex (GPT-6), separate from the writer session
- Instructions: `verify-v2`
- Date: 2026-12-03
- Scope: first pass of `cluster_ocean_life` from writer commit `a5e6222`; five ticked lessons, both locales, 16 claim instances and 20 quiz questions. The unticked whale lesson is outside scope.
- Sources: 12 distinct saved snapshots checked with surrounding text. Every cited excerpt is present; each existing high-stakes claim has two different publishers.
- Claim verdicts for this trail: **14 supported, 2 partial, 0 unsupported, 0 pending**. Both partial verdicts are `seafloor_moon_mapping.c2`.
- Coverage and quizzes: all 20 quiz answers are unambiguous, but the sea-salt and seafloor lessons have material claim or evidence gaps described below. `cardText` is intentionally absent at this stage.
- Locales: no material disagreements in mechanisms, numbers, dates or names.
- Quality bar: no sensationalism or individualized advice. The turtle navigation and seafloor comparison are appropriately qualified except for the mapping-method scope below.

## Blockers

**The trail does not have zero blockers.** The writer needs to repair these issues in both locales:

- **Blocker — coverage and quiz:** `content/drafts/lessons/why_sea_salty/variant.en.json`, `cardBlocks`, `deepDiveBlocks`, and `content/drafts/lessons/why_sea_salty/variant.pt-BR.json`, the same fields. Their only claim, `c1`, covers rock weathering and rivers. The prose and takeaway also teach seafloor mineral inputs, evaporation leaving salts behind, and removal or balance of ions. These material mechanisms need claim coverage and adequate saved-source support. `quiz.en.json` and `quiz.pt-BR.json` in that lesson, question `q_why_sea_salty_2`, link only to `c1`, which does not support the evaporation answer or explanation.
- **Blocker — partial claim and misleading scope:** `content/drafts/lessons/seafloor_moon_mapping/variant.en.json`, `c2`, `summary`, `cardBlocks`, `deepDiveBlocks`, and `content/drafts/lessons/seafloor_moon_mapping/variant.pt-BR.json`, the same fields. The Seabed 2030 snapshot supports the April 2026 figure of **28.7% mapped**, but does not establish that all of it had direct, modern higher-detail surveys. It explicitly includes satellite-derived bathymetry among contributed data. The prose treats the percentage as direct survey coverage and contrasts it with indirect mapping, which the cited snapshot does not justify. The linked `q_seafloor_moon_mapping_2` in both quiz files also calls the share “modern coverage.” Correct the scope and recheck both dependent quizzes.

Recheck changed claims and their support, every dependent card and deep dive passage, both quiz questions named above, and both locale counterparts after writer repair.

## Editorial notes

- `content/drafts/lessons/seafloor_moon_mapping/variant.en.json` and `variant.pt-BR.json`, `reviewAfter`: both are `null` despite the dated mapping percentage, which Seabed 2030 updates. Set a review date when the writer repairs the lesson.

## Draft checks

- `pnpm content:check-drafts`: exit 0; whole repository: 146 draft variants, 318 supported, 4 partial, 0 unsupported, 0 not verified yet. Two partial verdicts belong to this trail and two to Brazil’s landscapes. The checker warns that the three-lesson Germs trail and four-lesson Senses trail fall below the usual size; the batch 4 handoff explicitly accepts trails under five lessons. Drafts pass mechanically.
- `pnpm content:dedupe`: exit 0; still flags the `brazilian_in_space` / published `marcos_pontes` pair in both locales, outside this trail.

The trail needs writer repair and a targeted recheck before founder review. Founder review and publication remain separate.
