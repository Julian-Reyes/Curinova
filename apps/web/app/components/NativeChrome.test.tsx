import { describe, expect, it } from 'vitest';
import { externalLink, isPhotoFeed } from './NativeChrome';

describe('isPhotoFeed', () => {
  it('is the Discover feed and trail mode', () => {
    expect(isPhotoFeed('/app/discover')).toBe(true);
    expect(isPhotoFeed('/app/trail/why-is-the-sky-blue')).toBe(true);
  });

  it('is not the other screens', () => {
    expect(isPhotoFeed('/app/explore')).toBe(false);
    expect(isPhotoFeed('/app/topic/space')).toBe(false);
    expect(isPhotoFeed('/app/settings')).toBe(false);
  });
});

describe('externalLink', () => {
  const origin = 'capacitor://localhost';
  const link = (href: string) => {
    const a = document.createElement('a');
    a.href = href;
    const span = document.createElement('span');
    a.append(span);
    return span;
  };

  it('finds the web address of a tapped link, also from inside it', () => {
    expect(externalLink(link('https://example.invalid/page'), origin)).toBe(
      'https://example.invalid/page',
    );
  });

  it("ignores the app's own links and non-web schemes", () => {
    expect(externalLink(link('/app/explore'), window.location.origin)).toBeNull();
    expect(externalLink(link('mailto:someone@example.invalid'), origin)).toBeNull();
    expect(externalLink(document.createElement('div'), origin)).toBeNull();
    expect(externalLink(null, origin)).toBeNull();
  });
});
