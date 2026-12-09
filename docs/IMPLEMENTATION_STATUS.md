# Implementation status

Last updated: 2026-12-09 (batch 4 published, all 72 lessons; the iPhone app, D35, built on branch `feature/ios-app`: steps 1–5 done, the store listing waits for the contact email).

| Milestone                            | Status                          |
| ------------------------------------ | ------------------------------- |
| **M1 — Foundation**                  | ✅ Done (see below)             |
| M2 — Guest MVP slice                 | In progress                     |
| M2.5 — Product experience overhaul   | ✅ Done (signed off 2026-11-03) |
| M3 — Content pipeline tooling        | Pilot and batch 2 published     |
| M4 — Public web and growth surface   | ✅ Done (2026-11-13)            |
| M5 — Offline, polish, beta readiness | ✅ Done (2026-11-16, D28)       |
| M-iOS — iPhone app (D35)             | In progress (steps 1–5 done)    |

## M-iOS — iPhone app on the App Store (D35, in progress on `feature/ios-app`)

| Step                                                                                                                   | Status                             |
| ---------------------------------------------------------------------------------------------------------------------- | ---------------------------------- |
| 1. App build of the web app (`pnpm build:app`, `preview:app` on port 4274)                                             | ✅ Done                            |
| 2. Capacitor 9 iOS project in `apps/mobile` (bundle ID `dev.julianreyes.lumen`, iPhone portrait only, icon and splash) | ✅ Done                            |
| 3. Native share sheet, haptics, status bar, in-app browser                                                             | ✅ Done                            |
| 4. New lessons from the live site, used from the next launch                                                           | ✅ Done                            |
| 5. Cloud builds (`.github/workflows/ios.yml`): simulator build and screenshot; TestFlight upload by hand               | ✅ Written; first run needs a push |
| 6. Store listing: Privacy and Support pages, App Privacy answers, age rating, screenshots, descriptions                | Waiting for the contact email      |

- **Founder to do** ([docs/IOS_RELEASE.md](IOS_RELEASE.md)): enroll in the Apple Developer Program, create the app record and the App Store Connect API key, add the four repository secrets.
- **Not checked on a device yet:** nothing iOS-specific has run outside the browser, since this Mac can't run Xcode. The first `ios` workflow run (simulator build and screenshot) is the first real check; TestFlight on the founder's iPhone is the second. Worth trying there: reading aloud (speech voices in WKWebView), the share sheet with the story image, haptics, and the status bar over the photo feed.
- **App Store languages:** the app lists only the languages its Xcode project declares. Adding `pt-BR` there (so the store shows Portuguese) is a small follow-up.

## Next session: start here (handoff from the founder's MacBook, 2026-11-19)

The founder is moving from the MacBook to the Mac mini. Work is on branch **`content/batch-3`**, pushed to GitHub.

**1. Set up the Mac mini.**

- `git checkout content/batch-3 && git pull`, then `pnpm install`. The MacBook was missing `satori` (link-preview images) until a fresh install, and `pnpm dev` failed with `Cannot find package 'satori'`.
- `pnpm dev`, then open the review tool at http://localhost:5273/\_review. All 36 batch-3 lessons should show as reviewable. The Mac mini has the original source snapshots, so its check-drafts may show fewer warnings than the MacBook did.

