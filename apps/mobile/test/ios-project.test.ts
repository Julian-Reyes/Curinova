import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { BRAND, CODENAME } from '../../../packages/domain/src/brand.ts';
import config from '../capacitor.config.ts';
import { INFO_PLIST, PBXPROJ, plistString, setPlistString } from '../scripts/ios-project.ts';

const plist = readFileSync(INFO_PLIST, 'utf8');
const pbxproj = readFileSync(PBXPROJ, 'utf8');
const settings = (key: string) =>
  [...pbxproj.matchAll(new RegExp(`\\b${key} = ([^;]+);`, 'g'))].map((m) => m[1]);

describe('the iOS project (D35)', () => {
  it('uses the permanent bundle ID: the domain plus the codename, never the display name', () => {
    expect(config.appId).toBe(`dev.julianreyes.${CODENAME}`);
    expect(settings('PRODUCT_BUNDLE_IDENTIFIER')).toEqual([config.appId, config.appId]);
    expect(config.appId?.toLowerCase()).not.toContain(BRAND.name.toLowerCase());
  });

  it("keeps the app's origin, which holds the learner's progress", () => {
    expect(config.server?.iosScheme).toBe('capacitor');
    expect(config.server?.hostname).toBe('localhost');
  });

  it('shows the display name from brand.ts (run `pnpm mobile:sync` after a rename)', () => {
    expect(plistString(plist, 'CFBundleDisplayName')).toBe(BRAND.name);
    expect(config.appName).toBe(BRAND.name);
  });

  it('is an iPhone app, portrait only', () => {
    expect(settings('TARGETED_DEVICE_FAMILY')).toEqual(['1', '1']);
    const orientations = /<key>UISupportedInterfaceOrientations<\/key>\s*<array>([\s\S]*?)<\/array>/
      .exec(plist)?.[1]
      ?.match(/<string>[^<]+<\/string>/g);
    expect(orientations).toEqual(['<string>UIInterfaceOrientationPortrait</string>']);
    expect(plist).not.toContain('UISupportedInterfaceOrientations~ipad');
  });

  it('declares that it uses no non-exempt encryption (HTTPS only)', () => {
    expect(plist).toMatch(/<key>ITSAppUsesNonExemptEncryption<\/key>\s*<false\/>/);
  });

  it('loads the app build', () => {
    expect(config.webDir).toBe('../web/build-ios/client');
  });
});

describe('setPlistString', () => {
  const sample = '<dict>\n\t<key>CFBundleDisplayName</key>\n\t<string>Old</string>\n</dict>';

  it('replaces a string value and escapes it', () => {
    expect(
      plistString(setPlistString(sample, 'CFBundleDisplayName', 'A & B'), 'CFBundleDisplayName'),
    ).toBe('A &amp; B');
  });

  it('refuses a key that is not there', () => {
    expect(() => setPlistString(sample, 'CFBundleName', 'X')).toThrow(/no string/);
  });
});

describe('native plugins', () => {
  const deps = (pkg: string) =>
    (
      JSON.parse(readFileSync(join(import.meta.dirname, pkg), 'utf8')) as {
        dependencies: Record<string, string>;
      }
    ).dependencies;

  it('every plugin the web app calls is linked into the iOS app, at the same version', () => {
    const web = Object.entries(deps('../../web/package.json')).filter(([name]) =>
      name.startsWith('@capacitor/'),
    );
    const mobile = deps('../package.json');
    expect(web.length).toBeGreaterThan(0);
    for (const [name, version] of web) expect([name, mobile[name]]).toEqual([name, version]);
  });
});
