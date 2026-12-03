# Reverification: Stars and black holes

- Verifier: Codex (GPT-6), separate from the writer session
- Instructions: `verify-v2`
- Date: 2026-12-03
- Scope: targeted recheck of `expanding_universe` in writer commit `1f8cf91` against `2026-12-02-cluster_stars_and_universe.md`. Its two locales' new claims, saved snapshots and surrounding text, card and deep dive passages, and all four quiz questions were checked. The other ticked lessons retain their first-pass verdicts; the unticked light-year lesson remains outside scope.
- Claim verdicts for the ticked trail: **24 supported, 0 partial, 0 unsupported, 0 pending** across five lessons and both locales. Every added excerpt is verbatim in a hash-matching snapshot. `c3` has Berkeley and Maryland support; `c4` has Yale and Cal Poly support.
- Coverage and quizzes: `c3` now covers the absence of a required outside space and `c4` covers bound objects not growing with expansion. The card and deep dive have claim coverage. Both questions in each locale link to the correct `c1` or `c2`, with one unambiguous answer each.
- Locales and quality bar: the two new explanations and quiz answers agree across pt-BR and en; no new quality issue was found.

## Blockers

**The trail has zero blockers.** The first-pass coverage blocker is resolved.

## Editorial notes

None.

## Draft checks

- `pnpm content:check-drafts`: exit 0; whole repository: 144 draft variants, 340 supported, 0 partial, 0 unsupported, 0 not verified yet; two unrelated short-trail warnings.
- `pnpm content:validate`: exit 0; 8 topics, 18 trails, 97 concepts, 194 lesson variants, 460 quiz questions, 579 sources; 191 warnings.
- `pnpm content:dedupe`: exit 0; no near-duplicate lessons.

The trail is ready for founder review. Founder review and publication remain separate.
