# Decisions

Approved decisions and deviations from `docs/SPEC.md`. When this file and the spec disagree, this file wins. Each entry says what was decided, why, and who decided.

Legend: **Founder** = approved by the founder · **Agent** = implementation choice inside the approved plan (can be revisited any time).

---

## Pending — founder

These are open and **do not block** M1/M2. They must be settled before the public launch.

| #       | Decision                                                                                                                               | Spec     | Notes                                                                                                                                                                                              |
| ------- | -------------------------------------------------------------------------------------------------------------------------------------- | -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| P1      | Final product name and trademark clearance                                                                                             | §0.1     | Working title is now **Curinova** (2026-10-26). Before launch, check INPI (classes 9 and 41), USPTO, app stores, registro.br, .com/.app. Renaming is cheap by design (see "Renaming the product"). |
| ~~P2~~  | ~~License all lesson text CC BY-SA 4.0?~~                                                                                              | §5.6     | **Resolved 2026-10-30 → D21** (all rights reserved).                                                                                                                                               |
| P3      | LGPD legal basis for aggregate analytics (legitimate interest vs consent); is a formal _encarregado_ (data protection officer) needed? | §13, §14 | Analytics are M4.                                                                                                                                                                                  |
| P4      | ECA Digital (Lei 15.211/2025) age policy                                                                                               | §14      | Needed before launch and before accounts (P1).                                                                                                                                                     |
| ~~P5~~  | ~~Final domain → Capacitor appId / bundle ID~~                                                                                         | §9.4     | **Resolved 2026-12-09 → D35:** `dev.julianreyes.lumen`.                                                                                                                                            |
| ~~P6~~  | ~~How should a long card fit small phones?~~                                                                                           | §3.2, D5 | **Resolved 2026-10-26 → D11.**                                                                                                                                                                     |
| ~~P7~~  | ~~How should the onboarding purpose bias the feed?~~                                                                                   | §3.1     | **Resolved 2026-10-26 → D12.**                                                                                                                                                                     |
| ~~P8~~  | ~~M2.5: What should the feed card show?~~                                                                                              | —        | **Resolved 2026-10-28 → D15.**                                                                                                                                                                     |
| ~~P9~~  | ~~M2.5: visual direction for the card~~                                                                                                | §8       | **Resolved 2026-10-27 → D14.**                                                                                                                                                                     |
| ~~P10~~ | ~~M2.5: Lesson images in the content format~~                                                                                          | —        | **Resolved 2026-10-28 → D15.**                                                                                                                                                                     |
| ~~P11~~ | ~~M2.5: Image rights policy~~                                                                                                          | —        | **Resolved 2026-10-28 → D15.**                                                                                                                                                                     |
| ~~P12~~ | ~~M2.5: How Review asks~~                                                                                                              | —        | **Resolved 2026-10-28 → D15.**                                                                                                                                                                     |
| ~~P13~~ | ~~M2.5: Fonts (add Inter Tight)~~                                                                                                      | —        | **Resolved 2026-10-28 → D15.**                                                                                                                                                                     |
| ~~P14~~ | ~~M2.5: Image processing tool (`sharp`)~~                                                                                              | —        | **Resolved 2026-10-28 → D15.**                                                                                                                                                                     |
| ~~P15~~ | ~~M2.5: Offline images~~                                                                                                               | —        | **Resolved 2026-10-28 → D15.**                                                                                                                                                                     |

---

## Renaming the product

"Curinova" is the current working title (founder, 2026-10-26). It is **only** a display name, and final clearance is still pending (P1).

