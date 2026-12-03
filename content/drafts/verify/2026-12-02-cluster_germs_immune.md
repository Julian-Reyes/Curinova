# Verification: Germs and your immune system

- Verifier: Codex (GPT-6), separate from the writer session
- Instructions: `verify-v2`
- Date: 2026-12-02
- Scope: first pass of `cluster_germs_immune` from writer commit `f330d57`; three ticked lessons, both locales, 14 claim instances and 12 quiz questions. Unticked lessons are outside scope.
- Sources: 12 distinct saved snapshots checked with surrounding text. All cited excerpts are present; each high-stakes claim has substantive support from two different publishers.
- Claim verdicts for this trail: **14 supported, 0 partial, 0 unsupported, 0 pending**.
- Coverage: substantive facts in the available card bodies, takeaways and deep dives map to claims. `cardText` is intentionally absent at this stage.
- Quizzes: **12 checked, 0 ambiguous answers**; correct options and explanations follow from their claims.
- Locales: no material disagreements in mechanisms, numbers, dates or names.
- Quality bar: no sensationalism or individualized medical advice. The winter-colds lesson marks the real-world effect of humidity as uncertain.

## Blockers

None. **The trail has zero blockers.**

## Editorial notes

None.

## Draft checks

- `pnpm content:check-drafts`: exit 0; whole repository: 146 draft variants, 204 supported, 0 partial, 0 unsupported, 96 not verified yet. The pending claims are in other trails. The checker warns that this three-lesson trail and the four-lesson Senses trail fall below the usual size; the batch 4 handoff explicitly accepts trails under five lessons. Drafts pass.
- `pnpm content:dedupe`: exit 0; still flags the `brazilian_in_space` / published `marcos_pontes` pair in both locales, outside this trail.

This trail is ready for founder review; founder review and publication remain separate.
