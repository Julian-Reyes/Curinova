# Releasing the iPhone app (D35)

The iPhone app is the web app wrapped with Capacitor (`apps/mobile`). It is built in the
cloud by `.github/workflows/ios.yml`, because building for iOS needs Xcode 27 and the
founder's MacBook Pro (2017, macOS 13) can't run it. Nothing here costs money except
Apple's Developer Program ($99 a year).

## How the app is made

```bash
pnpm build:app      # the app's files, in apps/web/build-ios/client (production lessons only)
pnpm preview:app    # look at them in a browser at http://localhost:4274
pnpm mobile:sync    # copy them into the Xcode project (apps/mobile/ios)
pnpm mobile:build   # both of the above
```

- **Bundle ID** `dev.julianreyes.lumen` and the app's origin `capacitor://localhost` are
  permanent: the learner's progress lives under that origin. Never change them.
- **Display name** comes from `packages/domain/src/brand.ts`; `pnpm mobile:sync` writes it
  into the Xcode project. After a rename, run `pnpm mobile:sync` and commit.
- **Version**: `MARKETING_VERSION` in the Xcode project (1.0.0). The build number is the
  GitHub run number, so every upload is newer than the last.
- **New lessons without an App Store update**: a few seconds after launch, and when the app
  comes back to the front (at most every 6 hours), it reads the live site's
  `/content/manifest.json`. If that content is
  newer (its `generatedAt`, the commit time), it downloads the changed files, checks them
  with the same schemas, keeps them on the phone and uses them from the next launch.
  Pictures the app doesn't carry load from the live site. Content that needs a newer app
  (a new topic icon, say) fails the check and waits for the next App Store version. An
  App Store update with newer built-in content drops the old download.

## One-time setup (founder)

1. **Apple Developer Program.** Enroll as an Individual with your Apple Account at
   developer.apple.com/programs ($99 a year, renewed on the enrollment date).
2. **Team ID.** developer.apple.com → Account → Membership details → Team ID.
3. **App record.** appstoreconnect.apple.com → Apps → + → New App: platform iOS, name
   the display name in `brand.ts`, primary language Portuguese (Brazil), bundle ID `dev.julianreyes.lumen`
   (register it under Certificates, IDs & Profiles → Identifiers first if it isn't
   listed), SKU `lumen`.
4. **API key.** App Store Connect → Users and Access → Integrations → App Store Connect
   API → Team Keys → +. Name it `GitHub Actions`, access **Admin** (Xcode's cloud signing
   creates the distribution certificate, which needs Admin). Download the `.p8` file (it
   can be downloaded only once) and note the Key ID and the Issuer ID.
5. **Repository secrets.** GitHub → the repository → Settings → Secrets and variables →
   Actions → New repository secret, four times:
   - `ASC_KEY_ID`: the Key ID
   - `ASC_ISSUER_ID`: the Issuer ID
   - `ASC_KEY_P8`: the whole text of the `.p8` file, including the BEGIN and END lines
   - `APPLE_TEAM_ID`: the Team ID

   Keep the `.p8` file somewhere safe off the repository, or delete it: a new key can be
   made any time.

## Making a TestFlight build

1. GitHub → Actions → **ios** → Run workflow → branch `main`, tick **Upload to
   TestFlight** → Run.
2. The `simulator` job builds the app and keeps a screenshot (the run's
   `ios-simulator-screenshot` artifact); then `testflight` signs and uploads it.
3. After 10 to 30 minutes of processing, the build appears in App Store Connect →
   TestFlight. Add yourself as an internal tester and install it with the TestFlight app.

The `simulator` job also runs by itself when app code changes on `main` or in a pull
request, so a change that breaks the iPhone build shows up straight away. GitHub doesn't
charge for these runs on a public repository.
