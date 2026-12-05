/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_CONTACT_EMAIL: string
  readonly VITE_CONTACT_PHONE: string
  readonly VITE_CONTACT_LINKEDIN: string
  readonly VITE_CONTACT_LOCATION: string
  readonly VITE_FORMSPREE_ENDPOINT: string
  readonly VITE_RECAPTCHA_SITE_KEY: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}

/** Types pour Google reCAPTCHA v3 */
interface Grecaptcha {
  ready: (callback: () => void) => void
  execute: (siteKey: string, options: { action: string }) => Promise<string>
}

interface Window {
  grecaptcha?: Grecaptcha
}
