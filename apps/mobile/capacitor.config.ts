import type { CapacitorConfig } from '@capacitor/cli';
import { BRAND } from '../../packages/domain/src/brand.ts';

/**
 * The iPhone app (D35). `pnpm mobile:sync` copies the app build (`pnpm build:app`) into the
 * iOS project and writes the display name from brand.ts into it.
 */
const config: CapacitorConfig = {
  // Permanent once on the App Store (P5): the founder's domain plus the codename, never the
  // display name.
  appId: 'dev.julianreyes.lumen',
  appName: BRAND.name,
  webDir: '../web/build-ios/client',
  server: {
    // The app's own address, capacitor://localhost. Never change either: the learner's
    // progress lives in IndexedDB under this origin, and a new one starts empty.
    iosScheme: 'capacitor',
    hostname: 'localhost',
  },
  ios: {
    // The web app lays itself out around the notch and home bar (viewport-fit=cover).
    contentInset: 'never',
  },
};

export default config;
