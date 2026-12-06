/**
 * Configuration des coordonnées publiques de contact et de la clé publique reCAPTCHA v3.
 * Les variables préfixées `VITE_` sont publiques côté client.
 * `RECAPTCHA_SECRET_KEY` et `FORMSPREE_ENDPOINT` restent exclusivement côté serveur (/api/contact).
 */

const getEnv = (key: keyof ImportMetaEnv, fallback = ''): string => {
  const value = import.meta.env[key]
  return typeof value === 'string' && value.trim() !== '' ? value.trim() : fallback
}

export const contactConfig = {
  email: getEnv('VITE_CONTACT_EMAIL', 'votre.email@exemple.com'),
  phone: getEnv('VITE_CONTACT_PHONE', '+229 XX XX XX XX'),
  linkedin: getEnv('VITE_CONTACT_LINKEDIN', 'https://linkedin.com/in/votre-profil'),
  location: getEnv('VITE_CONTACT_LOCATION', 'Abomey-Calavi, Bénin'),
  /** Clé publique reCAPTCHA v3 (site key) */
  recaptchaSiteKey: getEnv('VITE_RECAPTCHA_SITE_KEY', ''),
} as const

/** Indique si reCAPTCHA v3 est configuré côté client */
export const isRecaptchaConfigured = Boolean(
  contactConfig.recaptchaSiteKey && contactConfig.recaptchaSiteKey.length > 10
)
