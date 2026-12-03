# Verification: Living in space

- Verifier: Codex (GPT-6), separate from the writer sessions
- Instructions: `verify-v2`
- Date: 2026-12-02
- Scope: first pass of `cluster_living_in_space` from writer commit `d98d6a1`; six lessons, both locales, 24 claim instances and 24 quiz questions.
- Sources: 13 distinct saved snapshots checked with surrounding text. All cited excerpts are present, and high-stakes claims have support from two publishers.
- Claim verdicts: **24 supported, 0 partial, 0 unsupported, 0 pending**.
- Quizzes: **24 checked, 0 ambiguous answers**; correct options and explanations follow from their linked claims.
- Locales: no material disagreements between the new pt-BR and en variants.
- Quality bar: no sensationalism or individualized medical advice. The body-effects lesson describes general risks and variation between crew members.

## Blockers

1. `content/drafts/lessons/brazilian_in_space/variant.en.json` and `variant.pt-BR.json` (duplicate; both locales): the new lesson’s main answer, narrative, and first quiz repeat the published `content/lessons/marcos_pontes` lesson: Marcos Pontes was the first Brazilian in space on the 2006 Missão Centenário to the ISS. `pnpm content:dedupe` flags the pair at 0.62 (en) and 0.66 (pt-BR). The added eight-day stay and eight experiments do not give it a distinct core question. The founder has been asked whether to replace the slot, reframe it around a distinct angle, or keep both.

**The trail does not have zero blockers.** It is not ready for founder review until the overlap is resolved.

## Editorial notes

1. `content/drafts/lessons/brazilian_in_space/variant.en.json` and `variant.pt-BR.json`, `cardBlocks[1]` (coverage, editorial if the lesson is retained): the Brazilian–Russian agency cooperation and its stated benefit for Brazilian research are substantive historical details absent from `c1` and `c2`. The AEB snapshot supports the cooperation; add claim coverage if this content remains.
2. `content/drafts/lessons/brazilian_in_space/variant.en.json` and `variant.pt-BR.json`, `cardBlocks[0]` (editorial if retained): the new lesson says March 30, while the published lesson says March 29 in Brasília time. The NASA snapshot supports March 30; specifying the time zone would prevent an apparent contradiction between the lessons.
3. `content/drafts/lessons/eating_in_space/variant.en.json` and `variant.pt-BR.json`, `c2.support` (editorial): the two excerpts come from the same ESA snapshot and count as one publisher. This claim is not marked high-stakes, and both details are supported.

## Draft checks

- `pnpm content:check-drafts`: exit 0; whole repository: 66 draft variants, 170 supported, 0 partial, 0 unsupported, 0 not verified yet; drafts pass.
- `pnpm content:dedupe`: exit 0; flagged the new `brazilian_in_space` lesson against published `marcos_pontes` in both locales (0.62 en, 0.66 pt-BR).

Founder review and publication remain separate.