**History:** "CurioFeed" (the spec's working title) → "Curinova" (2026-10-26). Retired names are listed in `RETIRED_BRAND_NAMES` in `brand.ts`.

**Where the display name appears (change these to rename):**

1. `packages/domain/src/brand.ts` → `BRAND.name` and `BRAND.shortName`, plus adding the outgoing name to `RETIRED_BRAND_NAMES`. This is the one-line rename. From it, the name flows into:
   - every UI string, through the i18n variable `{{appName}}` (`apps/web/app/i18n/index.ts`)
   - the HTML `<title>` and `apple-mobile-web-app-title` (`apps/web/app/root.tsx`)
   - the PWA manifest `name` / `short_name` (`apps/web/vite.config.ts`)
   - the iPhone app's home-screen name (`CFBundleDisplayName`) and `appName` (D35): run `pnpm mobile:sync` after the rename and commit `apps/mobile/ios`. The App Store listing's name is changed by hand in App Store Connect, and only with a new app version.
2. Documents that name the product: `README.md`, this file and `WALKTHROUGH.md` (update these by hand). `docs/SPEC.md` is historical; leave it.
3. **The site's domain** (`curinova.julianreyes.dev`, D13) contains the name. If the rename should change it too: DNS record, repo → Settings → Pages → Custom domain, and `docs/DEPLOYMENT.md`. Remember that changing the domain resets learners' on-device progress (D13).

`packages/domain/test/rename-guard.test.ts` fails if the current name shows up anywhere else, or if a retired name shows up outside this file and `docs/SPEC.md`. The i18n completeness test also fails if either kind of name is typed into a translation instead of `{{appName}}`.

**What must NEVER change** (all use the internal codename `lumen`):

| Identifier                                                      | Where                                                | Why it is permanent                                                                    |
| --------------------------------------------------------------- | ---------------------------------------------------- | -------------------------------------------------------------------------------------- |
| IndexedDB database name `lumen`                                 | `apps/web/app/platform/storage-keys.ts` (`DB_NAME`)  | Renaming creates an empty database: every guest loses progress, bookmarks and reviews. |
| localStorage keys `lumen.theme`, `lumen.locale`, `lumen.motion` | same file (`STORAGE_KEYS`)                           | Same reason; also read by the pre-paint boot script.                                   |
| Service-worker cache ID `lumen`                                 | `apps/web/vite.config.ts` (`workbox.cacheId`)        | A new ID orphans caches and forces a full re-download.                                 |
| Package scope `@lumen/*`                                        | every `package.json`                                 | Churn in every import; no user impact, but no reason to change.                        |
| Env var prefix `LUMEN_PUBLIC_`                                  | `apps/web/vite.config.ts` (`envPrefix`)              | Deployment configs depend on it.                                                       |
| CI workflow/job names `ci`, `verify`, `e2e-smoke`               | `.github/workflows/ci.yml`                           | Branch-protection rules reference job names.                                           |
| iOS bundle ID `dev.julianreyes.lumen` (D35)                     | `apps/mobile/capacitor.config.ts`, the Xcode project | Permanent once on the App Store; a new ID is a different app.                          |
| iPhone app origin `capacitor://localhost` (D35)                 | `apps/mobile/capacitor.config.ts` (`server`)         | The app's progress lives under it; a new origin starts with empty storage.             |
| Downloaded-content database `lumen-content` (D35)               | `storage-keys.ts` (`CONTENT_DB_NAME`)                | Renaming only re-downloads lessons, but keep it with the others.                       |
| Future Docker/image names                                       | none yet                                             | Use `lumen-*`.                                                                         |

The PWA manifest `id` is `/` (not the name), so installed apps survive a rename.

---

## Founder decisions (approved 2026-10-23)

### D1 · Routing and prerender: React Router 7 framework mode — Founder

`ssr: false` (static SPA) plus `prerender` for public pages. Chosen over "Vite SPA + prerender plugin" because §7.1's page-head tags, build-time data and hydration come built in instead of being custom code we maintain.

- **PWA integration (tested first, as agreed).** vite-plugin-pwa builds the service worker _before_ React Router prerenders HTML, so the first precache list misses `index.html` and `__spa-fallback.html`. **Fix:** React Router's `buildEnd` hook calls the PWA plugin's `generateSW()` again once everything is on disk (`apps/web/react-router.config.ts`). The manifest `<link>` is rendered by `root.tsx`, and registration uses `virtual:pwa-register/react`. Verified: all HTML is precached, and Chrome reports the app installable (E2E test).
- **Version:** React Router **7.18**, not 8.x, to match this decision. v8 future flags are enabled except `v8_viteEnvironmentApi`, which makes vite-plugin-pwa 2.0 emit no service worker. Upgrading to v8 is a separate decision.
- **Hydration and language:** app routes render a locale-neutral splash at build time and choose the language in the browser after hydration. Public pages (M4) carry the locale in the URL.

### D2 · Node 24 baseline (spec deviation) — Founder

The spec says Node 22. We use **Node 24** because Node 22 leaves LTS in April 2027: `.nvmrc` = `24`, `engines.node` = `>=24`, CI on Node 24. pnpm 10 is pinned via `packageManager` and Corepack.
_Note:_ jsdom 30 needs Node ≥ 24.15, and this machine has 24.14, so tests use jsdom 29. Updating local Node to the latest 24.x would allow jsdom 30.

**Security update (2026-10-25):** the minimum is now **Node 24.22.1** (`.nvmrc` = `24.22.1`, `engines.node` = `>=24.22.1`). That release fixes CVE-2026-111497, a Brotli decompression flaw in Node's bundled Brotli library, plus six other CVEs (http, dns, tls, permission model, crypto); see the 24.22.1 entry in Node's `CHANGELOG_V24.md`. Production is a static site with no Node server, so the exposure was our tooling (installs, dev server, builds, Playwright, CI). `engine-strict` now refuses to install on older Node. This also clears the jsdom 30 requirement (Node ≥ 24.15), but upgrading jsdom is a separate change.

### D3 · Git: local only — Founder

Local Git on `main`. The GitHub Actions workflow exists (`.github/workflows/ci.yml`), but no remote is configured and nothing is pushed. "Passes in CI" will be verified when GitHub is connected.

### D4 · Locales — Founder

- A variant with `publicationStatus: "published"` requires **both** pt-BR and en, both published (hard error).
- Drafts may exist in a single locale.
- Fixtures always have both locales.
- Topic and trail names are always bilingual (schema-enforced).

### D5 · Card word limits — Founder

- The card body (paragraph blocks) must be 80–150 words.
- The optional takeaway is **not** counted and has its own ≤ 25-word limit. At most one takeaway per card.
- The card must still fit a 375×667 screen with the takeaway included. This is measured with Playwright in M2; see P6 and the M2 notes.

### D6 · Independent sources — Founder

A high-stakes claim needs ≥ 2 sources with **different source IDs and different publishers** (case-insensitive). Different hosts are _not_ required, because independent papers often share PubMed, SciELO or doi.org.

### D7 · Slugs — Founder

Lowercase ASCII kebab-case (`por-que-a-lua-mostra-sempre-o-mesmo-lado`), at most 80 characters, unique per locale.

### D8 · M1 shell tabs — Founder

The five tabs are shown disabled with "Em breve / Soon" in the M1 shell. M2 enables them.

### D9 · `content:check-links` deferred to M3 — Founder

As §20 plans. The skip-fixtures rule is already in the shared selector `selectContent(lib, channel)` (`packages/domain/src/publishable.ts`), so the link checker will inherit it.

### D10 · Fonts — Founder

**Fraunces** (headlines) and **Inter** (body), both SIL OFL, self-hosted through Fontsource (`@fontsource-variable/*`). Their latin and latin-ext subsets cover every Portuguese diacritic; the browser downloads only the subsets a page uses.

### Approved spec deviations (DV1–DV7) — Founder

| #   | Deviation                                                                                                                                                                                                                                                          | Reason                                                                        |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------- |
| DV1 | Only `apps/web`, `packages/domain` and `tools/content-pipeline` exist for now. `apps/api`, `apps/extension`, `apps/mobile`, `packages/content` and `packages/ui` are created in their own milestones. Design tokens live in `apps/web` until `packages/ui` exists. | No empty placeholder packages.                                                |
| DV2 | Commands use `pnpm`, not the `npm run …` list in §20.                                                                                                                                                                                                              | One package manager with workspaces (§9.5).                                   |
| DV3 | The spec moved from `curiofeed_product_build_spec_v2.md` to `docs/SPEC.md`; its text still mentions the old filename.                                                                                                                                              | The spec text is not edited.                                                  |
| DV4 | `readingTimeSeconds` is **derived** from the word count (`readingTimeSeconds()` in `packages/domain/src/words.ts`, 200 wpm, rounded up to 15 s) rather than authored.                                                                                              | A typed-in value can drift from the text. The schema keeps no authored field. |
| DV5 | `UserPreferences` gains `purpose` (explore / deep / remember), which §3.1 collects but §10.3 omits.                                                                                                                                                                | Onboarding needs somewhere to store it.                                       |
| DV6 | CI has an extra `e2e-smoke` Playwright job (Chromium + WebKit).                                                                                                                                                                                                    | Catches layout regressions; free on GitHub Actions.                           |
| DV7 | `content:check-links` is deferred to M3 (see D9).                                                                                                                                                                                                                  | Matches §20.                                                                  |

---

## Implementation choices (Agent, M1)

| #   | Choice                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Why                                                                   |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------- |
| A1  | **Versions:** React 19.3, Vite 8, TypeScript **6.0** (not 7: typescript-eslint supports < 6.1), ESLint **9** (not 10: jsx-a11y supports ≤ 9), Vitest 5, Tailwind 4, Zod 4, i18next 26 / react-i18next 17, vite-plugin-pwa 2. Exact versions are in `pnpm-lock.yaml`.                                                                                                                                                                                                     | Latest majors that are mutually compatible.                           |
| A2  | `@lumen/domain` is consumed as TypeScript source (no build step). `vite.config.ts` imports `brand.ts` by relative path with a `.ts` extension, because Vite loads its config with Node.                                                                                                                                                                                                                                                                                  | Simple; no compile/watch step for internal packages.                  |
| A3  | Validator strictness by status: **published** content gets errors for missing claims, unsupported claims, missing second source on high-stakes claims, unapproved claims, unreviewed questions and a "pending" license. **Drafts** get warnings for the same things. Schema, word limits, quiz structure, references, slugs and fixture isolation are errors at every status.                                                                                            | Drafts are work in progress, but must never be published by accident. |
| A4  | Trails with fewer than 5 or more than 8 concepts give a **warning** (§5.3 recommends 5–8).                                                                                                                                                                                                                                                                                                                                                                               | The required fixture shape is 4 concepts per trail.                   |
| A5  | **Fixture guardrails enforced by the validator:** fixture IDs start with `fixture_`; titles, hooks, summaries, card text, prompts, topic/trail names and source titles/publishers start with `FIXTURE`; fixture source URLs must be on `.invalid`. Real content may not use the `fixture_` prefix, `"fixture": true`, or placeholder hosts (`.invalid`, `.test`, `.example`, `localhost`, `example.com/org/net`). Real and fixture content may not reference each other. | Makes "fake content leaking into production" impossible to miss.      |
| A6  | `contentLicense` is an enum: `CC-BY-SA-4.0`, `CC-BY-4.0`, `all-rights-reserved`, `pending` (drafts only), `fixture` (fixtures only).                                                                                                                                                                                                                                                                                                                                     | Pending founder decision P2.                                          |
| A7  | `ReviewState.firstLearnedAt` added.                                                                                                                                                                                                                                                                                                                                                                                                                                      | Needed to measure delayed recall (≥ 3 days after first learning, §1). |
| A8  | **Contrast fixes found by the token test:** `--surface-sunken` light changed from `#EEF4F1` to `#F2F7F4` (muted text was 4.48:1), and text on mint tints uses `--primary-strong` (`#087F75` on `#DDF8EC` is 4.35:1). The §8 brand colors are unchanged.                                                                                                                                                                                                                  | WCAG AA.                                                              |
| A9  | **Local E2E on macOS 13:** Playwright's bundled browsers don't support macOS 13, so locally every project runs in the installed Google Chrome (iPhone sizes are emulated: viewport, DPR, touch, UA). CI on Linux runs real WebKit for the iPhone projects.                                                                                                                                                                                                               | Tooling limitation of this machine.                                   |
| A10 | The installability E2E test ignores only Chrome's `in-incognito` error (Playwright contexts are incognito-like).                                                                                                                                                                                                                                                                                                                                                         | Every other installability check must pass.                           |
| A11 | `vite preview` gets a small middleware that serves `__spa-fallback.html` for `/app/*`, mirroring the rewrite rule a static host will need (documented in M5).                                                                                                                                                                                                                                                                                                            | Lets the production build be tested locally.                          |

---

## Stage 2 (M2) scope — Founder (2026-10-23)

The founder asked for M1 and then M2 in the same run (an exception to "one milestone per run"), with the goal of a working, polished, mobile-first prototype to try on a phone. In scope: the swipe feed, realistic bilingual sample lessons, topic discovery and interests, five working tabs, bookmarks, quizzes with feedback, a progress dashboard, profile and settings, light/dark, local persistence, desktop layouts, smooth native-feeling motion, and browser-automated visual review. Out of scope: backend, accounts, the AI content pipeline, and a large library.

### Security · Node 24.22.1 (2026-10-25)

See D2. Applied on `main` before M2 was finished.

### D11 · Cards never scroll; "Continue reading" instead — Founder (2026-10-26)

Resolves P6. A lesson card never scrolls internally. When the paragraphs don't fit, they end in a fade with a **"Continue reading" / "Continuar lendo"** button; the takeaway and the actions stay fully visible. "Continue reading" opens the Go deeper sheet starting with the card's full text, followed by the deep dive. The 80–150-word validator range is unchanged.

Also requested: **tapping a card opens Go deeper** (B18).

Measured after the change, every sample lesson in trail mode (the tightest case), both locales:

| Screen                                              | Cards cut off | Cards showing "Continue reading" |
| --------------------------------------------------- | ------------- | -------------------------------- |
| iPhone 13/14 full screen or installed app (390×844) | 0/20          | 0/20                             |
| iPhone 15 in a mobile browser (≈393×660 visible)    | 0/20          | 18–19/20                         |
| iPhone SE in a mobile browser (≈375×553 visible)    | 0/20          | 20/20                            |
| Same, with an offline/storage banner showing        | 0/20          | 20/20                            |

In a mobile browser, the address bar and toolbar take about 190px, so most cards use "Continue reading" there. Installed to the Home Screen, they show whole.

### D12 · Onboarding purpose shapes the feed — Founder (2026-10-26)

Resolves P7. Definitions:

- **Explore:** prioritize new, surprising topics and diversity across subjects.
- **Learn deeply:** prioritize connected lessons, learning trails and progression through a topic.
- **Remember more:** prioritize review opportunities, quizzes and previously encountered concepts.

Implementation (`PURPOSE_WEIGHTS` in `packages/domain/src/feed.ts`, tested): each purpose is a weight profile over the §6 score.

- **Explore** raises topic variety (4.0) and novelty (2.0), and lowers interest match (1.5) and trail continuation (1.0).
- **Learn deeply** raises trail continuation (6.0) and links between trails (3.0), and lowers variety (0.5).
- **Remember more** adds a bonus (3.0) for trails the learner had already started before the session. When reviews are due at session start, the feed shows an explicit, skippable **"Time to remember"** card after the first lesson, and the Quiz action is emphasized on every card.

The §6 hard rules still apply to every profile: trail order, never three same-topic cards in a row, about 25% exploration slots, and due reviews never disguised as lessons. No purpose means the §6 default weights.

### D13 · Hosting: GitHub Pages on curinova.julianreyes.dev — Founder (2026-10-26)

The app is published to GitHub Pages at **https://curinova.julianreyes.dev** by a `deploy` job that runs only for pushes to `main`, after `verify` and `e2e-smoke` pass. A subdomain was chosen over `julianreyes.dev/Curinova` because the app will need its own domain eventually: it runs at a domain root with no base-path configuration, so moving later is a DNS and settings change only. Moving domains does reset on-device progress (browsers tie storage to the domain), so data export/import (M5) should ship before a move with real users. Details: `docs/DEPLOYMENT.md`.

### D14 · M2.5 visual direction: Concept E — Founder (2026-10-27)

Resolves P9. The founder chose **Concept E** (Design Lab, `experiments/m2-5/concept-e.html`) over Concepts A–D: a cinematic full-screen Discover feed with an action rail and a `Dive in` button, an app-native Go Deeper sheet (the M2 pattern, polished), and a question-first Review. Tapping a card opens Go Deeper, as in the app (B18). Explore, Review, Library and You are being prototyped in the same language before anything is ported to the React app. Image rights for the supplied artwork are still to be confirmed (see `docs/M2_5_UX_OVERHAUL.md` §2c). P8 (what the feed card shows) remains open.

### D15 · M2.5 integration decisions — Founder (2026-10-28)

Resolves P8 and P10–P15 from `docs/M2_5_INTEGRATION_PLAN.md` §2.

- **P8 · Discover card text.** The card shows a short, purpose-written card text in Concept E's style under the title (one or two sentences, about 25–33 words, answering the title's question). It is a new optional `cardText` field in each lesson variant; a lesson without one falls back to its `summary`. The texts for all 20 sample lessons, in both languages, are in `docs/M2_5_CARD_TEXT.md` (4 written for the prototype, 16 new, all approved). They only restate facts already in each lesson and stay unverified drafts until M3 review. The full text, hook and takeaway move to Go Deeper; D11's "Continue reading" is retired for the feed. Deviation: this adds lesson text in M2.5, which the integration plan had ruled out.
- **P10 · Lesson images.** Each lesson can carry three images (Discover, Go Deeper, Review), as the prototype does, and the content format accepts generated artwork (no source URL). The lesson's diagram stays as the fallback. Spec deviation from §5.6's single `heroMedia`.
- **P11 · Image rights and credits.** Every shipped image has a recorded origin. **AI-generated images get no visible credit**; their origin (tool, date, accuracy check) is kept in the lesson file only. Pexels and Unsplash photos get a **minimal** credit (e.g. "Photo: Name, Pexels"). Images that require a credit, such as NASA/ESA/CSA, carry it.
- **P12 · Review.** Multiple choice (the app's questions and scheduling), presented in E's question-first layout.
- **P13 · Fonts.** Add Inter Tight (`@fontsource-variable/inter-tight`, SIL OFL, self-hosted) for display type, with Inter for text, as in Concept E. Fraunces is removed if no screen uses it after the pass. New dependency approved.
- **P14 · Image processing.** `sharp` as a dev dependency for the image script. Used only on development machines and in CI; never shipped to users.
- **P15 · Offline images.** Runtime cache (cache-first, capped) for lesson images; the diagram shows if an image isn't cached offline.
- **Completion rule (agent, inside the approved plan).** A lesson counts as completed after 6 s on the Discover card, 40% of its reading time in Go Deeper, or finishing its quiz (§10.4 adapted to the short card).
- **Topic pictures (agent, inside P10/P11).** Topics can carry one picture (`topics.json` → `image`), with the same origin, alt-text and file checks as lesson images, served from `/media/topics/<id>.webp`. Licensed topic pictures are credited at the foot of the topic page (the ESA/Webb image is CC BY 4.0 with a fixed credit line).
- **Review image on the lesson quiz (founder, 2026-11-03).** The quiz after a lesson also shows the lesson's Review image above the options, as the Review tab does (shared `QuizImage` component). A lesson without a Review image shows none there (the Review tab keeps its topic-icon panel). Review images therefore must not give away the answer to any of the lesson's questions.
- **Review rows (agent).** Review lists one row per lesson (a lesson has a review state per question), showing its next due question's date.
- **Implementation notes (agent).** Images live in `apps/web/public/media/<lesson>/<slot>.webp` (+ `-sm`), declared in `concept.json` → `media`, URLs versioned by `addedAt`. Trails exit to the page they were started from (`?from=`), else Discover. The Discover card keeps the spec's reason line and the "Preview" chip (B1) inside E's topic line.

### D16 · Content delivery must scale to hundreds of lessons and images — Founder (2026-10-28)

A requirement for M3's `content:build`, which replaces today's single bundled content file. Today every lesson, quiz, topic and image record ships as one file (about 46 KB compressed for 20 lessons), so any edit, even one picture's version code, makes every phone re-download all of it. At roughly 2–3 KB per lesson that becomes about 1 MB per small change at 500 lessons.

The content build must:

- **Split content** so a change re-downloads only what changed: lessons grouped by topic (or smaller units) in separate, content-hashed files, loaded when needed.
- **Keep image versions in a small separate manifest** (image → file hash), so replacing one or two pictures costs those pictures plus a few KB, never the lesson data.
- **Keep per-image hashed URLs** (already in place), so unchanged images stay cached; size the offline image cache for the real library instead of the current 150-image cap.
- **Be measured:** record download size for a one-image change, a one-lesson change and a first visit, and keep them within budgets set in the M3 plan.

Design it for the app-store production app with hundreds of lessons and images, not for today's 20.

### D17 · Unlimited Discover feed — Founder (2026-10-28)

Overrides §3.8's session goal and soft stop, and relaxes §6's "never optimize for time-on-app" (P1 note). The founder wants Discover to scroll without end, like TikTok, to keep learners in the app.

- **No session cap.** Discover shows every unseen lesson ranked as before (chosen topics first, about one card in four from other topics, muted topics never), then continues forever. The session-size choice is removed from onboarding and Settings; stored `sessionGoal` values are kept but ignored, so no guest data changes.
- **Honest catalog end (§6 kept).** When every lesson has been seen, one card says so ("You've seen everything new for now"), then the feed repeats every lesson, seen longest ago first, pass after pass. No button, no stop.
- **Gentle nudge instead of a stop.** When reviews are due at session start, a skippable "Time to remember" card appears every 20 lessons (and after the first lesson in "Remember more" mode, P7). Nothing blocks scrolling.
- **Before launch:** review against ECA Digital (Lei 15.211/2025, P4), which has protections for minors against features that encourage compulsive use.

### D18 · M3 content pipeline approach — Founder (2026-10-28)

Plan: `/Users/apple/.claude/plans/iterative-swinging-rabin.md` (approved). Founder choices and the deviations they imply:

- **Engine: two Claude Code sessions, no engine layer (founder, simplified 2026-10-28).** A writer session drafts and extracts claims; a **separate** verifier session, which has not seen the writer's session, judges every claim (`docs/content/WRITER.md`, `VERIFIER.md`, versioned `write-v1` / current `verify-v2`; earlier reports used `verify-v1`). No provider interface, API adapter or cost logging: there is no per-use bill, and an API connector can be added if fully automatic runs are ever wanted. Code is limited to mechanical, checkable work: source fetching and snapshots, excerpt matching, validation, link checks, dedupe. Deviation from §5.5 ("provider-agnostic LLM interface", "different model", "log cost per lesson"): verification is a separate session with its own instructions, plus the deterministic check that every excerpt appears verbatim in its source snapshot.
- **Proportional verification (founder, 2026-10-30).** Block incorrect claims, misleading explanations, unsupported numbers and ambiguous quiz answers. Treat minor wording and citation improvements as editorial notes. Accept omitted detail and ordinary, clearly qualified explanations when the simplification remains true; fix simplifications that teach the wrong mechanism. After repairs, recheck changed claims and their dependent prose, quizzes and locale counterpart. See `docs/content/VERIFIER.md` (`verify-v2`).
- **Sources: free.** Wikipedia's API to find the references articles cite, plus manual URLs. No paid search API.
- **Snapshots stay out of git.** Fetched page text is never committed (the repository is public); only source metadata and `snapshotHash` are. Re-verification needs the authoring machine.
- **Re-fetching keeps curated fields (founder, 2026-10-28).** Another session re-creates snapshots with `pnpm content:sources refetch`. Fetching a source that already has a record never overwrites the writer's `publisher`, `type` or `license`; if the page text is unchanged the record is left as it is, otherwise only its title, language, access date and hash are updated and the command flags it. Prompted by the first verifier run, where the old re-fetch loop rewrote curated publishers.
- **One shared content branch (founder, 2026-10-29).** All trails are drafted and verified on `content/c1-moon`, which branches from the M3 feature branch and stays open until founder review publishes each trail. Pipeline code and docs go to the feature branch, never only to the content branch. (Replaces a same-day plan of one branch per trail.)
- **Dedupe: local text similarity** (TF-IDF), no embeddings service.
- **Content loading (D16): split files, loaded by language.** Done in session 1: `pnpm content:build` writes `apps/web/public/content/` (manifest, hashed index, one file per topic and locale, a separate image list); the app loads only the learner's language and fetches the other on a language switch; the service worker checks the manifest online first and caches hashed files. The build runs before every app build and on content changes in dev, replacing the bundled `virtual:lumen-content` module (B2). First visit today: about 29 KB compressed (budget 350 KB; over budget → load topics on demand).
- **Budget reached, step 1 (founder, 2026-12-01):** at 355 KB the build failed the 350 KB budget. Topic files no longer ship fact-check `claims` (review data, read by `/_review` from the source files; about 70% of each lesson's size): first visit 238 KB pt-BR, 232 KB en. Step 2, approved: load topics on demand (plan to follow).
- **Budget raised to 380 KB (founder, 2026-12-09).** Publishing all 72 batch-4 lessons took the first visit to 379 KB in pt-BR, so the founder raised the budget from 350 KB to 380 KB (`FIRST_VISIT_BUDGET_BYTES`) instead of waiting for step 2. Step 2 is still the fix for the next batch: almost no headroom is left. The same day the public-page budget went from 15 KB to 25 KB (`apps/web/budgets.ts`), because batch 4 made the picture-credits page `/pt/creditos/` 21.5 KB; that page grows with every published picture.
- **New dev dependencies (approved):** `@mozilla/readability`, `jsdom`, `robots-parser` in `tools/content-pipeline`.

### D19 · Trail batch 2 — Founder (2026-10-30)

The founder approved five more trails in chat, one per topic, 31 lessons: Brazil's three capitals, Brazil in space, Where your attention goes, Amazon survival tricks, Everyday science myths. Outlines, lesson keys, order and source requirements: [`docs/content/TRAILS_BATCH_2.md`](content/TRAILS_BATCH_2.md). Writer sessions skip WRITER.md §1 for these trails.

- **Lesson text only for now.** No Discover card text (`cardText`) and no pictures; both come later, after the existing lessons get their photos.
- **Amazon survival tricks sits under Body & Biology** until a topic such as Animals/Earth exists; moving it then changes only the cluster's `topicId`, so guest progress (keyed by `conceptId`) is kept.

### D20 · M3 review tool `/_review` — Founder (2026-10-30)

Plan: [`docs/M3_REVIEW_TOOL_PLAN.md`](M3_REVIEW_TOOL_PLAN.md) (approved).

- **English only.** The tool is for the founder, so `apps/web/app/dev/**` is exempt from the i18n lint rule and its strings stay out of the locale files. Deviation from the "no hard-coded strings" rule, limited to the dev-only tool.
- **Reviewer:** `reviewedBy` is `Julian` on reviewed lessons and in `content/review-log.jsonl` (committed; the repository is public).
- **Approve and publish are separate.** Approving moves a variant to `content/lessons/` as reviewed and sets its license (D21); publishing is a separate action.
- **Publish is per lesson (founder, 2026-10-30).** One Publish action publishes both locales together, once both are approved. The plan first said "per approved variant", but D4 requires both locales of a published lesson to be published, so a single-locale publish would always be refused.
- **Image accuracy review comes later**, not in this build (added 2026-11-04, see "Images checked" below).
- **No outline-approval screen** (deviation from the D18 plan): trail outlines are approved in chat and recorded in `docs/content/`.
- **Image accuracy for the C1 pilot (founder, 2026-11-03).** The founder had seen every picture of the 22 sample lessons, so all 64 were marked `accuracyReviewedBy: "Julian"` in one step to allow publishing; New images (batch 2 onward) need their own check before publishing.
- **Images checked (founder, 2026-11-04).** Each lesson's images panel has an "Images checked" button that sets `accuracyReviewedBy: "Julian"` on every unchecked picture of that lesson, in the draft and the library concept (one log line, `check-images`). It refuses while a picture to be checked has no credit or is missing alt text for a locale. The queue lists unchecked pictures as a publish blocker, so publishing waits for the check.
- **Approve all claims (founder, 2026-11-03).** Each language header has an "Approve all claims" button that approves every open claim of that language in one action (one log line, `approve-claims`). Rejected claims and claims the verifier judged unsupported or left unverified are never approved by it. Approving the language stays a separate step.
- **Approve all text (founder, 2026-12-04).** The lesson header has an "Approve all text (pt-BR + en)" button. In one click it approves every open claim and then the text of each language still waiting. It logs the usual `approve-claims` and `approve-locale` lines. It checks everything first: if any claim is rejected, unsupported or unverified, or the lesson has blockers, it approves nothing. It never approves pictures; "Images checked" stays a separate step.
- **Build notes (agent, inside the plan).**
  - A write is refused only if it **adds** an error (validator or `check-drafts`). Errors already present in other drafts don't block every review.
  - The library's `concept.json` lists only the locales, related lessons and trail links the library can resolve. A lesson's draft folder is removed once both locales are approved **and** its related lessons are in the library. Until then the draft concept keeps the full links, and every approval re-syncs them. The fixture dry run found this: trail-mates link to each other.
  - Lesson components record progress through a `useProgress()` context (default: the real store). The tool renders them with writes switched off.
  - Review-tool writes under `content/drafts/` and to the log don't trigger a content rebuild or page reload.

### D21 · Lesson text license: all rights reserved — Founder (2026-10-30)

Resolves P2 (§5.6). Lesson text is **all rights reserved** (`contentLicense: "all-rights-reserved"`), not CC BY-SA 4.0.

- **Original prose only.** Lessons never adapt Wikipedia text (CC BY-SA) or any other source's wording; Wikipedia stays a pointer to sources, and citing it for a low-stakes claim is still allowed (§5.6). Writers already write from snapshots in their own words; WRITER.md now says so explicitly.
- **Drafts keep `"pending"`.** The review tool sets `"all-rights-reserved"` when a variant is approved, so the license is set by a human review, never by a writer session.
- Image licenses are separate and unchanged (D15/P11); the code's license is still undecided (README).

### D22 · Live site shows only published lessons — Founder (2026-11-04)

The deploy job in `.github/workflows/ci.yml` builds with `LUMEN_PUBLIC_CONTENT_CHANNEL=production` (B2), so the live site includes only reviewed, published lesson variants. Done before trail batch 2 (D19), so its drafts can be pushed to `main` without appearing on the live site.

- When it was switched, all 22 sample lessons were published, so the live site showed the same lessons; only the Settings → About text changed (from "preview build" to "every lesson has been source-checked and human-reviewed").
- Local `pnpm dev`/`pnpm build` and the E2E job keep the default `preview` channel.
- `apps/web/app/ci-workflow.test.ts` fails if the deploy build stops using the production channel.

### D23 · "How it works" drawings for batch 2 — Founder (2026-11-10)

The 31 batch 2 drafts were still showing the `fixture` placeholder in Go Deeper's **How it works** box. Each now has its own original SVG scene, in the B13 style, that shows the lesson's mechanism (for example, the boto's clicks and echoes, or the coin's speed levelling off).

- The new scenes live in `apps/web/app/components/illustrations/`, one file per trail, with the shared palette and parts in `kit.tsx`; `Illustration.tsx` keeps the 22 original scenes.
- Each variant's `heroMedia.alt` describes what the drawing explains, in both languages, because it shows as the caption under the drawing.
- `docs/content/HOW_IT_WORKS_PROMPTS.md` has ChatGPT prompts for polished versions of all 53 scenes, with the SVG reference PNGs in `docs/content/how-it-works/`.
- **Diagram slot (founder, 2026-11-10):** lessons gain a fourth picture slot, `diagram` (2:1, 1200×600, `pnpm media:add` file name `<lesson>_diagram`). When a lesson has one, Go Deeper's How it works box shows it with its own alt text; otherwise the SVG scene stays. `/_review` shows it as "How it works (2:1)" and **Images checked** covers it like the other slots.
- All 53 pictures were generated the same day by Claude Code on the founder's ChatGPT account (text-only prompts: with the SVG attached, ChatGPT only traced it) and checked for accuracy, with corrections where ChatGPT got arrows, shapes or anatomy wrong. The 31 batch 2 drafts have theirs. The 22 published lessons got theirs on 2026-11-11, once `/_review` gained a "Published, pictures to check" list (the lesson screen and Images checked already worked on library lessons); an unchecked picture on a published lesson still fails `content:validate`, so nothing reaches the live site before the founder checks it.

### D24 · Sources fold away in Go Deeper — Founder (2026-11-12)

Sources should be close to invisible until someone looks for them. In Go Deeper, the Sources section is now a small muted "Sources" label with a caret; tapping it opens the list (and, on drafts, the draft notice). Deviation from §3.2/§2.5's "visible sources": every lesson still lists its sources one tap away. The photo credit line stays visible under the label, because some licenses (for example CC BY) need the credit shown with the picture.

### D25 · Sixth topic: Nature & Animals — Founder (2026-11-12)

The founder asked for a sixth topic, parked on 2026-11-04 until batch 2 was done. Agent choices inside the request, open to change: the name order (Nature first, since it also covers plants), the leaf icon and the green accent.

- **Topic** `nature`: "Natureza & Animais" / "Nature & Animals", slugs `natureza-e-animais` / `nature-and-animals`, icon `leaf` (new `TopicIconSchema` value and glyph), accent `#2F8F5B`, light and dark topic tints in `tokens.css` (contrast checked in `tokens.test.ts`). It sorts second, next to Human Body & Biology (founder); the other topics move down one.
- **Amazon survival tricks** moves from `body` to `nature`, as D19 planned: the cluster's and its six concepts' `topicId`. Guest progress is keyed by `conceptId`, so nothing is lost. No other lesson fits better here than where it is.
- **Existing learners:** IndexedDB version 2 adds `nature` to stored interests and muted topics wherever `body` is there, once, so the Amazon lessons keep the same place in their feed.
- **Topic picture (founder):** a jaguar in profile in tall grass (Pexels, account "Pixabay"). Pexels titles it "Brown Leopard", but its description and the rosettes say jaguar, so the alt text says jaguar; no location is given, so none is claimed.
- **Explore grid:** tiles sit two to a row; the first spans both columns only when the number of topics is odd, so six topics make three even rows.
- The topic has one trail for now; batch 3 can add a second.

### D26 · M4 plan: public pages, previews, sharing, legal pages, analytics — Founder (2026-11-12)

Approved plan, built in seven steps (one commit each): (1) prerendered public pages, (2) preview images, (3) Share and More, (4) Privacy, Terms and Credits, (5) the analytics adapter, (6) story images, (7) docs.

- **Prerendering (§7.1, §9.1): React Router's own `prerender`** (framework mode, SPA elsewhere), no extra plugin. `react-router.config.ts` lists every published lesson, topic and trail from the content bundle; the route loaders run only at build time and read `public/content`. Only reviewed, published lessons get pages, in any channel (§7.3).
- **URLs as in §9.6**, with a trailing slash because the static host serves `<path>/index.html`: `/pt/licao/:slug/`, `/en/lesson/:slug/`, `/pt/topico/`, `/en/topic/`, `/pt/trilha/`, `/en/trail/`. Once launched, a published slug should not change (a future check).
- **Site address** is `SITE_URL` in `brand.ts` (it contains the name, so a rename may change it) rather than an environment variable.
- Each page has title, description, canonical, hreflang (with `x-default` = pt-BR), Open Graph and, for lessons, `LearningResource` JSON-LD listing its sources. Sources fold away as in the app (D24). The build fails if any public page lacks these (§16 build check); `sitemap.xml` (an index of `sitemap-pt.xml` and `sitemap-en.xml`, with hreflang) and `robots.txt` (app screens and `/_review` disallowed) are written after prerendering.
- **Into the app:** _Continue in the app_ opens the lesson in its trail. A first-time visitor goes through onboarding first, then on to that lesson (`/app/welcome?next=`). A public page shows in its URL's language, and that language becomes the app's for a visitor who never chose one.
- The service worker leaves public pages to the network: not precached and not replaced by the app shell.
- **Founder answers:** fonts for preview images approved (`satori` plus a static font package); preview images use the lesson's photo with title and topic. **Email waits** for the julianreyes.dev address, set up with Supabase (and maybe Kit): _Report a problem_ and the Privacy and Terms pages go live once it exists; Credits does not need it. Legal pages: accurate plain-language versions first, revised after counsel. Analytics: built with nothing sent until a provider is chosen and the LGPD question (P3) is answered.
- **Preview images (step 2, §7.2):** `pnpm content:og` (run by every build) writes a 1200×630 JPEG for every public page to `/og/<pt|en>/<lesson|topic|trail>/<slug>.jpg`: the lesson's Go Deeper photo (else Discover; topic pages use the topic picture) under a dark fade, with the topic, the question and the app name. Satori lays out the text and `sharp`, already a dev dependency, puts it on the photo, so `@resvg/resvg-js` isn't needed. JPEG rather than PNG keeps each around 100 KB, because WhatsApp may skip larger previews. A photo whose license requires a credit (CC BY) carries it in small type. Unchanged images are kept (cache in `.cache/og.json`), and the build check fails if a page's `og:image` file is missing.
- **Share (step 3, §7.4, B8):** a Share button on the card's action rail and in Go Deeper's header opens the phone's share sheet with the lesson's public page, or copies the link where there is none (with a toast), and logs `share_clicked`. Drafts have no public page, so they show no Share button. The **More** menu waits for _Report a problem_, which needs the email: with only _Copy link_ in it, it would repeat Share.
- **Credits page (step 4, §14):** `/pt/creditos/` and `/en/credits/`, built from the content: the lesson text license (D21), every licensed photo by lesson and topic (creator linked to the original page, platform, license) and the typefaces (SIL OFL). Linked from every public page's footer and from Settings → Privacy. AI-generated pictures get no credit line, as P11 says. Privacy and Terms follow once the email exists.
- **Analytics adapter (step 5, §9.2, §13):** `app/platform/analytics.ts`. The progress store tells listeners about each recorded event; an allowlist (lesson opened and completed, quiz and review answers, trail start and step, Go Deeper opened, share, language switch, session finished) turns it into `{ lesson, topic, locale, question?, correct? }`. No event or device IDs, no times, no free text. Nothing is sent when the learner opted out (`analyticsOptOut`) or the browser sends Do Not Track or Global Privacy Control. **No provider is connected** (`analyticsSink` is `null`), so nothing leaves the device and Settings still truthfully says so. The Settings toggle ("Send anonymous usage statistics") and the privacy wording arrive with the provider, because a toggle that changes nothing would mislead.
- **Story images (step 6, §7.4):** `content:og` also writes a 1080×1920 JPEG of every published lesson's card to `/og/<pt|en>/story/<slug>.jpg`, laid out like the Discover card (founder, 2026-11-13): the Discover photo (already 9:16) with the card's fades, the topic chip with its coloured icon, the question, the card text and, where the card has _Dive in_, a white pill with the site's address; any CC BY credit goes below it. Sizes are the card's own scaled from a 390 px phone, with the text column at the card's width. The app name sits near the top (110 px down, founder) and the text keeps clear of the bottom 170 px, where Instagram and WhatsApp draw the reply bar. Share now opens a small sheet: **Share as image** (Web Share with a file) and **Share link**; where the browser can't share files it offers **Save image**. The image is fetched when the sheet opens, because Safari refuses a share that starts after a network wait. Prebuilt rather than drawn in the browser, so it looks the same everywhere; about 15 MB for 106 images, not precached. No short-link service (cost, and one more thing to run), so the pill shows the site, not the lesson's full address. The build check fails if a lesson's story image is missing.
- **Recovery from an outdated app (bug fix, 2026-11-13):** content is fetched fresh but the app's code waits in the service worker's cache until the learner accepts an update. After D25, an old copy failed on the new topic icon and its error screen hid the update prompt, so the founder's browser stayed on "Something went wrong" while the new version waited. The error screen now takes a waiting (or newly found) version itself and reloads into it (`platform/sw-update.ts`); with no newer version it stays as before, so it cannot loop.
- **Accounts sooner (founder):** Supabase sign-in and sync move up ahead of the spec's P1 order; first planned right after M4, then placed after M5 (D27). The ECA Digital age policy (§14) therefore needs the legal review soon.

### D27 · Milestone order and data export — Founder (2026-11-13)

- **M4 is closed.** Its email-dependent parts (Privacy and Terms pages, _Report a problem_, the More menu) and the analytics Settings toggle (needs a provider) carry over as noted in D26.
- **Order:** M5 (offline, polish, beta readiness) next, then the accounts milestone: Supabase sign-in and sync, the julianreyes.dev email (maybe Kit), and the pages and features that need the email.
- **Export/import (§12), a spec deviation:** build **export only**, as _Download my data_ (versioned JSON), in the accounts milestone next to account deletion. It covers the LGPD right to a copy of one's data and gives guests a backup. **Import is deferred:** add it before any domain move while there are guest users (D13), or if guests ask for it. Accounts with sync cover moving progress between devices.

### D28 · M5 plan: offline, polish, beta readiness — Founder (2026-11-13)

Approved plan, built in seven steps (one commit each): (1) starter pack, (2) offline states and E2E scenario 6, (3) lighter public pages, (4) accessibility, (5) speed budgets, (6) README and launch checklist, (7) docs. Already done before M5: dark mode, the desktop layout, the live deployment and its guide (D13), the offline notice and photo fallbacks. Export is in the accounts milestone (D27).

- **Starter pack (§12, §15):** after onboarding the app quietly downloads Discover photos for the first lessons of each topic's first trail, taken in turn across topics, in the learner's language, up to **3 MB**. A Settings switch, _Download lessons for offline use_, is on by default; nothing is downloaded with data saver on or on a very slow connection. Built (step 1): `content:build` picks the pack by the photos' real file sizes (full size, the largest the app may load) and lists it in the content manifest, so it can never pass the budget; today 21 lessons, 2.95 MB, per language. The app loads each photo off screen with the card's own `srcset`, one at a time, 3 s after start, so the browser picks and the service worker keeps the file the card will show. The service worker now takes over a first visit straight away (`clientsClaim`; updates still wait for the learner), and on a first visit the content files are fetched again through it, so the app opens offline after a single visit. Turning the switch off stops new downloads; photos already saved stay until the cache rotates them out.
- **Offline states (step 2, §12, §15):** every app screen works offline from the saved content (lesson text in the learner's language is all saved; a photo not saved falls back to the lesson's drawing, P15). Three new states: (1) if the lessons can't load at all (offline before this device saved any, or the browser cleared them), the app says so with _Try again_ and reloads by itself once the connection is back; (2) switching language offline keeps the loaded language's lessons, with a notice, and loads the new one when back online; (3) a public page opened offline (for example a shared link, once the app is installed) shows a small bilingual page, _You're offline_, with _Open the app_. That page is plain HTML written at build time from the locale files (`offline.html`, precached), not an app page: the app's code would read the lesson's address and try to render a page whose data never arrived. A very first visit with no connection gets the browser's own offline page, since nothing is installed yet. E2E scenario 6 runs offline: save a lesson and answer its quiz, reconnect, and both are still there.
- **Public pages without the app's code (§7.1, §15), a spec deviation:** the spec has the page turn into the app once its code loads. Instead the prerendered pages ship without the app's JavaScript and stay plain web pages; _Continue in the app_ already opens the app. Nothing visible changes and the pages load much faster. Built (step 3): after prerendering, the build removes the app's scripts and module preloads from every public page, keeping only the small boot script (theme, and the visitor's language for the app, D26) and the JSON-LD; the build check fails if a public page still loads app code, and the stripping fails if a hidden streamed block ever holds content. A lesson page went from 184 KB of compressed JavaScript to none; its HTML is about 4 KB compressed.
- **Accessibility checks (§8, §16 E2E 10):** `@axe-core/playwright`, a test-only dev dependency, never shipped. Serious or critical findings fail the tests. Built (step 4, `e2e/a11y.spec.ts`): every screen, the quiz (before and after answering), Go Deeper, Share, the public lesson, topic and credits pages and the offline page, in both languages and both themes, on a phone and the desktop layout; each scan waits for fade-in animations to end, since mid-fade colours read as low contrast. One scoped exception: the feed header (app name, trail pill) floats over the card outside it in the DOM, so axe measures its white text against the page instead of the card; the card is always black under a 50% black top fade, which keeps the app name at about 3.9:1 (large text, 3:1 needed) and the pill at about 8:1 even over a white photo, and every other rule still runs on it. Manual pass: after answering a quiz, focus moves to _Next_, which now carries the feedback as its description, so screen readers read it there (a live region was cut off by the focus move); sheets are Radix dialogs that trap and return focus; reduced motion is honoured (system setting and the app's own switch); a new E2E checks that every screen and sheet fits 320 CSS px (200% zoom) in Portuguese with no sideways scrolling.
- **Speed (§15):** size budgets (app code, public pages, starter pack) fail the build; the timing check (LCP, CLS, next card, on a throttled mid-range phone) only reports in CI, because shared CI machines' timings vary. Built (step 5): `apps/web/budgets.ts` checks gzip sizes at the end of every build (all JavaScript 320 KB, any one file 100 KB, stylesheets 25 KB, any public page 15 KB; today 277, 64, 14 and 6 KB). `pnpm perf` (after `pnpm build`) runs the timing check in Chromium with Lighthouse's mobile throttling; locally a miss fails, and the CI job `perf-report` writes the table to the run summary and never blocks a deploy. First run (2026-11-16): public page LCP 0.6 s, app returning visit LCP 0.4 s, next card under 16 ms and layout shift 0.00 all meet their targets; **app first visit LCP is 4.6 s against 2.5 s**. **Diagnosis (2026-11-16), left for later (founder):** the network causes it, not the CPU (4.35 s with only the network slowed, 0.47 s with only the CPU). The welcome screen appears only after about 625 KB arrive in a chain: 215 KB of app JavaScript, two more rounds of route code found only after it runs, then the content list, the index and all six topic files (the app layout waits for the whole library though the welcome screen shows one preview card). Only then, at about 3.6 s, are the fonts (93 KB) and the preview photo (70 KB) requested; the text counts as painted when the fonts arrive (4.46 s) and the photo, the largest element, at 4.6 s. At this connection's speed 625 KB is about 3 s even with no chain, so meeting 2.5 s means the welcome screen must need less, not just load sooner. Possible fixes, none tried: prerender the welcome screen as static HTML; show it before the full library loads; preload the two fonts; a smaller or earlier preview photo. Returning visits (0.4 s) already pass. Until then `pnpm perf` fails locally on this one measure.
- **README and release checklist (step 6, §20 M5):** `README.md` now describes the app as it is (53 reviewed lessons, six topics, offline, public pages, size budgets, `pnpm perf`). `docs/RELEASE_CHECKLIST.md` checks each §16 P0 release gate against the repository: 5 done and 7 partly done, with what remains by owner (content volume, legal review, the founder's name, email, analytics and real-phone checks, and the accounts milestone's code). It also lists two gaps outside the gates: the first-visit speed miss, and the missing Content Security Policy that GitHub Pages can't send as a header.
- **Not included:** a guard against old cached app code meeting new content. The recovery from D26 already reloads into the new version.

### D29 · Trail batch 3 — Founder (2026-11-13)

The founder approved six trails in chat, 36 lessons (37 if Pompeii's optional Brazil lesson holds up): Myths about the Middle Ages, Medieval inventions we still use, Rome: what lasted, Pompeii: a city frozen in time, Animal superpowers, Why your body does weird things. Outlines, lesson keys, order and source requirements: [`docs/content/TRAILS_BATCH_3.md`](content/TRAILS_BATCH_3.md). Writer sessions skip WRITER.md §1 for these trails.

- **Why these:** History felt too Brazil-heavy (founder, 2026-11-04), and Nature & Animals and Human Body & Biology each had one trail.
- **Founder edits to the outlines:** the vomitorium lesson is dropped (Rome has five lessons); the Black Death lesson is titled "Why did wages soar after the Black Death?"; Animal superpowers swaps the cat-righting lesson for hummingbird hovering and the "immortal" jellyfish (seven lessons). Agent choices inside the approval, open to change: "Did medieval people die at 30?" replaces the "Dark Ages" lesson, which would repeat the inventions trail's point, and Pompeii's Brazil lesson is kept only if the sources hold up.
- **Discover card text is written with the lessons**, unlike batch 2 (D19). Pictures come later.
- **Branch `content/batch-3`** from `main`, replacing the retired shared branch `content/c1-moon`. Writer and verifier are separate sessions per trail, as in D18.

### D30 · Verified lessons are reviewable on any machine — Founder (2026-11-19)

Once the writer and verifier sessions are done, a lesson is ready for founder review; what is left after that is mainly its pictures. Source snapshots (page text, never committed, D18) are working files for writing and verifying, so a missing snapshot no longer blocks review of a claim the verifier marked **supported**: check-drafts reports it as a warning. Claims that are pending, partial or unsupported still need the snapshot, and an excerpt that is present but doesn't match its snapshot is still an error.

- **Why:** batch 3 was written and verified on another machine, so on the founder's laptop all 36 lessons showed "check-drafts errors" and could not be reviewed. 54 of the missing pages block automated fetching (403 or bot checks).
- **Accepted gap:** an excerpt edited after verification is not re-matched on a machine without the snapshot. The review panel shows the quote and source link, without the surrounding passage.
- Replaces D18's "re-verification needs the authoring machine" for review. A recorded "checked" mark per excerpt was considered and not built.

### D31 · Batch 3 diagrams: a less realistic style, one ChatGPT chat — Founder (2026-11-24)

Batch 3's "How it works" pictures use the D23 diagram slot and process, with two changes.

- **Style between realistic and cartoon:** clean textbook illustration with outlines and soft shading, instead of batch 2's realistic museum-infographic look. The founder approved it on the hiccups sample. The style line is in `docs/content/HOW_IT_WORKS_PROMPTS.md` under "Batch 3".
- **One ChatGPT chat** for all batch 3 diagrams and their fixes, instead of a fresh chat per prompt.
- **Deviation (same day):** two chats in a row stopped answering after about 8 to 10 images (prompts sent, no reply, even after a reload or a nudge), so from `arabic_numerals` on each lesson got its own fresh chat, with its fixes sent there. The style line did not change. Recorded for the founder to confirm.

### D32 · Picture options in `/_review` — Founder (2026-11-26)

The founder asked for more picture options on a lesson's review page, in case they don't like the first pick. Each image slot in `/_review` can now list **Picture options**: the curator's candidates, cropped to the slot's shape (Discover with the card's shade), each with its credit and a **Use this one** button. Using one processes it exactly like `pnpm media:add`, writes its credit and alt text to the lesson, marks it unchecked, and logs the swap. The one in use is marked, so going back is one click.

- **Where candidates live:** `.media-candidates/<lesson>/candidates.json` plus `<slot>-<n>.jpg|png|webp`, git-ignored. They are full-size third-party originals, already cropped to the slot, so they never enter the repository; only the processed WebP of the one in use does. Each entry has its own `origin` and alt text in both languages, so nothing is left to fill in. The format is checked (`tools/content-pipeline/src/media/candidates.ts`); a broken file shows its reason on the page instead of hiding the options.
- **Shared processing:** the resize and WebP code moved from `media/add.ts` to `media/process.ts`, so `media:add` and **Use this one** make identical files.
- **Exception to D20:** the review tool now also reads `.media-candidates/` and writes the chosen picture's WebP to `apps/web/public/media/`. Everything else it writes is still under `content/`.
- **Same change, founder request:** approving with the mouse no longer scrolls the page back to the top. The scroll-to-focus effect now runs only when the focused item changes, not on every reload after an action, and a mouse approval moves the keyboard focus to that claim.

### D33 · Trail batches 4 and 5 — Founder (2026-12-02)

The founder ticked 119 lessons in [`docs/content/TRAILS_BATCH_4.md`](content/TRAILS_BATCH_4.md): 98 from the main menu and 21 from four spare trails. The decisions are listed at the top of that file.

- **Batch 4:** the 14 trails in existing topics, 73 lessons. **Batch 5:** three new topics (Technology, Art & Music, and Society & Culture), 9 trails, 46 lessons, after the app change that adds them.
- **Codex runs the writer and verifier sessions** for batch 4, following the handoff section in that file. Writers skip WRITER.md §1 and leave `cardText` out. Claude writes the Discover headline and card text after verification and does a quick review before the founder's.
- **Trails shorter than 5 lessons are accepted** (§5.3 recommends 5–8; the validator warns, A4).
- **Publishing batch 4 waits for D16 step 2** (lesson text loaded on demand). The founder chose to keep every lesson's text available offline through a background download, controlled by the offline switch. The plan for step 2 is awaiting approval. _Superseded 2026-12-09:_ the founder published batch 4 before step 2 and raised the D16 budget to 380 KB (see D16).

### D34 · Drop the duplicate Brazilian in space draft — Founder (2026-12-03)

Drop `content/drafts/lessons/brazilian_in_space/` because its core answer repeats the published `marcos_pontes` lesson. Remove `concept_brazilian_in_space` from the Living in space trail and related links. Keep the trail's link to `cluster_brazil_in_space`; it now ends at five lessons with no replacement. Batch 4 has 72 lessons, and the selected total across batches 4 and 5 is 118. This supersedes D33's original counts of 73 and 119.

### D35 · iPhone app on the App Store (M-iOS) — Founder (2026-12-09)

The founder wants the app on the Apple App Store. Plan approved 2026-12-09, built on branch `feature/ios-app` in seven steps (one commit each): (1) an app build of the web app, (2) the iOS project, (3) native features, (4) new lessons from the live site, (5) cloud builds to TestFlight, (6) the store listing, (7) docs.

- **iPhone before Android, a spec deviation** (§7.7 and §9.4 put Android first, since most of Brazil uses Android). The Capacitor setup keeps adding Android cheap later.
- **Capacitor wraps the existing app** (§9.4); nothing is rewritten. The app build (`LUMEN_PUBLIC_PLATFORM=ios`) holds only the app screens, with every published lesson, picture and font inside the app, so it works fully offline from the first launch. It has no public pages, link-preview images, sitemaps or service worker (WKWebView doesn't run service workers for the app's own scheme, and the app needs none). Links to the website (Credits, sources) open outside the app.
- **Bundle ID `dev.julianreyes.lumen`** (resolves P5): the founder's domain plus the permanent codename, never the display name. Permanent once on the store. The display name stays Curinova (P1 clearance still open); the iOS project takes it from `brand.ts` through `pnpm mobile:sync`, and a test fails if they differ.
- **iPhone only, portrait only.** No iPad build, so no iPad screenshots or iPad review.
- **Capacitor 9 with Xcode 27 (agent).** Apple has required Xcode 26 or later since 2026-04-28. Capacitor 9 (released 2026-11-30) needs Xcode 27, which GitHub's `xcode-27` runners have; choosing it now avoids a forced upgrade when Apple next raises the minimum.
- **Cloud builds.** The founder's MacBook Pro (2017, macOS 13) can't run Xcode 26 or 27. GitHub Actions builds on its macOS runners, free for this public repository, and uploads to TestFlight only when started by hand. The founder has a Mac mini, a possible local backup, and an iPhone for TestFlight.
- **New lessons without an app update** (founder: "doesn't matter", so included). A few seconds after launch, and when the app comes back to the front (at most every 6 hours), it reads the live site's content manifest. The manifest now carries `generatedAt`, the commit time of its source, and the app takes the site's content only if it is newer than what it has, so an app built ahead of the site never steps back. Changed files are downloaded, checked against the same schemas, kept in their own IndexedDB database (`lumen-content`, apart from progress) and used from the next launch, so lessons never change while being read. Pictures that aren't inside the app (compared by file hash) load from the site. Anything that fails a check is thrown away and the app keeps what it has; content that needs a newer app (a new topic icon, say) waits for the next App Store version. An App Store update drops the old download, since its built-in content is newer. The website is unchanged: none of this code is in its build.
- **Apple Developer Program, $99 a year**, is the one exception to near-zero running cost. The founder enrolls as an Individual with their existing Apple account (the seller name is their legal name), creates the App Store Connect upload key and stores it in GitHub's secrets themselves. Leaving EU countries out at launch keeps the EU trader address and phone off the listing (founder to decide in App Store Connect).
- **Release below the 250-lesson gate (§16), a spec deviation:** 125 lessons per language at the time of this decision.
- **Progress doesn't carry over** from the website into the app: they keep separate storage (§9.4 storage caveat), and import is deferred (D27).
- **Contact email:** a julianreyes.dev address that forwards to the founder's inbox, for the Privacy and Support pages that Apple requires (step 6). The founder sets up the forwarding.

### P6 measurements (M2, 2026-10-25, before D11)

Measured with Playwright on all 20 sample lessons (86–105-word bodies plus the takeaway), counting cards whose text fits with no inner scrolling. "Discover" has about 52px more room than trail mode, which shows a trail header.

| Screen                      | pt-BR Discover | en Discover | pt-BR trail mode | en trail mode |
| --------------------------- | -------------- | ----------- | ---------------- | ------------- |
| iPhone 13/14 (390×844)      | 20/20          | 20/20       | 20/20            | 20/20         |
| Mid-range Android (360×800) | 20/20          | 19/20       | 9/20             | 14/20         |
| iPhone SE (375×667)         | 3/20           | 11/20       | 1/20             | 1/20          |

At 375×667, with legible type (14.5px), the bottom navigation and four labeled actions, a card holds roughly **60–75 words plus the takeaway**. The spec's 80–150-word range therefore cannot fully fit there, and a 150-word card cannot fit on any phone. Options for the founder:

1. **Lower the card range** to about 60–110 words (a validator change and a spec deviation); longer explanations move to "Go deeper".
2. **Keep 80–150** and accept in-card scrolling on small phones (what the prototype does now, with a fade cue).
3. **Hybrid:** keep the range for content, but on short screens show the first part with a "Continue reading" affordance that expands in place.

## Implementation choices (Agent, M2)

Each of these can be revisited at any time.

| #   | Choice                                                                                                                                                                                                                                                                                                                                                                                                            | Why                                                                                                                                                                              |
| --- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| B1  | **Sample lessons are real drafts, not fixtures.** 20 concepts (5 topics × one 4-lesson trail) live in `content/lessons/` with `reviewStatus`/`publicationStatus: "draft"`, `contentLicense: "pending"`, **no claims or sources**, and `generation` metadata recording the drafting model. The app shows them with a "Prévia / Preview" chip, and the sources sheet explains they're unverified.                   | The founder wanted accurate, interesting sample content; the rule is never to fabricate sources. They can enter the M3 pipeline for sourcing and review.                         |
| B2  | **Content channel.** `LUMEN_PUBLIC_CONTENT_CHANNEL` = `preview` (default: published + drafts, labeled), `production` (published only: currently shows nothing, honestly) or `fixtures` (tests only). Content is bundled by a small Vite plugin into one lazy chunk; fixtures are only read in the fixtures channel. M3's `content:build` replaces the plugin.                                                     | No unreviewed content can reach a production build by accident; fixtures can never reach any app build.                                                                          |
| B3  | **Dependencies added in M2:** Dexie + dexie-react-hooks (IndexedDB, §9.1), @radix-ui/react-dialog (accessible sheets, §9.1), zod in the web app, and test-only fake-indexeddb + Testing Library. **Not added:** TanStack Query (no server data yet), Zustand (React context suffices), any gesture or animation library.                                                                                          | Smallest set the features need.                                                                                                                                                  |
| B4  | **The feed uses native CSS scroll snapping** (`snap-mandatory`, `snap-stop: always`), plus buttons and arrow/PageUp/PageDown/j/k keys. Only cards within 2 of the current one are fully rendered.                                                                                                                                                                                                                 | Native momentum and rubber-banding on iOS and Android; no gesture code to maintain.                                                                                              |
| B5  | **"Completed"** = the card stayed active for 40% of its reading time (at least 6 s), or its quiz was finished. **"Opened"** = it became the active card.                                                                                                                                                                                                                                                          | §10.4 asks for a documented, conservative threshold.                                                                                                                             |
| B6  | **Review queue:** a lesson quiz's _first_ answer enters the queue whether right or wrong (wrong → retry tomorrow, per §3.4's wrong-answer rule); retries don't. Due-ness compares calendar dates in the learner's time zone. A correct answer before the due date is "practice" and doesn't advance the streak. "Mastered" = 3 consecutive correct reviews (1 → 3 → 7 days).                                      | §3.4 says correct answers enter the queue; including wrong first answers gives them their next-day retry. Easy to change in `ProgressStore.answer`.                              |
| B7  | **Ranking (§6):** only the next unseen lesson of each trail is a candidate, so trails are always in order; every 4th slot goes to a topic outside the learner's interests; reasons shown are "Because you chose X", "Continues your trail" or "Something new". Interest and mute changes apply from the next session, so cards never jump mid-session (said in the UI).                                           | Matches §6, with deterministic per-session order.                                                                                                                                |
| B8  | **Not on the card yet:** _Share_ and _More_ (sharing needs the prerendered lesson pages of M4), and _Report issue_ (no contact channel configured). _Export/import_ is shown in Settings as plain text ("coming soon", M5), not as a dead button.                                                                                                                                                                 | No dead controls (§0.5).                                                                                                                                                         |
| B9  | The **"show lessons in other language"** preference isn't exposed: every sample lesson exists in both languages, so the toggle would do nothing. The card still labels a lesson shown in the other language.                                                                                                                                                                                                      | No controls without effect.                                                                                                                                                      |
| B10 | The onboarding **purpose** is stored but not yet used by ranking (P7).                                                                                                                                                                                                                                                                                                                                            | Needs a product decision on what each purpose should change.                                                                                                                     |
| B11 | _(Superseded by D11: no in-card scrolling.)_ **Card layout:** the hero illustration flexes to fill whatever space the text doesn't need (46–200px; 320px on desktop) and hides itself when too short to draw. Type tightens slightly below 880px of height and again at 700px or less. Text that still doesn't fit scrolls inside the card with a fade cue, and at the end, scrolling continues to the next card. | Measured with Playwright across devices (see P6).                                                                                                                                |
| B12 | **Desktop (≥ 1024px):** a sidebar with the five tabs; the feed is centered at 500px with up/down buttons on its left; a side rail (≥ 1280px) shows the current trail with progress and related lessons. Sheets become centered dialogs.                                                                                                                                                                           | §3.2 / §8 desktop layout.                                                                                                                                                        |
| B13 | **Original illustrations:** one SVG scene per lesson (20) in a shared flat style using the mint/aqua/teal palette plus topic accents; they're theme-aware. `heroMedia.license: "original"`.                                                                                                                                                                                                                       | §8 visual direction; no third-party assets.                                                                                                                                      |
| B14 | **Progress dashboard:** shows counts only from real events, immediate vs delayed (≥ 3 days) accuracy with sample sizes, "active days in the last 7" instead of a streak (no guilt), and renders nothing until data has loaded, so it never flashes false zeros.                                                                                                                                                   | §3.6 "no invented metrics".                                                                                                                                                      |
| B15 | **Storage failures** (blocked IndexedDB) keep the app usable with a banner saying progress won't be saved; an **offline** banner appears when the device goes offline.                                                                                                                                                                                                                                            | §12 friendly states.                                                                                                                                                             |
| B16 | The feed sets `data-ready` once its swipe/keyboard handlers are attached; E2E tests wait for it instead of sleeping.                                                                                                                                                                                                                                                                                              | Removed a flaky race found during testing.                                                                                                                                       |
| B17 | **Dedicated local ports:** dev server `5273`, preview `4273`, both `strictPort` (fail loudly if taken).                                                                                                                                                                                                                                                                                                           | Vite's default 5173 was already used by another local project; on macOS, `localhost` resolved to that other app while ours listened on the same port number on other interfaces. |
| B18 | **Tapping the card body opens Go deeper** (founder request). Taps on buttons and links inside the card, and text selections, are ignored. Keyboard and screen-reader users keep the explicit "Go deeper" button for the same action.                                                                                                                                                                              | Pointer shortcut without hiding the accessible path.                                                                                                                             |
| B19 | **Bug fix, plain-http IDs:** `crypto.randomUUID()` doesn't exist outside secure contexts, so on a phone opening the dev server over Wi-Fi (`http://192.168…`) every save failed and the feed couldn't start a session. IDs now come from `newId()` (`apps/web/app/platform/ids.ts`), which falls back to `crypto.getRandomValues()`.                                                                              | Found from the founder's phone screenshots (the "storage blocked" banner).                                                                                                       |
| B20 | **Bug fix, banners:** status banners (offline, storage) publish their height as `--banner-h`, and the full-height feed subtracts it, so a banner can no longer push the card under the bottom navigation.                                                                                                                                                                                                         | Same screenshots: the cards' bottoms were cut off.                                                                                                                               |
| B21 | **Bug fix, deep-dive event:** `deep_dive_opened` was never recorded (the sheet opened without going through the handler that logged it). Opening Go deeper now always records it.                                                                                                                                                                                                                                 | Found while wiring B18.                                                                                                                                                          |
| B22 | **CI E2E runs inside Playwright's official Docker image** (`mcr.microsoft.com/playwright:v1.64.1-noble`), and every job has a time limit (10/25/10 minutes). A test (`apps/web/app/ci-workflow.test.ts`) keeps the image tag equal to the installed Playwright version, and checks that deploy only runs from `main` after all checks pass.                                                                       | The first CI run hung for 14+ minutes downloading WebKit's 119 MB of Linux libraries; the image already contains them.                                                           |
| B23 | Workflow concurrency cancels superseded **pull-request** runs only; runs for `main` always finish.                                                                                                                                                                                                                                                                                                                | A newer push must never cut off a deploy halfway.                                                                                                                                |