**2. Finish the picture picks** (the founder's current task).

- The founder is choosing real photos to replace fake-looking AI pictures on a private comparison page: https://claude.ai/artifact/4jiAXBDDCwJu4fMBkFn41V ("Picture Picks: Batch 3 Animals"). Nine slots: sloth (discover, deeper), gecko (discover, deeper, review), hummingbird (discover, deeper, review), goosebumps (discover). Each has options A, B (real photos) and AI (keep the current picture).
- The founder will paste picks such as `sloth_slow_life discover: A`. For each pick that isn't AI: open its Commons page from the table in `docs/content/IMAGE_PROMPTS_BATCH_3.md` ("In progress"), re-read the author and license there, and download the **full-size original**. Pre-crop Discover sources to 9:16 around the animal (never the blurred fill), name files `<lesson>_<slot>.jpg`, and run `pnpm media:add <folder>`. Then fill in `origin` (`"kind": "licensed"`, creator, `"platform": "Wikimedia Commons"`, license, `sourceUrl`) and new alt text in pt-BR and en in the draft's `concept.json`. Show the founder the result in `/_review`, then run `pnpm content:validate` and a Prettier check (image-only changes need nothing else), and commit. Move finished slots to "Already done" in the briefs doc.

**3. What the founder decided on 2026-11-19** (keep to these):

- **Review means pictures.** Once the writer and verifier sessions are done, the text is trusted. The founder's review is mainly the pictures (D30).
- **AI pictures are judged by how real they look.** Fake-looking animals and body close-ups get real photos; AI is fine where it looks real (the Amazon survival dolphin, ants and frogs stay) and for diagrams. Don't composite real animals onto new backgrounds. Bird navigation, immortal jellyfish, octopus, tardigrade and the goosebumps fox haven't been judged yet: ask the founder.
- **Offer choices side by side.** For new pictures, show options in the app's real frames (like the comparison page) instead of picking alone.

**4. Not started yet** (ask before starting):

- A one-click "Approve text" button in `/_review` was offered, so the founder's review is only pictures. Not approved yet.
- `content:sources fetch` crashes the whole run when one page's body read times out. The fix (move the body read inside the error handling in `tools/content-pipeline/src/sources/fetch.ts`) was offered, not approved.

**Never push without the founder's OK** (each push needs its own).

## M1 — Foundation

| Item (§20 M1)                                                                                    | Where                                                            | Status                                           |
| ------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------- | ------------------------------------------------ |
| pnpm monorepo, strict TypeScript, Node 24                                                        | root `package.json`, `pnpm-workspace.yaml`, `tsconfig.base.json` | ✅                                               |
| Scripts: dev, typecheck, lint, test, build, content:validate, test:e2e                           | root `package.json`                                              | ✅                                               |
| CI (install, typecheck, lint, test, content:validate, build, e2e smoke) + deploy to GitHub Pages | `.github/workflows/ci.yml`                                       | ✅ runs on GitHub; deploy added 2026-10-26 (D13) |
| Zod schemas + types for all §10 entities                                                         | `packages/domain/src/schemas/`                                   | ✅                                               |
| `content:validate` with every §5.7 check                                                         | `tools/content-pipeline/src/validate/`                           | ✅ 45 unit tests, one or more per failure mode   |
| Fixtures: 2 topics × 1 trail × 4 concepts, both locales                                          | `content/fixtures/`                                              | ✅                                               |
| i18next pt-BR (default) + en, browser detection, completeness test                               | `apps/web/app/i18n/`                                             | ✅                                               |
| Design tokens (light + dark), contrast test                                                      | `apps/web/app/styles/`                                           | ✅                                               |
| Fonts with Portuguese diacritics                                                                 | Fraunces + Inter via Fontsource                                  | ✅                                               |
| PWA shell (manifest, icons, service worker, update prompt)                                       | `apps/web`                                                       | ✅ installable (E2E-verified)                    |
| Rename guard for the placeholder name                                                            | `packages/domain/test/rename-guard.test.ts`                      | ✅                                               |
| Playwright smoke at iPhone / Android / desktop sizes, both locales                               | `apps/web/e2e/`                                                  | ✅ (local runs use Chrome; see A9)               |

### Known limitations (M1)

- CI runs on GitHub. The first run hung downloading WebKit libraries; E2E now runs in Playwright's Docker image (B22).
- Local E2E emulates iPhone in Chrome; real WebKit runs only in CI (A9).
- `content:check-links` is M3 (D9).

## M2 — Guest MVP slice (interactive prototype)

| Item (§20 M2 + founder's Stage 2 list)                                                                                                  | Where                                                | Status                                        |
| --------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------- | --------------------------------------------- |
| Onboarding: language, interests, purpose, session size, theme; skippable; no sign-up or permissions (§3.1)                              | `routes/welcome.tsx`                                 | ✅                                            |
| Vertical swipe feed with buttons and keyboard; lazy rendering; position kept across tabs and trails (§3.2)                              | `features/feed/FeedView.tsx`, `routes/discover.tsx`  | ✅                                            |
| Lesson card: topic, trail step, reason, reading time, session progress, illustration, takeaway, actions (§3.2)                          | `features/feed/LessonCard.tsx`                       | ✅ (Share/More/Report: B8)                    |
| Go deeper sheet with related lessons + reasons and "continue this trail"                                                                | `features/feed/LessonSheets.tsx`                     | ✅                                            |
| Sources sheet (honest draft notice; real sources when present)                                                                          | same                                                 | ✅                                            |
| Quizzes: shuffled options, one-tap answer, explanation + misconception, screen-reader announcements (§3.3)                              | `components/QuizRunner.tsx`                          | ✅                                            |
| Spaced review as a pure function; Review tab with Due now, Review 5, Recently learned, Mastered (§3.4)                                  | `packages/domain/src/review.ts`, `routes/review.tsx` | ✅                                            |
| Explore: accent-insensitive search, topic grid, topic pages with trails first, follow/mute, filters (§3.5)                              | `routes/explore.tsx`, `routes/topic.tsx`             | ✅ (no "Newest": drafts have no publish date) |
| Library: Saved / History / Completed (§3.5)                                                                                             | `routes/library.tsx`                                 | ✅                                            |
| Progress dashboard (§3.6)                                                                                                               | `routes/you.tsx`, `packages/domain/src/stats.ts`     | ✅                                            |
| Text-to-speech with locale-matched voices and honest fallback (§3.7)                                                                    | `hooks/useSpeech.ts`                                 | ✅                                            |
| Finite sessions with soft stop; unlimited always available (§3.8)                                                                       | `features/feed/Slides.tsx`, `session.tsx`            | ✅                                            |
| Trails-lite: trail mode with exit back to the same feed position (§3.9)                                                                 | `routes/trail.tsx`                                   | ✅                                            |
| Cluster-aware ranking as a tested pure function (§6)                                                                                    | `packages/domain/src/feed.ts`                        | ✅                                            |
| `StaticContentRepository` / `IndexedDbProgressRepository` equivalents (§9.7)                                                            | `data/library.ts`, `data/progress.ts`                | ✅                                            |
| Settings: language, theme, reduced motion, session size, interests, muted topics, audio speed, review opt-in, delete data, replay intro | `routes/settings.tsx`                                | ✅ (export/import: M5)                        |
| Light/dark, desktop layout, motion with reduced-motion support                                                                          | `styles/`, `routes/tabs-layout.tsx`                  | ✅                                            |
| 20 sample lessons, 5 topics, both locales (drafts, unverified, labeled)                                                                 | `content/`                                           | ✅ (B1)                                       |
| Unit, component and E2E tests                                                                                                           | see below                                            | ✅                                            |

### Tests (2026-10-26, Node 24.22.1)

- `pnpm test`: 165 passed. Domain (review intervals, time-zone/day-boundary cases, ranking, stats), validator (45), web (storage, library/search/locale fallback, voice matching, completion threshold, QuizRunner component, i18n completeness, every used key exists, WCAG contrast), placeholder-name guard.
- `pnpm test:e2e`: 45 passed, 10 skipped (device-specific checks on other devices), across iPhone 13, iPhone SE, mid-range Android and desktop. Covers §16 E2E scenarios 1, 2, 3, 4, 5, 8 and 9, installability, tap-to-expand, "Continue reading", banner layout, saving over plain http, and the "Remember more" review card.

### Known limitations and open items (M2)

- In a mobile _browser_ (not installed), most cards show "Continue reading" because the browser's toolbars take about 190px of height (see D11 measurements).
- Local E2E uses Chrome emulating iPhones (A9); real WebKit runs in CI.
- Deployment: the live site (domain and setup in docs/DEPLOYMENT.md) goes live once GitHub Pages and DNS are configured.
- The live site builds with the `production` content channel (D22): only reviewed, published lessons. Local builds use `preview`, which also shows drafts.
- §16 E2E 6 (offline), 7 (prerendered pages) and 10 (axe) are covered.

## M2.5 — Product experience overhaul (done)

Inserted by the founder on 2026-10-26, before M3. Merged to `main` on 2026-10-28 as one squashed commit **without** the Design Lab (`experiments/m2-5/`): its history contains supplied photos whose rights were never cleared, so it stays on the local branch `feature/m2-5-ux-overhaul` and is never pushed. Paths under `experiments/` in the M2.5 docs refer to that branch.

| Item                                                                      | Where                              | Status                                 |
| ------------------------------------------------------------------------- | ---------------------------------- | -------------------------------------- |
| UX audit (visual, content, polish) with screenshots at five sizes         | `docs/M2_5_UX_OVERHAUL.md` §1      | ✅                                     |
| Three visual directions, component plan, sequence, acceptance criteria    | `docs/M2_5_UX_OVERHAUL.md`         | ✅ Concept E chosen (D14)              |
| Design Lab: concepts A–E + compare view, port 5373; E with all five tabs  | local branch only (see below)      | ✅ prototype only, no app code changed |
| Integration plan for Concept E                                            | `docs/M2_5_INTEGRATION_PLAN.md`    | ✅ approved (D15)                      |
| Plan step 1–2: decisions recorded; foundations (tokens, Inter Tight)      | `apps/web/app/styles/`             | ✅                                     |
| Plan step 3: lesson images (schema, validator, `pnpm media:add`, offline) | `packages/domain`, `tools/`        | ✅ 4 lessons with images (11 files)    |
| Discover card text for all 20 lessons (P8)                                | `docs/M2_5_CARD_TEXT.md`           | ✅ approved, in the lesson files       |
| Plan step 4: Discover card and feed                                       | `apps/web/app/features/feed/`      | ✅                                     |
| Plan step 5: Go Deeper                                                    | `LessonSheets.tsx`                 | ✅                                     |
| Plan step 6: Review (P12, question-first, full-screen session)            | `routes/review.tsx`                | ✅                                     |
| Plan step 7: Explore tiles, topic pages, trails, lesson rows              | `routes/explore.tsx`, `topic.tsx`  | ✅ 4 topics with pictures              |
| Plan step 8: Library, You, Settings, Welcome, desktop                     | `routes/`                          | ✅                                     |
| Plan step 9: review pass (fit, tap targets, contrast, image weight)       | `docs/M2_5_INTEGRATION_PLAN.md` §7 | ✅ founder signed off on phone (11-03) |

## M5 — Offline, polish, beta readiness (done 2026-11-16, D28)

| Step | Item                                                                                                    | Where                                                                      | Status                                     |
| ---- | ------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------- | ------------------------------------------ |
| 1    | Starter pack: 3 MB of Discover photos after onboarding, Settings switch, content saved on a first visit | `domain/src/starter-pack.ts`, `app/data/offline.ts`, `e2e/offline.spec.ts` | ✅                                         |
| 2    | Offline states for every screen; E2E scenario 6                                                         | `routes/app-layout.tsx`, `public/offline-page.ts`, `e2e/offline.spec.ts`   | ✅                                         |
| 3    | Public pages without the app's JavaScript                                                               | `public/site-files.ts`, `react-router.config.ts`                           | ✅                                         |
| 4    | Accessibility: axe checks in both languages and themes; manual §8 pass                                  | `e2e/a11y.spec.ts`, `components/QuizRunner.tsx`                            | ✅                                         |
| 5    | Speed: size budgets in the build; timing report on a throttled phone                                    | `budgets.ts`, `speed/speed.spec.ts`, `pnpm perf`, CI `perf-report`         | ✅ (app first-visit LCP misses its target) |
| 6    | README and `docs/RELEASE_CHECKLIST.md`                                                                  | `README.md`, `docs/RELEASE_CHECKLIST.md`                                   | ✅                                         |
| 7    | Docs                                                                                                    | `WALKTHROUGH.md`, `docs/DEPLOYMENT.md`                                     | ✅                                         |

## M4 — Public web and growth surface (done 2026-11-13, D26)

| Step | Item                                                                                                                                                                                                     | Where                                                                               | Status                                           |
| ---- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- | ------------------------------------------------ |
| 1    | Prerendered lesson, topic and trail pages in both languages; canonical, hreflang, Open Graph, JSON-LD; sitemaps and robots.txt; build check; E2E scenario 7; onboarding passes visitors on to the lesson | `app/public/`, `app/routes/public/`, `react-router.config.ts`, `e2e/public.spec.ts` | ✅                                               |
| 2    | Preview images (1200×630)                                                                                                                                                                                | `tools/content-pipeline/src/og/`                                                    | ✅                                               |
| 3    | Share button and More menu (Copy link; Report a problem waits for the email)                                                                                                                             | `features/feed/share.ts`                                                            | ✅ Share; More waits for the email               |
| 4    | Credits page; Privacy and Terms once the email exists                                                                                                                                                    | `routes/public/credits.tsx`                                                         | ✅ Credits; Privacy and Terms wait for the email |
| 5    | Analytics adapter, allowlist, Settings toggle (nothing sent yet)                                                                                                                                         | `platform/analytics.ts`                                                             | ✅ adapter; toggle comes with a provider         |
| 6    | Story images for Instagram and WhatsApp Status                                                                                                                                                           | `tools/content-pipeline/src/og/`, `features/feed/ShareSheet.tsx`                    | ✅                                               |
| 7    | Docs                                                                                                                                                                                                     | `docs/`, `WALKTHROUGH.md`                                                           | ✅                                               |

## M3 — Content pipeline (pilot and batch 2 published)

Plan approved 2026-10-28 (D18). Three build sessions, then a C1 pilot.

| Item                                                                                                                                            | Status       |
| ----------------------------------------------------------------------------------------------------------------------------------------------- | ------------ |
| `content:build` (D16 split files, image list, budgets) + app loading                                                                            | ✅ session 1 |
| `content:stats`, `content:due-review`                                                                                                           | ✅ session 1 |
| Content size: claims left out of phone files (first visit 238 KB of 350); topics on demand next (D16)                                           | ✅ step 1    |
| Content size: budget raised to 380 KB for batch 4 (first visit 379 KB pt-BR, founder 2026-12-09); topics on demand still next (D16)             | ✅           |
| Sources (`content:sources` refs, fetch, refetch), `content:check-drafts`, `content:check-links`, `content:dedupe`, writer/verifier instructions | ✅ session 2 |
| Review tool `/_review` and a fixture dry run (D20)                                                                                              | ✅ session 3 |
| C1 pilot: all five sample trails (22 lessons) reviewed and published, live 2026-11-03                                                           | ✅           |

### Batch 3 (published, merged into `main` 2026-12-01)

- All 36 lessons are reviewed and published with real or AI pictures and "How it works" diagrams (D29–D32). Fake-looking AI animal and body pictures were replaced by real photos the founder chose in `/_review`; the credits are in `docs/content/IMAGE_PROMPTS_BATCH_3.md` under "Already done".
- The Black Death lesson was reframed at the founder's request as "Did the Black Death make life better for the survivors?" (same sources and claims).

### Review tool `/_review` (session 3, 2026-10-30)

Plan: `docs/M3_REVIEW_TOOL_PLAN.md`; how to use it: `docs/CONTENT_PIPELINE.md`.

| Item                                                                                                                                                                       | Where                                                                                  |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| Review operations: queue, lesson, approve claim/locale, edit, reject, note, publish (per lesson), log, trail sync                                                          | `tools/content-pipeline/src/review/`                                                   |
| Dev-only API `/__review/api/*` (content/ only)                                                                                                                             | `apps/web/review-plugin.ts`                                                            |
| Queue and lesson screens; app components with progress writes off; keyboard flow                                                                                           | `apps/web/app/dev/review/`                                                             |
| Route only outside production builds                                                                                                                                       | `apps/web/app/routes.ts`                                                               |
| Picture options per image slot with "Use this one"; candidates in git-ignored `.media-candidates/` (D32, 2026-11-26)                                                       | `tools/content-pipeline/src/media/candidates.ts`, `apps/web/app/dev/review/Lesson.tsx` |
| Tests: operations on temp folders, fixture-trail dry run, keyboard flow, production route list (13 + 8 new tests, including a held-back related link restored on approval) | `tools/content-pipeline/test/review.test.ts`, `apps/web/app/dev/review/*.test.*`       |

Pictures are checked for accuracy with "Images checked" on each lesson (D20, 2026-11-04). Known limitations: Claims carry no position in the text, so highlighting is on the best-matching sentence; a claim with no good match is shown only in the list. A source whose snapshot can't be re-created on a machine blocks its lessons there.

### Deferred to later milestones

- M3: trail batch 2 (D19, 31 lessons) is reviewed and published (2026-11-12): all 53 lessons, 106 variants, are live and the review backlog is empty.
- Sixth topic, Nature & Animals (D25, 2026-11-12), with the Amazon survival tricks trail moved into it and a jaguar topic picture.
- Batch 2 "How it works" drawings: all 31 lessons have their own SVG scene and a ChatGPT diagram picture in the new `diagram` slot, waiting for Images checked (D23). All 22 published lessons have theirs too, checked (2026-11-11/12); a picture added later to a published lesson shows in `/_review` under "Published, pictures to check".
- M4 (done): public pages, preview and story images, Share, Credits, analytics adapter. Waiting for the julianreyes.dev email (accounts milestone): Privacy and Terms pages, _Report a problem_ and the More menu. Waiting for an analytics provider (after the LGPD question): the Settings toggle.
- M5 (done 2026-11-16): starter pack and offline after one visit, offline states, public pages without app code, axe checks, size budgets and the timing check, README and release checklist. Export moved to the accounts milestone and import is deferred (D27). Remaining P0 gates: `docs/RELEASE_CHECKLIST.md`.
- Possibly later (founder, 2026-11-16): the app's first visit paints in 4.6 s on the throttled phone against §15's 2.5 s; diagnosis and possible fixes in D28 (Speed).
- Accounts milestone (after M5, D27): Supabase sign-in and sync, the julianreyes.dev email (maybe Kit), Privacy, Terms, _Report a problem_, _Download my data_. Draft plan and open questions: `docs/ACCOUNTS_PLAN.md` (not approved; parked until batch 3 is finished, founder 2026-11-16).
