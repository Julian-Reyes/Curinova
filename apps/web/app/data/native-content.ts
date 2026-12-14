import {
  CONTENT_DIR,
  ContentManifestSchema,
  MANIFEST_FILE,
  MediaFileSchema,
  SITE_URL,
  type ContentManifest,
} from '@lumen/domain';
import { setBundledMedia } from '../platform/media-origin';
import { indexedDbContentStore } from './content-store';
import { activeManifest, checkForUpdate, type ContentStore } from './content-updates';

/*
 * The iPhone app's content (D35): its own files, or newer ones downloaded from the live
 * site. Loaded only in the app (see library.ts), so the website never includes this code.
 */

let store: ContentStore | undefined;
const contentStore = () => (store ??= indexedDbContentStore());

async function fetchJson(url: string, init?: RequestInit): Promise<unknown> {
  const response = await fetch(url, init);
  if (!response.ok) throw new Error(`${url}: HTTP ${String(response.status)}`);
  return response.json();
}
const readBundled = (name: string) => fetchJson(`${CONTENT_DIR}/${name}`);

/** The manifest to load and a reader for its files. Falls back to the app's own content. */
export async function nativeContentFiles(): Promise<{
  manifest: ContentManifest;
  file: (name: string) => Promise<unknown>;
}> {
  const bundled = ContentManifestSchema.parse(await readBundled(MANIFEST_FILE));
  try {
    const { manifest, downloaded } = await activeManifest(bundled, contentStore());
    if (!downloaded) {
      setBundledMedia(null);
      return { manifest, file: readBundled };
    }
    setBundledMedia(MediaFileSchema.parse(await readBundled(bundled.media)));
    const own = new Set([
      bundled.index,
      bundled.media,
      ...Object.values(bundled.topics).flatMap((t) => Object.values(t)),
    ]);
    return {
      manifest,
      file: (name) => (own.has(name) ? readBundled(name) : contentStore().file(name)),
    };
  } catch {
    // Unreadable downloads: start again from the app's own content.
    await contentStore()
      .clear()
      .catch(() => undefined);
    setBundledMedia(null);
    return { manifest: bundled, file: readBundled };
  }
}

const CHECK_EVERY_MS = 6 * 60 * 60 * 1000;
let lastCheck = 0;
let checking = false;

/** Checks the live site for newer lessons now and then; they're used from the next launch. */
async function check(): Promise<void> {
  if (checking || !navigator.onLine || Date.now() - lastCheck < CHECK_EVERY_MS) return;
  checking = true;
  try {
    const bundled = ContentManifestSchema.parse(await readBundled(MANIFEST_FILE));
    await checkForUpdate({
      bundled,
      store: contentStore(),
      fetchRemote: (name) =>
        fetchJson(`${SITE_URL}${CONTENT_DIR}/${name}`, {
          cache: 'no-store',
          signal: AbortSignal.timeout(20_000),
        }),
      readBundled,
    });
    lastCheck = Date.now();
  } catch {
    // Offline or the site failed: try again on the next check.
  } finally {
    checking = false;
  }
}

/** Starts the checks: a few seconds after launch, then when the app comes back to the front. */
export function startContentUpdates(): () => void {
  const timer = setTimeout(() => void check(), 5000);
  const onVisible = () => {
    if (document.visibilityState === 'visible') void check();
  };
  document.addEventListener('visibilitychange', onVisible);
  return () => {
    clearTimeout(timer);
    document.removeEventListener('visibilitychange', onVisible);
  };
}
