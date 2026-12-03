# Verification: Plants are smarter than you think

- Verifier: Codex (GPT-6), separate from the writer session
- Instructions: `verify-v2`
- Date: 2026-12-03
- Scope: first pass of `cluster_smart_plants` from writer commit `07c2f8e`; five ticked lessons, both locales, 12 claim instances and 20 quiz questions. The unticked Brazil nut lesson is outside scope.
- Sources: 10 distinct saved snapshots checked with surrounding text. All cited excerpts are present; each existing high-stakes claim has substantive support from two different publishers.
- Claim verdicts for this trail: **12 supported, 0 partial, 0 unsupported, 0 pending**.
- Coverage: four lessons have complete substantive claim coverage. The Amazon lesson has a material gap in both locales.
- Quizzes: all 20 answers are unambiguous, but the Amazon lesson's second question in each locale cites a claim that does not support its answer or explanation.
- Locales: no material disagreements in mechanisms, numbers, dates or names.
- Quality bar: no sensationalism or individualized advice. The plant-signaling lesson does not imply conscious intent.

## Blockers

**The trail does not have zero blockers.** One underlying claim-coverage issue affects both locales and their second quiz questions:

- **Blocker — coverage:** `content/drafts/lessons/amazon_lungs_myth/variant.en.json`, `cardBlocks`, `deepDiveBlocks`: the forest's roles in carbon storage, rainfall or water regulation, and biodiversity are material assertions, but `c1` checks only the oxygen balance. Add appropriately supported claim coverage for those roles.
- **Blocker — coverage:** `content/drafts/lessons/amazon_lungs_myth/variant.pt-BR.json`, `cardBlocks`, `deepDiveBlocks`: the same material assertions lack claim coverage in Portuguese.
- **Blocker — quiz:** `content/drafts/lessons/amazon_lungs_myth/quiz.en.json`, `q_amazon_lungs_myth_2__en.claimIds` and `explanation`: the answer that the forest remains important, and the carbon, water, and biodiversity explanation, do not follow from the cited oxygen-only claim `c1`. Link the question to supported claim coverage after the writer adds it.
- **Blocker — quiz:** `content/drafts/lessons/amazon_lungs_myth/quiz.pt-BR.json`, `q_amazon_lungs_myth_2__pt-BR.claimIds` and `explanation`: the same question and explanation do not follow from `c1` in Portuguese.

The Amazon oxygen claim itself is supported. Recheck any new claims and both dependent quiz questions after the writer repairs them.

## Editorial notes

None.

## Draft checks

- `pnpm content:check-drafts`: exit 0; whole repository: 146 draft variants, 232 supported, 0 partial, 0 unsupported, 68 not verified yet. The pending claims are in other trails. The checker warns that the three-lesson Germs trail and four-lesson Senses trail fall below the usual size; the batch 4 handoff explicitly accepts trails under five lessons. Drafts pass mechanically.
- `pnpm content:dedupe`: exit 0; still flags the `brazilian_in_space` / published `marcos_pontes` pair in both locales, outside this trail.

The trail needs writer repair and a targeted recheck before founder review. Founder review and publication remain separate.
