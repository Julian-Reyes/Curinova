import { SITE_URL } from '@lumen/domain';

/**
 * The platform this build is for (D35): "web" (the site and PWA) or "ios" (the iPhone app,
 * built with `pnpm build:app`). Set at build time, so a web build drops every native-only
 * branch, and the native plugins with it.
 */
export const PLATFORM: 'web' | 'ios' =
  import.meta.env.LUMEN_PUBLIC_PLATFORM === 'ios' ? 'ios' : 'web';

/** True in the iPhone app. */
export const NATIVE_APP = PLATFORM === 'ios';

/**
 * The address of a page on the website. The site links to its own pages by path; the app
 * has none of them (D35), so it links to the live site.
 */
export function siteUrl(path: string, native: boolean = NATIVE_APP): string {
  if (/^https?:\/\//.test(path)) return path;
  return native ? `${SITE_URL}${path}` : path;
}

/**
 * The native features (D35), loaded on demand. Call only when `NATIVE_APP` is true: the
 * check is a build-time constant, so the website's build drops the plugins entirely.
 */
export function nativeCapabilities(): Promise<typeof import('./native-capabilities')> {
  // The literal test (not NATIVE_APP) is what lets the bundler leave the import out.
  return import.meta.env.LUMEN_PUBLIC_PLATFORM === 'ios'
    ? import('./native-capabilities')
    : Promise.reject(new Error('Native features exist only in the iPhone app.'));
}
