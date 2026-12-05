/**
 * Configuration des coordonnées de contact.
 *
 * ⚠️ SÉCURITÉ
 * -----------
 * Les variables préfixées par `VITE_` sont exposées dans le JavaScript
 * côté client (bundle). Elles ne doivent contenir QUE des données publiques.
 *
 * Données autorisées ici :
 *  - Email / téléphone / LinkedIn affichés sur le site
 *  - Endpoint Formspree (conçu pour un usage frontend)
 *  - Site key reCAPTCHA v3 (clé publique, conçue pour le frontend)
 *
 * Données INTERDITES :
 *  - Clés API secrètes, tokens, mots de passe, secrets serveur
 *  - Secret key reCAPTCHA (à mettre UNIQUEMENT dans le dashboard Formspree)
 *
 * Local  → fichier `.env.local` (jamais commité)
 * Vercel → Project Settings → Environment Variables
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
  formspreeEndpoint: getEnv('VITE_FORMSPREE_ENDPOINT', ''),
  /** Clé publique reCAPTCHA v3 (site key) — exposée côté client, c'est normal */
  recaptchaSiteKey: getEnv('VITE_RECAPTCHA_SITE_KEY', ''),
} as const

/** Indique si le formulaire de contact est réellement configuré */
export const isFormConfigured = Boolean(
  contactConfig.formspreeEndpoint &&
    !contactConfig.formspreeEndpoint.includes('xxxxxxxx') &&
    contactConfig.formspreeEndpoint.startsWith('https://')
)

/** Indique si reCAPTCHA v3 est configuré */
export const isRecaptchaConfigured = Boolean(
  contactConfig.recaptchaSiteKey && contactConfig.recaptchaSiteKey.length > 10
)
