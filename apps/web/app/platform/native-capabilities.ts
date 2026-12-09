import { Browser } from '@capacitor/browser';
import { Directory, Filesystem } from '@capacitor/filesystem';
import { Haptics, NotificationType } from '@capacitor/haptics';
import { Share } from '@capacitor/share';
import { StatusBar, Style } from '@capacitor/status-bar';

/*
 * The iPhone app's native features (§9.4 PlatformCapabilities, D35). Loaded only in the app
 * (see `nativeCapabilities` in native.ts), so the website never downloads the plugins.
 */

export type ShareOutcome = 'shared' | 'cancelled';

/** The plugin rejects with this message when the learner closes the share sheet. */
const isCancel = (error: unknown) => error instanceof Error && /cancel/i.test(error.message);

/** The iPhone share sheet with a link. Throws if the sheet can't open. */
export async function shareLink(title: string, url: string): Promise<ShareOutcome> {
  try {
    await Share.share({ title, text: title, url });
    return 'shared';
  } catch (error) {
    if (isCancel(error)) return 'cancelled';
    throw error;
  }
}

async function base64(file: Blob): Promise<string> {
  const bytes = new Uint8Array(await file.arrayBuffer());
  let binary = '';
  for (let i = 0; i < bytes.length; i += 0x8000) {
    binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  }
  return btoa(binary);
}

/**
 * The share sheet with an image (a lesson's story image, §7.4). The plugin shares files by
 * address, so the image is written to the app's cache folder first.
 */
export async function shareImage(file: File, title: string): Promise<ShareOutcome> {
  const { uri } = await Filesystem.writeFile({
    path: file.name,
    data: await base64(file),
    directory: Directory.Cache,
  });
  try {
    await Share.share({ title, files: [uri] });
    return 'shared';
  } catch (error) {
    if (isCancel(error)) return 'cancelled';
    throw error;
  }
}

/** A short tap of feedback when a quiz answer is checked. Never fails the answer. */
export async function answerFeedback(correct: boolean): Promise<void> {
  await Haptics.notification({
    type: correct ? NotificationType.Success : NotificationType.Error,
  }).catch(() => undefined);
}

/** Status bar text: light over dark screens (and the photo feed), dark over light ones. */
export async function setStatusBarText(light: boolean): Promise<void> {
  await StatusBar.setStyle({ style: light ? Style.Dark : Style.Light }).catch(() => undefined);
}

/** Opens a web page in the in-app browser, so the learner stays in the app. */
export async function openInBrowser(url: string): Promise<void> {
  await Browser.open({ url });
}
