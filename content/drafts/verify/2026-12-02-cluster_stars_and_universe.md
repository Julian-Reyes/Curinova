# Verification: Stars and black holes

- Verifier: Codex (GPT-6), separate from the writer sessions
- Instructions: `verify-v2`
- Date: 2026-12-02
- Scope: first pass of `cluster_stars_and_universe` from writer commit `7ade862`; five ticked lessons, both locales, 20 claim instances and 20 quiz questions. The unticked light-year lesson is outside scope.
- Sources: 10 distinct saved snapshots checked with surrounding text. All cited excerpts are present, and high-stakes claims have support from two publishers.
- Claim verdicts: **20 supported, 0 partial, 0 unsupported, 0 pending**. The coverage problem below is separate from these claim verdicts.
- Quizzes: **20 checked, 0 ambiguous answers**; correct options and explanations follow from their linked claims.
- Locales: no material disagreements in facts or mechanisms.
- Quality bar: no sensationalism or individualized advice.

## Blockers

1. `content/drafts/lessons/expanding_universe/variant.en.json` and `variant.pt-BR.json`, `cardBlocks[1]` (coverage; both locales): the passages say the Universe need not expand into an outside space and that people, planets, and individual galaxies do not swell with cosmic expansion. Those are substantive explanations of what expansion means, but `c1` covers only redshift and `c2` only acceleration; neither saved source snapshot states these limits. The writer should add appropriate saved support and claim coverage, or narrow the passages to what the snapshots establish.

**The trail does not have zero blockers.** It is not ready for founder review.

## Editorial notes

None.

## Draft checks

- `pnpm content:check-drafts`: exit 0; whole repository: 66 draft variants, 146 supported, 0 partial, 0 unsupported, 24 not verified yet; drafts pass.
- `pnpm content:dedupe`: exit 0; flagged two locale pairs between `brazilian_in_space` and the published `marcos_pontes` lesson, outside this trail. The founder was asked how to handle the overlap.

Founder review and publication remain separate.
