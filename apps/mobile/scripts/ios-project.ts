import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

/** The iOS project's files that hold settings the repository keeps in step (D35). */
export const IOS_DIR = join(import.meta.dirname, '../ios/App');
export const INFO_PLIST = join(IOS_DIR, 'App/Info.plist');
export const PBXPROJ = join(IOS_DIR, 'App.xcodeproj/project.pbxproj');

const escapeXml = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** The string value of a top-level key in an Info.plist, or undefined. */
export function plistString(plist: string, key: string): string | undefined {
  const match = new RegExp(`<key>${key}</key>\\s*<string>([^<]*)</string>`).exec(plist);
  return match?.[1];
}

/** The Info.plist with `key` set to `value` (the key must already be there). */
export function setPlistString(plist: string, key: string, value: string): string {
  const pattern = new RegExp(`(<key>${key}</key>\\s*<string>)[^<]*(</string>)`);
  if (!pattern.test(plist)) throw new Error(`Info.plist has no string for ${key}`);
  return plist.replace(pattern, `$1${escapeXml(value)}$2`);
}

/** Writes the home-screen name into the iOS project: it comes from brand.ts only. */
export function writeDisplayName(name: string, file = INFO_PLIST): boolean {
  const before = readFileSync(file, 'utf8');
  const after = setPlistString(before, 'CFBundleDisplayName', name);
  if (after !== before) writeFileSync(file, after);
  return after !== before;
}
