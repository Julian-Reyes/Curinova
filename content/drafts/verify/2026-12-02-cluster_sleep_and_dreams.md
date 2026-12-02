# Verification: Sleep and dreams

- Verifier: Codex (GPT-6), separate from the writer session
- Instructions: `verify-v2`
- Date: 2026-12-02
- Scope: first pass of `cluster_sleep_and_dreams` from writer commit `7aa5864`; five lessons, both locales, 30 claim instances and 20 quiz questions.
- Sources: 14 distinct saved snapshots checked; all cited excerpts are present. The high-stakes source gap below requires a writer repair.
- Claim verdicts: **28 supported, 2 partial, 0 unsupported, 0 pending**.
- Coverage: substantive facts in the available card bodies, takeaways and deep dives map to claims. `cardText` is intentionally absent at this stage.
- Quizzes: **20 checked, 0 ambiguous answers**. The proposed-role question in `why_we_dream` depends on `c2`, whose independent support is incomplete.
- Locales: no material disagreements in mechanisms, numbers or names.
- Quality bar: no sensationalism or individualized medical advice. The dream lesson presents its explanations as hypotheses, and the sleep-loss lesson marks the hormone evidence as mixed.

## Blockers

1. `content/drafts/lessons/why_we_dream/variant.en.json` and `variant.pt-BR.json`, `c2` (`partial`, high-stakes; both locales): the claim says memory processing and rehearsal are proposed roles of dreaming. The Cleveland Clinic snapshot explicitly says this. The second cited snapshot (`src_pmc_ncbi_nlm_nih_gov_articles_797448`) names a threat-simulation theory and says some dreams relate to recent memories, but does not state that dreams process memories or rehearse situations. It therefore does not independently support the claim's proposed roles. The writer should supply a saved source passage from a second publisher that explicitly supports the roles, or narrow and re-source the claim and dependent passages and quiz.

**The trail does not have zero blockers.** It is not ready for founder review.

## Editorial notes

1. `content/drafts/lessons/sleep_loss_hunger/variant.en.json` and `variant.pt-BR.json`, `title` (editorial): “a sleepless night” / “uma noite sem dormir” suggests one night without sleep, whereas the cited results chiefly concern shorter sleep over multiple nights. The bodies correctly discuss sleep restriction and qualify the outcome; a title about short sleep would fit their evidence more closely. The English title also presupposes increased hunger where the Portuguese title says it _can_ occur.
2. `content/drafts/lessons/sleep_paralysis/variant.en.json` and `variant.pt-BR.json`, `c3.support` (editorial): two excerpts from the same Cleveland Clinic snapshot are listed separately. They support different parts of the claim but count as one publisher; the NHS snapshot supplies the independent support.

## Draft checks

- `pnpm content:check-drafts`: exit 0; whole repository: 22 draft variants, 70 supported, 2 partial, 0 unsupported, 0 not verified yet; drafts pass.
- `pnpm content:dedupe`: exit 0; no near-duplicate lessons.

Founder review and publication remain separate.
