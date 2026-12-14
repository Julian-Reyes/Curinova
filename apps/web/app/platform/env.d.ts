/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** "ios" for the iPhone app build (D35); unset or "web" for the website. */
  readonly LUMEN_PUBLIC_PLATFORM?: string;
}
