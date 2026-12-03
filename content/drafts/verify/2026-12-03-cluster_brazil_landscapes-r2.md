# Reverification: Brazil's strange landscapes

- Verifier: Codex (GPT-6), separate from the writer session
- Instructions: `verify-v2`
- Date: 2026-12-03
- Scope: targeted recheck of the Brazil landscapes repairs in writer commit `fa122ce`, against the first-pass report `2026-12-03-cluster_brazil_landscapes.md`. The two affected lessons were checked in both locales: changed claims, saved source snapshots and surrounding text, card and deep dive passages, and all dependent quizzes. Unchanged claims and snapshots retain their first-pass verdicts.
- Claim verdicts for the full trail: **20 supported, 0 partial, 0 unsupported, 0 pending** across six lessons and both locales. All excerpts appear verbatim in hash-matching saved snapshots. The main-channel claim retains two publishers; the separately scoped Negro River detail has its own supporting claim.
- Coverage and quizzes: Lençóis claim `c2` now covers seasonal drying and supports quiz 2 in both locales. The Amazon bridge claim `c1` now states only the main-channel fact, while new claim `c4` covers the bridge over the Negro at Manaus and supports quiz 1. The dependent passages and other quiz answers remain consistent and unambiguous.
- Locales: no material disagreement in the repaired facts or quiz answers. `cardText` is intentionally absent.
- Quality bar: no new sensationalism or individualized advice.

## Blockers

**The trail has zero blockers.** The two first-pass blockers are resolved.

## Editorial notes

None. The Amazon bridge lesson now has a `reviewAfter` date for its changeable bridge status.

## Draft checks

- `pnpm content:check-drafts`: exit 0; whole repository: 146 draft variants, 338 supported, 0 partial, 0 unsupported, 0 not verified yet. Only the accepted short-trail warnings remain.
- `pnpm content:dedupe`: exit 0; flags only the existing `brazilian_in_space` / published `marcos_pontes` pair in both locales, outside this trail.

The trail is ready for founder review. Founder review and publication remain separate.
