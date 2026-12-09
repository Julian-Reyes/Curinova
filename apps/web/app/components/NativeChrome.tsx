import { useEffect, useState } from 'react';
import { useLocation } from 'react-router';
import { nativeContent } from '../data/library';
import { nativeCapabilities } from '../platform/native';

/** Screens where a full-bleed photo card sits under the status bar. */
export function isPhotoFeed(pathname: string): boolean {
  return /^\/app\/(discover|trail\/[^/]+)\/?$/.test(pathname);
}

/** The address a tapped link leaves the app for, or null for the app's own links. */
export function externalLink(target: EventTarget | null, origin: string): string | null {
  const link = target instanceof Element ? target.closest('a[href]') : null;
  if (!(link instanceof HTMLAnchorElement)) return null;
  const url = new URL(link.href, origin);
  if (url.origin === origin || (url.protocol !== 'https:' && url.protocol !== 'http:')) return null;
  return url.href;
}

/**
 * iPhone-app behaviour with no web equivalent (D35). Renders nothing. Mounted only when
 * `NATIVE_APP` is true.
 *
 * - Links to other sites (sources, Credits) open in the in-app browser, not Safari.
 * - The status bar text is light over dark screens and the photo feed, dark otherwise.
 * - `data-platform="ios"` on <html> lets the styles drop web-only touches (link callouts).
 * - Newer lessons are downloaded from the live site, for the next launch.
 */
export function NativeChrome() {
  const { pathname } = useLocation();
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme);

  useEffect(() => {
    const html = document.documentElement;
    html.dataset.platform = 'ios';
    const observer = new MutationObserver(() => {
      setTheme(html.dataset.theme);
    });
    observer.observe(html, { attributes: true, attributeFilter: ['data-theme'] });
    return () => {
      observer.disconnect();
    };
  }, []);

  // New lessons from the live site, for the next launch.
  useEffect(() => {
    let stop: (() => void) | undefined;
    let cancelled = false;
    void nativeContent()?.then((content) => {
      if (!cancelled) stop = content.startContentUpdates();
    });
    return () => {
      cancelled = true;
      stop?.();
    };
  }, []);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      const url = externalLink(event.target, window.location.origin);
      if (url === null) return;
      event.preventDefault();
      void nativeCapabilities().then((native) => native.openInBrowser(url));
    };
    document.addEventListener('click', onClick);
    return () => {
      document.removeEventListener('click', onClick);
    };
  }, []);

  const lightText = theme === 'dark' || isPhotoFeed(pathname);
  useEffect(() => {
    void nativeCapabilities().then((native) => native.setStatusBarText(lightText));
  }, [lightText]);

  return null;
}
