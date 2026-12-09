import { SITE_URL } from '@lumen/domain';
import { describe, expect, it } from 'vitest';
import { NATIVE_APP, PLATFORM, siteUrl } from './native';

describe('siteUrl', () => {
  it('keeps the site linking to its own pages by path', () => {
    expect(siteUrl('/pt/creditos/', false)).toBe('/pt/creditos/');
  });

  it('points the iPhone app at the live site (D35)', () => {
    expect(siteUrl('/en/credits/', true)).toBe(`${SITE_URL}/en/credits/`);
  });

  it('leaves full addresses alone', () => {
    expect(siteUrl('https://example.invalid/x', true)).toBe('https://example.invalid/x');
  });

  it('is a web build unless built for iOS', () => {
    expect(PLATFORM).toBe('web');
    expect(NATIVE_APP).toBe(false);
  });
});
