# Verification: Dinosaurs and ancient life in Brazil

- Verifier: Codex (GPT-6), separate from the writer session
- Instructions: `verify-v2`
- Date: 2026-12-03
- Scope: first pass of `cluster_dinosaurs_brazil` from writer commit `5ac3721`; all six ticked lessons, both locales, 12 claim instances and 24 quiz questions.
- Sources: 12 distinct saved snapshots checked with surrounding text. Every cited excerpt is present.
- Claim verdicts for this trail: **10 supported, 2 partial, 0 unsupported, 0 pending**. Both partial verdicts are `terror_bird.c1`.
- Coverage and quizzes: all 24 answers are unambiguous, but several substantive facts in prose and quizzes are not covered by their linked claims; see blockers.
- Locales: no material disagreements in mechanisms, numbers, dates or names.
- Quality bar: no sensationalism or individualized advice. The extinction lesson marks the role of volcanism as debated.

## Blockers

**The trail does not have zero blockers.** The writer needs to repair the following in both locales:

- **Blocker — partial high-stakes claim:** `content/drafts/lessons/terror_bird/variant.en.json`, `c1`, and `content/drafts/lessons/terror_bird/variant.pt-BR.json`, `c1`. The Florida Museum snapshot supports both near-three-meter birds and small species. The Vienna museum snapshot supports the large size but does not substantiate the small-species part. This material size contrast has support from only one publisher.
- **Blocker — coverage and quiz:** `content/drafts/lessons/oldest_dinosaurs_brazil/variant.en.json`, `cardBlocks` and `c1`; `content/drafts/lessons/oldest_dinosaurs_brazil/variant.pt-BR.json`, `cardBlocks` and `c1`; and `quiz.en.json` / `quiz.pt-BR.json` in the same lesson, questions `q_oldest_dinosaurs_brazil_1` and `q_oldest_dinosaurs_brazil_2`. The claim names only southern Brazil, while quiz 1 requires Rio Grande do Sul; the prose and quiz 2 also rely on the distinction between the oldest known fossil and the first dinosaur to evolve. Those material answers need explicit claim coverage. The existing snapshots support the distinction about an incomplete fossil record, but only the UFSM snapshot names the state and Santa Maria Formation.
- **Blocker — coverage and quiz:** `content/drafts/lessons/dinosaur_extinction/variant.en.json`, `cardBlocks`; `content/drafts/lessons/dinosaur_extinction/variant.pt-BR.json`, `cardBlocks`; and `quiz.en.json` / `quiz.pt-BR.json` in the same lesson, question `q_dinosaur_extinction_2`. The prose and correct quiz answer say bird lineages survived, but `c1` addresses only the impact and volcanic uncertainty. Add supported claim coverage and link the quiz to it.
- **Blocker — coverage and quiz:** `content/drafts/lessons/birds_are_dinosaurs/variant.en.json`, `cardBlocks`; `content/drafts/lessons/birds_are_dinosaurs/variant.pt-BR.json`, `cardBlocks`; and `quiz.en.json` / `quiz.pt-BR.json` in the same lesson, question `q_birds_are_dinosaurs_2`. The linked `c1` establishes theropod ancestry but does not establish that T. rex was a different branch rather than a direct ancestor. The Natural History Museum snapshot says so; the claim and quiz mapping need to reflect it.
- **Blocker — coverage and quiz:** `content/drafts/lessons/terror_bird/variant.en.json`, `cardBlocks`; `content/drafts/lessons/terror_bird/variant.pt-BR.json`, `cardBlocks`; and `quiz.en.json` / `quiz.pt-BR.json` in the same lesson, question `q_terror_bird_2`. The prose and quiz say phorusrhacids could not fly, but the linked size claim `c1` says nothing about flight. Add supported claim coverage and link the quiz to it.
- **Blocker — coverage, evidence and quiz:** `content/drafts/lessons/araripe_fossils/variant.en.json`, `cardBlocks`; `content/drafts/lessons/araripe_fossils/variant.pt-BR.json`, `cardBlocks`; and `quiz.en.json` / `quiz.pt-BR.json` in the same lesson, question `q_araripe_fossils_2`. The prose and quiz say pterosaurs were flying reptiles, not dinosaurs, but `c1` covers only fossil diversity. The cited snapshots mention pterosaurs without directly explaining that classification. Add claim coverage with adequate saved-source support and link the quiz to it.

Recheck any new or changed claims, their support, the dependent prose and quizzes, and both locale counterparts after writer repair.

## Editorial notes

None.

## Draft checks

- `pnpm content:check-drafts`: exit 0; whole repository: 146 draft variants, 242 supported, 2 partial, 0 unsupported, 62 not verified yet. The pending claims are in other trails. The checker warns that the three-lesson Germs trail and four-lesson Senses trail fall below the usual size; the batch 4 handoff explicitly accepts trails under five lessons. Drafts pass mechanically.
- `pnpm content:dedupe`: exit 0; still flags the `brazilian_in_space` / published `marcos_pontes` pair in both locales, outside this trail.

The trail needs writer repair and a targeted recheck before founder review. Founder review and publication remain separate.
