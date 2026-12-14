import { SITE_URL, type MediaFile } from '@lumen/domain';

/*
 * Where a lesson or topic picture loads from (D35). The website and an iPhone app on its own
 * content load every picture from their own files. Once the app runs on downloaded content,
 * pictures it doesn't carry (new lessons, replaced pictures) load from the live site.
 */
let bundledMedia: MediaFile | null = null;

/** The app's own picture list, set when it runs on downloaded content (null: all local). */
export function setBundledMedia(media: MediaFile | null): void {
  bundledMedia = media;
}

type ImageKey = { conceptId: string; slot: string } | { topicId: string };

/** Whether a picture is inside the app: its file hash is the one the app was built with. */
export function isBundledImage(media: MediaFile, key: ImageKey, hash: string): boolean {
  const bundledHash =
    'topicId' in key
      ? media.topics[key.topicId]
      : (media.concepts[key.conceptId] as Record<string, string> | undefined)?.[key.slot];
  return bundledHash === hash;
}

/** The address to load a picture from: its own path, or the live site's copy. */
export function imageSrc(path: string, key: ImageKey, hash: string): string {
  if (bundledMedia === null || isBundledImage(bundledMedia, key, hash)) return path;
  return `${SITE_URL}${path}`;
}
