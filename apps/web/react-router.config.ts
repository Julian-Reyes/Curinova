import type { Config } from '@react-router/dev/config';
import { renameSync, rmSync } from 'node:fs';
import { join } from 'node:path';
// Relative imports with extensions: this file is loaded by Node (see vite.config.ts).
import { SITE_URL } from '../../packages/domain/src/brand.ts';
import { writeOfflinePage } from './app/public/offline-page.ts';
import { checkBudgets } from './budgets.ts';
import { checkPrerenderedPages, removeAppCode, writeSiteFiles } from './app/public/site-files.ts';
import { listSitePages } from './app/public/site-pages.ts';

interface PwaPlugin {
  name: string;
  api?: { generateSW: () => Promise<void> };
}

/** The content bundle written by the lumen-content plugin at the start of every build. */
const CONTENT_DIR = join(import.meta.dirname, 'public/content');

/**
 * The iPhone app's build (D35, `pnpm build:app`): the app screens only, in build-ios/client
 * (not inside build/, which the website's build empties), with no public pages, link
 * previews, sitemaps or service worker.
 */
const NATIVE = process.env.LUMEN_PUBLIC_PLATFORM === 'ios';

export default {
  appDirectory: 'app',
  ssr: false,
  buildDirectory: NATIVE ? 'build-ios' : 'build',
  // The app shell, plus a static page for every published lesson, topic and trail (§7.1).
  // The iPhone app has no public pages (D35).
  prerender: NATIVE ? ['/'] : () => ['/', ...listSitePages(CONTENT_DIR).map((p) => p.path)],
  future: {
    v8_middleware: true,
    v8_passThroughRequests: true,
    v8_splitRouteModules: true,
    v8_trailingSlashAwareDataRequests: true,
    // v8_viteEnvironmentApi stays off: with it, vite-plugin-pwa 2.0 emits no service worker.
    v8_viteEnvironmentApi: false,
  },
  async buildEnd({ viteConfig, reactRouterConfig }) {
    if (NATIVE) {
      const appDir = join(reactRouterConfig.buildDirectory, 'client');
      // Link-preview images are copied from public/ with everything else; the app has no
      // public pages to preview (D35), so they'd only make it bigger.
      rmSync(join(appDir, 'og'), { recursive: true, force: true });
      // The app serves index.html for every screen, including a reload on /app/discover. The
      // prerendered "/" carries data for "/" only; the SPA shell hydrates any screen.
      renameSync(join(appDir, '__spa-fallback.html'), join(appDir, 'index.html'));
      return;
    }
    // Sitemaps and robots.txt, then the build check: every public page must have its
    // static HTML with title, description, canonical, hreflang, og:image and JSON-LD (§16).
    const clientDir = join(reactRouterConfig.buildDirectory, 'client');
    const pages = listSitePages(CONTENT_DIR);
    writeSiteFiles(clientDir, pages, SITE_URL);
    // Public pages are plain HTML: no app code to download (D28).
    removeAppCode(clientDir, pages);
    const problems = checkPrerenderedPages(clientDir, pages, SITE_URL);
    if (problems.length > 0)
      throw new Error(`Prerendered pages are incomplete:\n${problems.slice(0, 20).join('\n')}`);
    // What the service worker shows for a public page while offline (D28).
    writeOfflinePage(clientDir);
    // Size budgets (§15, D28): the build fails over any of them.
    const budgets = checkBudgets(
      clientDir,
      pages.map((p) => p.path),
    );
    for (const line of budgets.report) console.log(`  budget · ${line}`);
    if (budgets.problems.length > 0)
      throw new Error(`Over the size budget:\n${budgets.problems.join('\n')}`);

    // vite-plugin-pwa builds the service worker before React Router prerenders HTML,
    // so the first precache list misses index.html and the SPA fallback. Regenerate it
    // once everything is on disk. See docs/DECISIONS.md (D-PWA-1).
    const pwa = viteConfig.plugins.find((p) => p.name === 'vite-plugin-pwa') as
      PwaPlugin | undefined;
    if (pwa?.api === undefined)
      throw new Error('vite-plugin-pwa not found; the service worker would be stale');
    await pwa.api.generateSW();
  },
} satisfies Config;
