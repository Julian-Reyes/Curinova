# Verification: Brazil’s strange landscapes

- Verifier: Codex (GPT-6), separate from the writer session
- Instructions: `verify-v2`
- Date: 2026-12-03
- Scope: first pass of `cluster_brazil_landscapes` from writer commit `27abab8`; six ticked lessons, both locales, 16 claim instances and 24 quiz questions.
- Sources: 14 distinct saved snapshots checked with surrounding text. Every cited excerpt is present; each high-stakes claim cites two different publishers.
- Claim verdicts for this trail: **14 supported, 2 partial, 0 unsupported, 0 pending**. Both partial verdicts are `amazon_no_bridge.c1`.
- Coverage and quizzes: all 24 quiz answers are unambiguous, but the Lençóis and Amazon bridge lessons have the claim or quiz gaps described below. `cardText` is intentionally absent at this stage.
- Locales: no material disagreements in mechanisms, numbers, dates or names.
- Quality bar: no sensationalism or individualized advice. The earthquake and Amazon bridge lessons avoid absolute impossibility claims.

## Blockers

**The trail does not have zero blockers.** The writer needs to repair these issues in both locales:

- **Blocker — coverage and quiz:** `content/drafts/lessons/lencois_lagoons/variant.en.json`, `cardBlocks`, and `content/drafts/lessons/lencois_lagoons/variant.pt-BR.json`, `cardBlocks`. The prose says many lagoons are temporary and dry up in the dry season, but `c1` covers only formation by seasonal rain. `quiz.en.json` and `quiz.pt-BR.json` in that lesson, question `q_lencois_lagoons_2`, link only to `c1`, which does not establish that not all lagoons last year-round. The saved NASA snapshot supports seasonal drying; add claim coverage and align the quiz.
- **Blocker — partial high-stakes claim and quiz:** `content/drafts/lessons/amazon_no_bridge/variant.en.json`, `c1`, and `content/drafts/lessons/amazon_no_bridge/variant.pt-BR.json`, `c1`. Both saved publishers support no bridge across the Amazon’s main channel, but only the Deccan Herald snapshot mentions the bridge across the Negro at Manaus. That tributary detail is a material part of `c1` and is the answer to `q_amazon_no_bridge_1` in `quiz.en.json` and `quiz.pt-BR.json`. It needs adequate independent support or a separately scoped claim and quiz mapping.

Recheck changed claims and their support, dependent card and deep dive passages, both quiz questions named above, and both locale counterparts after writer repair.

## Editorial notes

- `content/drafts/lessons/amazon_no_bridge/variant.en.json` and `variant.pt-BR.json`, `reviewAfter`: both are `null`. Whether the main channel remains unbridged can change; set a review date when the writer repairs the lesson.

## Draft checks

- `pnpm content:check-drafts`: exit 0; whole repository: 146 draft variants, 318 supported, 4 partial, 0 unsupported, 0 not verified yet. Two partial verdicts belong to this trail and two to Life in the ocean. The checker warns that the three-lesson Germs trail and four-lesson Senses trail fall below the usual size; the batch 4 handoff explicitly accepts trails under five lessons. Drafts pass mechanically.
- `pnpm content:dedupe`: exit 0; still flags the `brazilian_in_space` / published `marcos_pontes` pair in both locales, outside this trail.

The trail needs writer repair and a targeted recheck before founder review. Founder review and publication remain separate.
