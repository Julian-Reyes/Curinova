import type { ContentManifest } from '@lumen/domain';
import { describe, expect, it } from 'vitest';
import {
  activeManifest,
  bundleKey,
  checkForUpdate,
  isNewer,
  manifestFiles,
  type ActiveContent,
  type ContentStore,
} from './content-updates';

function memoryStore(initial?: ActiveContent): ContentStore & { files: Map<string, unknown> } {
  let active = initial;
  const files = new Map<string, unknown>();
  return {
    files,
    getActive: () => Promise.resolve(active),
    setActive: (next, add) => {
      for (const [name, data] of add) files.set(name, data);
      active = next;
      return Promise.resolve();
    },
    file: (name) =>
      files.has(name) ? Promise.resolve(files.get(name)) : Promise.reject(new Error(name)),
    has: (name) => Promise.resolve(files.has(name)),
    clear: () => {
      files.clear();
      active = undefined;
      return Promise.resolve();
    },
  };
}

const manifest = (suffix: string, generatedAt?: string): ContentManifest => ({
  version: 1,
  channel: 'production',
  index: `index.${suffix}.json`,
  media: `media.${suffix}.json`,
  topics: { space: { 'pt-BR': `space.pt-BR.${suffix}.json`, en: `space.en.${suffix}.json` } },
  ...(generatedAt === undefined ? {} : { generatedAt }),
});

const emptyIndex = { topics: [], clusters: [], concepts: [] };
const emptyMedia = { concepts: {}, topics: {} };
const emptyTopic = { variants: [], questions: [], sources: [] };
/** Valid (empty) content for every file of a manifest. */
const filesOf = (m: ContentManifest): Record<string, unknown> => ({
  [m.index]: emptyIndex,
  [m.media]: emptyMedia,
  ...Object.fromEntries(
    Object.values(m.topics).flatMap((t) => Object.values(t).map((n) => [n, emptyTopic])),
  ),
});

function site(remote: unknown, files: Record<string, unknown>) {
  const fetched: string[] = [];
  return {
    fetched,
    fetchRemote: (name: string) => {
      fetched.push(name);
      if (name === 'manifest.json') return Promise.resolve(remote);
      return name in files ? Promise.resolve(files[name]) : Promise.reject(new Error('404'));
    },
  };
}

const bundled = manifest('a', '2026-12-01T10:00:00Z');
const readBundled = (name: string) => Promise.resolve(filesOf(bundled)[name]);

describe('content updates (D35)', () => {
  it('lists every file a manifest names', () => {
    expect(manifestFiles(bundled)).toEqual([
      'index.a.json',
      'media.a.json',
      'space.en.a.json',
      'space.pt-BR.a.json',
    ]);
  });

  it('downloads newer content from the site and keeps it for the next launch', async () => {
    const store = memoryStore();
    const remote = manifest('b', '2026-12-05T10:00:00Z');
    const { fetchRemote, fetched } = site(remote, filesOf(remote));
    expect(await checkForUpdate({ bundled, store, fetchRemote, readBundled })).toBe('downloaded');
    expect(fetched).toEqual(['manifest.json', ...manifestFiles(remote)]);
    expect(await activeManifest(bundled, store)).toEqual({ manifest: remote, downloaded: true });
  });

  it('downloads only the files the app lacks', async () => {
    const store = memoryStore();
    const remote = { ...manifest('b', '2026-12-05T10:00:00Z'), index: bundled.index };
    const { fetchRemote, fetched } = site(remote, filesOf(remote));
    await checkForUpdate({ bundled, store, fetchRemote, readBundled });
    expect(fetched).not.toContain(bundled.index);
    expect(store.files.has(bundled.index)).toBe(false);
  });

  it('does nothing when the site has the same content', async () => {
    const { fetchRemote, fetched } = site(bundled, {});
    const store = memoryStore();
    expect(await checkForUpdate({ bundled, store, fetchRemote, readBundled })).toBe('up-to-date');
    expect(fetched).toEqual(['manifest.json']);
  });

  it('never steps back to older content than the app has', async () => {
    const remote = manifest('old', '2026-11-20T10:00:00Z');
    const { fetchRemote, fetched } = site(remote, filesOf(remote));
    const store = memoryStore();
    expect(await checkForUpdate({ bundled, store, fetchRemote, readBundled })).toBe('up-to-date');
    expect(fetched).toEqual(['manifest.json']);
  });

  it('rejects content that fails the checks, and keeps what it has', async () => {
    const remote = manifest('b', '2026-12-05T10:00:00Z');
    const files = { ...filesOf(remote), [remote.media]: { concepts: 'broken' } };
    const { fetchRemote } = site(remote, files);
    const store = memoryStore();
    expect(await checkForUpdate({ bundled, store, fetchRemote, readBundled })).toBe('rejected');
    expect(await store.getActive()).toBeUndefined();
  });

  it('rejects a manifest that is not production content', async () => {
    const { fetchRemote } = site(
      { ...manifest('b', '2026-12-05T10:00:00Z'), channel: 'preview' },
      {},
    );
    expect(await checkForUpdate({ bundled, store: memoryStore(), fetchRemote, readBundled })).toBe(
      'rejected',
    );
  });

  it('lets a network failure through, to try again later', async () => {
    const remote = manifest('b', '2026-12-05T10:00:00Z');
    const { fetchRemote } = site(remote, {});
    await expect(
      checkForUpdate({ bundled, store: memoryStore(), fetchRemote, readBundled }),
    ).rejects.toThrow('404');
  });

  it('drops a download made on top of an older app build (an App Store update)', async () => {
    const store = memoryStore({ manifest: manifest('b'), base: bundleKey(manifest('older')) });
    expect(await activeManifest(bundled, store)).toEqual({ manifest: bundled, downloaded: false });
    expect(await store.getActive()).toBeUndefined();
  });

  it('orders content by when it was made; unknown times are never newer', () => {
    expect(isNewer('2026-12-05T10:00:00Z', '2026-12-01T10:00:00Z')).toBe(true);
    expect(isNewer('2026-12-01T10:00:00Z', '2026-12-01T10:00:00Z')).toBe(false);
    expect(isNewer(undefined, '2026-12-01T10:00:00Z')).toBe(false);
    expect(isNewer('2026-12-01T10:00:00Z', undefined)).toBe(true);
  });
});
