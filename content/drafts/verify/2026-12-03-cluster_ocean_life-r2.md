# Reverification: Life in the ocean

- Verifier: Codex (GPT-6), separate from the writer session
- Instructions: `verify-v2`
- Date: 2026-12-03
- Scope: targeted recheck of the Ocean repairs in writer commit `85358a2`, against the first-pass report `2026-12-03-cluster_ocean_life.md`. The four affected lessons were checked in both locales: changed claims, saved source snapshots and surrounding text, card and deep dive passages, and all dependent quizzes. Unchanged claims and snapshots retain their first-pass verdicts.
- Claim verdicts for the full trail: **28 supported, 0 partial, 0 unsupported, 0 pending** across five lessons and both locales. All new excerpts appear verbatim in hash-matching saved snapshots; the new high-stakes vent claim has support from NOAA and USGS.
- Coverage and quizzes: the sea-salt lesson now covers seafloor mineral inputs, evaporation, ion removal, and local salinity variation with claims `c2`–`c6`. Quiz 2 links to evaporation claim `c3`. The seafloor lesson now identifies **28.7%** as Seabed 2030's reported mapped share without treating it as direct sonar coverage; claim `c3`, the dependent passages, and both quiz questions reflect the mixed contributed data. The answers remain unambiguous.
- Locales: no material disagreement in the repaired mechanisms, figure, or quiz answers. `cardText` is intentionally absent.
- Quality bar: no new sensationalism or individualized advice.

## Blockers

**The trail has zero blockers.** The two first-pass blockers are resolved.

## Editorial notes

None. The seafloor lesson now has a `reviewAfter` date for its changing mapping percentage.

## Draft checks

- `pnpm content:check-drafts`: exit 0; whole repository: 146 draft variants, 338 supported, 0 partial, 0 unsupported, 0 not verified yet. Only the accepted short-trail warnings remain.
- `pnpm content:dedupe`: exit 0; flags only the existing `brazilian_in_space` / published `marcos_pontes` pair in both locales, outside this trail.

The trail is ready for founder review. Founder review and publication remain separate.
