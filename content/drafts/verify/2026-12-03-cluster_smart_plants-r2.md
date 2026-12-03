# Reverification: Plants are smarter than you think

- Verifier: Codex (GPT-6), separate from the writer session
- Instructions: `verify-v2`
- Date: 2026-12-03
- Scope: targeted recheck of `cluster_smart_plants` after writer repair `9329d17`, following the first-pass blocker report `2026-12-03-cluster_smart_plants.md`. The repair changed only the Amazon lesson's claims, source list and second quiz claim links in both locales; its prose and the other four lessons are unchanged.
- Sources: all three new claims in each locale were checked against their saved excerpts with surrounding text, including the added WWF snapshot. All excerpts match. The trail now uses 11 distinct saved snapshots.
- Claim verdicts for this trail: **18 supported, 0 partial, 0 unsupported, 0 pending**. The unchanged 12 verdicts stand; six new claim instances are supported.
- Coverage: carbon storage, rainfall or water regulation, and biodiversity in the Amazon card and deep dive now map to `c2`, `c3` and `c4`. `cardText` is intentionally absent at this stage.
- Quizzes: the second Amazon question in each locale now links to those supported claims. Its answer and explanation follow; the other 18 quiz instances are unchanged and retain their first-pass review. **20 checked overall, 0 ambiguous answers.**
- Locales: the new claims and quiz links agree on material facts in pt-BR and en.
- Quality bar: the repair adds no sensationalism or individualized advice.

## Blockers

None. **The trail has zero blockers.** The first-pass Amazon coverage and quiz blockers are resolved.

## Editorial notes

None.

## Draft checks

- `pnpm content:check-drafts`: exit 0; whole repository: 146 draft variants, 248 supported, 2 partial, 0 unsupported, 56 not verified yet. The two partial verdicts belong to the Dinosaurs trail; the pending claims are in other trails. The checker warns that the three-lesson Germs trail and four-lesson Senses trail fall below the usual size; the batch 4 handoff explicitly accepts trails under five lessons. Drafts pass.
- `pnpm content:dedupe`: exit 0; still flags the `brazilian_in_space` / published `marcos_pontes` pair in both locales, outside this trail.

This trail is ready for founder review; founder review and publication remain separate.
