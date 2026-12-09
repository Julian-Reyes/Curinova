import {
  ContentIndexSchema,
  ContentManifestSchema,
  MediaFileSchema,
  restoreMediaHashes,
  TopicFileSchema,
  type ContentManifest,
} from '@lumen/domain';

/*
 * New lessons without an App Store update (D35). The iPhone app carries the content it was
 * built with. When online it asks the live site for its content manifest; if the files
 * differ, it downloads the ones it lacks, checks them against the same schemas the app
 * reads them with, and keeps them on the device. They're used from the next launch, so
 * lessons never change under the learner. Anything that fails a check is thrown away and
 * the app keeps what it has: content that needs a newer app (a new topic icon, say) waits
 * for the App Store update.
 */

/** The downloaded content in use, and the bundled content it was downloaded on top of. */
export interface ActiveContent {
  manifest: ContentManifest;
  /** `bundleKey` of the app's own content when this was downloaded. */
  base: string;
}

/** Where downloaded files and the active manifest are kept (IndexedDB in the app). */
export interface ContentStore {
  getActive(): Promise<ActiveContent | undefined>;
  /** Saves the files, then makes `active` current and drops files it no longer names. */
  setActive(active: ActiveContent, files: ReadonlyMap<string, unknown>): Promise<void>;
  file(name: string): Promise<unknown>;
  has(name: string): Promise<boolean>;
  clear(): Promise<void>;
}

/** Every content file a manifest names, besides itself. */
export function manifestFiles(manifest: ContentManifest): string[] {
  const topics = Object.values(manifest.topics).flatMap((byLocale) => Object.values(byLocale));
  return [manifest.index, manifest.media, ...topics].sort();
}

/** Identifies a set of content files: equal keys, same content. */
export function bundleKey(manifest: ContentManifest): string {
  return manifestFiles(manifest).join(',');
}

/**
 * The manifest to load: the downloaded one if it was downloaded on top of this very app
 * build, otherwise the app's own (an App Store update brings newer content than the old
 * download, so that download is cleared).
 */
export async function activeManifest(
  bundled: ContentManifest,
  store: ContentStore,
): Promise<{ manifest: ContentManifest; downloaded: boolean }> {
  const active = await store.getActive().catch(() => undefined);
  if (active?.base === bundleKey(bundled)) return { manifest: active.manifest, downloaded: true };
  if (active) await store.clear().catch(() => undefined);
  return { manifest: bundled, downloaded: false };
}

export type UpdateResult = 'up-to-date' | 'downloaded' | 'rejected';

/** Whether content made at `a` is newer than content made at `b` (unknown times aren't). */
export function isNewer(a: string | undefined, b: string | undefined): boolean {
  if (a === undefined || Number.isNaN(Date.parse(a))) return false;
  if (b === undefined || Number.isNaN(Date.parse(b))) return true;
  return Date.parse(a) > Date.parse(b);
}

/**
 * Checks the live site for newer content and downloads it for the next launch.
 * `fetchRemote` reads a file from the site's /content/ folder; `readBundled` from the app's.
 * Network failures throw (try again later); content that fails a check is 'rejected'.
 */
export async function checkForUpdate(options: {
  bundled: ContentManifest;
  store: ContentStore;
  fetchRemote: (name: string) => Promise<unknown>;
  readBundled: (name: string) => Promise<unknown>;
}): Promise<UpdateResult> {
  const { bundled, store, fetchRemote, readBundled } = options;
  const parsed = ContentManifestSchema.safeParse(await fetchRemote('manifest.json'));
  if (!parsed.success || parsed.data.channel !== 'production') return 'rejected';
  const remote = parsed.data;
  const { manifest: current } = await activeManifest(bundled, store);
  if (bundleKey(remote) === bundleKey(current)) return 'up-to-date';
  // Only newer content: an app built ahead of the site never steps back to the site's.
  if (!isNewer(remote.generatedAt, current.generatedAt)) return 'up-to-date';

  const inBundle = new Set(manifestFiles(bundled));
  const downloaded = new Map<string, unknown>();
  for (const name of manifestFiles(remote)) {
    if (inBundle.has(name) || (await store.has(name))) continue;
    downloaded.set(name, await fetchRemote(name));
  }
  const read = (name: string): Promise<unknown> =>
    downloaded.has(name)
      ? Promise.resolve(downloaded.get(name))
      : inBundle.has(name)
        ? readBundled(name)
        : store.file(name);

  // The same checks the app's loader makes, on every file, before anything is kept.
  try {
    const index = ContentIndexSchema.parse(await read(remote.index));
    restoreMediaHashes(index, MediaFileSchema.parse(await read(remote.media)));
    for (const byLocale of Object.values(remote.topics)) {
      for (const name of Object.values(byLocale)) TopicFileSchema.parse(await read(name));
    }
  } catch {
    return 'rejected';
  }
  await store.setActive({ manifest: remote, base: bundleKey(bundled) }, downloaded);
  return 'downloaded';
}
