# Verification: Brain myths

- Verifier: Codex (GPT-6), separate from the writer session
- Instructions: `verify-v2`
- Date: 2026-12-02
- Scope: first pass of `cluster_brain_myths` from writer commit `3ce3e1e`; five ticked lessons, both locales, 30 claim instances and 20 quiz questions. The unticked 10% brain lesson is outside scope.
- Sources: 11 distinct saved snapshots checked with surrounding context. All cited excerpts are present, and each high-stakes claim has substantive support from two different publishers.
- Claim verdicts for this trail: **30 supported, 0 partial, 0 unsupported, 0 pending**.
- Coverage: substantive facts in the available card bodies, takeaways and deep dives map to claims. `cardText` is intentionally absent at this stage.
- Quizzes: **20 checked, 0 ambiguous answers**; correct options and explanations follow from their claims.
- Locales: no material disagreements in mechanisms, dates, numbers or names.
- Quality bar: no sensationalism or individualized advice. The adult neurogenesis lesson qualifies the current evidence and unresolved rate and function; the Mozart, learning-style and brain-training lessons distinguish narrow findings from broader claims.

## Blockers

None. **The trail has zero blockers.**

## Editorial notes

None.

## Draft checks

- `pnpm content:check-drafts`: exit 0; whole repository: 32 draft variants, 100 supported, 0 partial, 0 unsupported, 2 not verified yet. The two pending claim instances belong to `why_we_dream` in the Sleep and dreams trail, outside this verification; Brain myths has none pending. Drafts pass.
- `pnpm content:dedupe`: exit 0; no near-duplicate lessons.

This trail is ready for founder review; founder review and publication remain separate.
