import { BRAND, isLocale } from '@lumen/domain';
import { useState } from 'react';
import { I18nextProvider } from 'react-i18next';
import { Links, Meta, Outlet, Scripts, ScrollRestoration, useLocation } from 'react-router';
import type { Route } from './+types/root';
import { CrashScreen } from './components/CrashScreen';
import { createI18n } from './i18n';
import { publicLocaleOf } from './public/paths';
import { NATIVE_APP } from './platform/native';
import { BOOT_SCRIPT, BOOT_SCRIPT_ID } from './platform/storage-keys';
import './styles/app.css';

export const meta: Route.MetaFunction = () => [
  { title: BRAND.name },
  {
    name: 'description',
    content:
      'Scroll with curiosity. Leave with knowledge. · Role com curiosidade. Saia sabendo mais.',
  },
];

export const links: Route.LinksFunction = () => [
  // The iPhone app (D35) is installed already: no web app manifest.
  ...(NATIVE_APP ? [] : [{ rel: 'manifest', href: '/manifest.webmanifest' }]),
  { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' },
  { rel: 'icon', href: '/favicon.ico', sizes: '48x48' },
  { rel: 'apple-touch-icon', href: '/apple-touch-icon-180x180.png' },
];

export function Layout({ children }: { children: React.ReactNode }) {
  // Public pages are in their URL's language; the app's language comes from the boot script.
  const lang = publicLocaleOf(useLocation().pathname) ?? 'pt-BR';
  return (
    <html lang={lang} data-theme="light" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <meta name="theme-color" content="#FBF8F4" media="(prefers-color-scheme: light)" />
        <meta name="theme-color" content="#121114" media="(prefers-color-scheme: dark)" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content={BRAND.shortName} />
        {/* The id keeps it on public pages when the build removes the app's code (D28). */}
        <script id={BOOT_SCRIPT_ID} dangerouslySetInnerHTML={{ __html: BOOT_SCRIPT }} />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  const [i18n] = useState(() => {
    const lang = typeof document === 'undefined' ? undefined : document.documentElement.lang;
    return createI18n(isLocale(lang) ? lang : undefined);
  });
  return (
    <I18nextProvider i18n={i18n}>
      <Outlet />
    </I18nextProvider>
  );
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  return <CrashScreen error={error} />;
}
