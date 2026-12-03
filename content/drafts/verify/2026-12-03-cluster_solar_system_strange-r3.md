# Reverification: Solar system’s strangest

- Verifier: Codex (GPT-6), separate from the writer session
- Instructions: `verify-v2`
- Date: 2026-12-03
- Scope: targeted recheck of writer commit `14d182f` against `2026-12-03-cluster_solar_system_strange-r2.md`. Both Saturn and Venus variants were reread, including changed card passages, claims, saved source context, deep dives and quizzes. The other four lessons and their locale counterparts were reviewed for content and quiz coherence; unchanged claim verdicts retain the previous verification.
- Claim verdicts: **26 supported, 0 partial, 0 unsupported, 0 pending** across six lessons and both locales. The saved excerpts match their local snapshots.
- Coverage and mechanism: the broad, unsupported gravity explanation was removed from Saturn in both locales. Venus now describes the greenhouse effect as slowing heat escape, consistent with its claims and NASA/ESA source context. Two additional claim coverage gaps are listed below.
- Quizzes and locales: all 24 questions have one unambiguous correct answer, but the second Pluto question does not follow from its linked claim alone. The paired variants agree on material facts.

## Blockers

1. `content/drafts/lessons/pluto_dwarf_planet/variant.en.json` and `variant.pt-BR.json`, `cardBlocks[0]` and `c2` (coverage; both locales): the card says Pluto meets the first two planet criteria but has not cleared its orbital neighborhood. Neither claim states which criterion Pluto fails: `c1` lists the criteria, while `c2` only says Pluto is classified as a dwarf planet. This is the lesson's central explanation. Both second quiz questions ask which criterion Pluto fails but link only to `c2`. Expand `c2` to include the failed criterion with the IAU definition as support, and keep the quiz link aligned.
2. `content/drafts/lessons/venus_hotter_than_mercury/variant.en.json` and `variant.pt-BR.json`, `cardBlocks[2]` and `c1` (coverage; both locales): the takeaway calls Venus the hottest planet in the Solar System, while `c1` only says it is hotter than Mercury. The first quiz also asks which of Venus, Mercury and Mars has the hottest surface but links only to `c1`. NASA's saved Venus source states the stronger fact. Expand the claim to cover the full ranking, or narrow the takeaway and quiz to the claimed comparison.

**The trail has two blockers** and is not yet ready for founder review. Founder approval and publication remain separate.

## Editorial notes

1. `saturn_rings` asks why Saturn has rings, but the lesson chiefly explains what the rings contain and says their origin remains uncertain. A question about what the rings are made of would match the main answer more closely.
2. `life_on_europa` uses "investigates" in English and "foi planejada" in Portuguese for Europa Clipper. NASA says the mission launched in October 2024 and is traveling to Jupiter for a 2030 arrival. Wording that says it is en route to investigate habitability would be clearer in both locales. Source: https://science.nasa.gov/mission/europa-clipper/
3. Several quiz distractors are implausible (for example, "Mars was a star" in `water_on_mars`). More credible alternatives would make recall checks more useful, but the answers are unambiguous.
4. The hero media entries are still temporary illustrations. Pictures are a separate part of founder review.

## Draft checks

- `pnpm content:check-drafts`: exit 0; whole repository: 144 draft variants, 340 supported, 0 partial, 0 unsupported, 0 not verified yet; two unrelated short-trail warnings.
- `pnpm content:dedupe`: exit 0; no near-duplicate lessons.
