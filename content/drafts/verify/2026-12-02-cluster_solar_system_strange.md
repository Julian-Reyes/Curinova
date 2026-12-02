# Verification: Solar system’s strangest

- Verifier: Codex (GPT-6), separate from the writer sessions
- Instructions: `verify-v2`
- Date: 2026-12-02
- Scope: first pass of `cluster_solar_system_strange` from writer commit `31fc2f8`; six lessons, both locales, 24 claim instances and 24 quiz questions.
- Sources: 13 distinct saved snapshots checked with surrounding text. Every cited excerpt is present; high-stakes claims have support from two publishers.
- Claim verdicts: **24 supported, 0 partial, 0 unsupported, 0 pending**. These verdicts judge the claim texts; the card-level coverage gaps below remain blockers.
- Quizzes: **24 checked, 0 ambiguous answers**; correct options and explanations follow from their linked claims.
- Locales: the Saturn origin examples differ materially, as noted below. Other material facts agree.
- Quality bar: no sensationalism or individualized advice. The Saturn origin and Europa life questions are qualified as open.

## Blockers

1. `content/drafts/lessons/saturn_rings/variant.en.json` and `variant.pt-BR.json`, `cardBlocks[1]` (coverage; both locales): a disrupted moon is presented as a proposed ring origin, but none of this lesson’s saved snapshots mentions that proposal. The pt-BR passage also adds material that never became a moon as a second proposal; that is absent from the English version and from the saved snapshots. These are material assertions outside `c2` (“age and origin debated”). The writer should source and claim the proposals, or remove them; align the locale counterparts.
2. `content/drafts/lessons/life_on_europa/variant.en.json` and `variant.pt-BR.json`, `cardBlocks[0]` and `deepDiveBlocks[1]` (coverage; both locales): the Webb carbon dioxide finding and its proposed link to Europa’s ocean are material evidence in this lesson, but neither `c1` nor `c2` checks that observation or the ocean link. The ESA snapshot discusses it, so the writer should add an explicit claim with appropriate support or remove the detail.

**The trail does not have zero blockers.** It is not ready for founder review.

## Editorial notes

1. `content/drafts/lessons/venus_hotter_than_mercury/variant.en.json` and `variant.pt-BR.json`, `cardBlocks[0]` (editorial): “traps incoming energy” / “retém a energia recebida” is less precise than the cited ESA explanation, in which the atmosphere slows the escape of outgoing energy. The next card passage and deep dive describe that mechanism correctly.

## Draft checks

- `pnpm content:check-drafts`: exit 0; whole repository: 66 draft variants, 126 supported, 0 partial, 0 unsupported, 44 not verified yet; drafts pass.
- `pnpm content:dedupe`: exit 0; flagged two locale pairs for the new `brazilian_in_space` lesson against the published `marcos_pontes` lesson, outside this trail. The founder was asked how to handle that overlap.

Founder review and publication remain separate.
