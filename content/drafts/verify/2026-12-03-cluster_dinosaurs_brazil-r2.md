# Reverification: Dinosaurs and ancient life in Brazil

- Verifier: Codex (GPT-6), separate from the writer session
- Instructions: `verify-v2`
- Date: 2026-12-03
- Scope: targeted recheck of `cluster_dinosaurs_brazil` after writer repair `4b4ef23`, following the first-pass blocker report `2026-12-03-cluster_dinosaurs_brazil.md`. The repair changed claims and quiz links in five lessons and narrowed the terror-bird prose and second quiz in both locales. The dinosaur-colour lesson is unchanged.
- Sources: 16 distinct saved snapshots across the trail. Every changed or new claim was checked against its saved excerpts with surrounding text; all excerpts match. Each high-stakes claim has substantive support from two different publishers.
- Claim verdicts for this trail: **28 supported, 0 partial, 0 unsupported, 0 pending**. Ten unchanged supported verdicts stand; the two revised terror-bird `c1` claims and 16 new claim instances are supported.
- Coverage: the added claims cover Rio Grande do Sul and the limits of the fossil record, bird survival, the T. rex branch, terror-bird size, flight and predation, and pterosaur classification. The dependent card and deep dive passages were rechecked. `cardText` is intentionally absent at this stage.
- Quizzes: the repaired claim links and narrowed terror-bird question follow from their supported claims in both locales. **24 checked overall, 0 ambiguous answers.**
- Locales: no material disagreements in mechanisms, numbers, dates or names.
- Quality bar: no sensationalism or individualized advice. The role of volcanism in dinosaur extinction remains qualified as debated.

## Blockers

None. **The trail has zero blockers.** The first-pass evidence, coverage and quiz blockers are resolved.

## Editorial notes

None.

## Draft checks

- `pnpm content:check-drafts`: exit 0; whole repository: 146 draft variants, 266 supported, 0 partial, 0 unsupported, 56 not verified yet. The pending claims are in other trails. The checker warns that the three-lesson Germs trail and four-lesson Senses trail fall below the usual size; the batch 4 handoff explicitly accepts trails under five lessons. Drafts pass.
- `pnpm content:dedupe`: exit 0; still flags the `brazilian_in_space` / published `marcos_pontes` pair in both locales, outside this trail.

This trail is ready for founder review; founder review and publication remain separate.
