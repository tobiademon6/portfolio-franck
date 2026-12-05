import { useState, useEffect, FormEvent } from 'react'
import { Mail, Phone, MapPin, Linkedin, Send, CheckCircle, AlertCircle } from 'lucide-react'
import {
  contactConfig,
  isFormConfigured,
  isRecaptchaConfigured,
} from '../config/contact'

/** Charge le script Google reCAPTCHA v3 une seule fois */
function loadRecaptchaScript(siteKey: string): Promise<void> {
  return new Promise((resolve, reject) => {
    if (window.grecaptcha) {
      resolve()
      return
    }

    const existing = document.querySelector('script[data-recaptcha]')
    if (existing) {
      existing.addEventListener('load', () => resolve())
      existing.addEventListener('error', () => reject(new Error('reCAPTCHA load failed')))
      return
    }

    const script = document.createElement('script')
    script.src = `https://www.google.com/recaptcha/api.js?render=${siteKey}`
    script.async = true
    script.defer = true
    script.dataset.recaptcha = 'true'
    script.onload = () => resolve()
    script.onerror = () => reject(new Error('Impossible de charger reCAPTCHA'))
    document.head.appendChild(script)
  })
}

/** Exécute reCAPTCHA v3 et retourne le token */
async function getRecaptchaToken(siteKey: string): Promise<string> {
  await loadRecaptchaScript(siteKey)

  return new Promise((resolve, reject) => {
    if (!window.grecaptcha) {
      reject(new Error('reCAPTCHA non disponible'))
      return
    }

    window.grecaptcha.ready(() => {
      window
        .grecaptcha!.execute(siteKey, { action: 'contact_submit' })
        .then(resolve)
        .catch(reject)
    })
  })
}

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    // Honeypot anti-spam (doit rester vide)
    website: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Précharge le script reCAPTCHA si configuré
  useEffect(() => {
    if (isRecaptchaConfigured) {
      loadRecaptchaScript(contactConfig.recaptchaSiteKey).catch(() => {
        // Échec silencieux au chargement — on réessayera à la soumission
      })
    }
  }, [])

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setSending(true)
    setError(null)

    // Protection honeypot : si le champ caché est rempli → bot probable
    if (formData.website.trim() !== '') {
      setSending(false)
      setSubmitted(true)
      setTimeout(() => setSubmitted(false), 6000)
      return
    }

    try {
      if (isFormConfigured) {
        // Token reCAPTCHA v3 (si configuré)
        let recaptchaToken = ''
        if (isRecaptchaConfigured) {
          try {
            recaptchaToken = await getRecaptchaToken(contactConfig.recaptchaSiteKey)
            // Debug local uniquement (le score réel est calculé côté Formspree/Google)
            if (import.meta.env.DEV) {
              console.info('[reCAPTCHA] Token obtenu', {
                action: 'contact_submit',
                tokenLength: recaptchaToken.length,
                tokenPreview: `${recaptchaToken.slice(0, 12)}…`,
                note: 'Le score (0.0–1.0) est évalué par Formspree avec la Secret key. Consultez Formspree + Google Admin pour le voir.',
              })
            }
          } catch {
            throw new Error(
              'La vérification anti-spam a échoué. Veuillez actualiser la page et réessayer.'
            )
          }
        }

        const payload: Record<string, string> = {
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
          _replyto: formData.email,
          _gotcha: formData.website, // honeypot Formspree
        }

        // Formspree attend le champ g-recaptcha-response pour valider le token
        if (recaptchaToken) {
          payload['g-recaptcha-response'] = recaptchaToken
        }

        const response = await fetch(contactConfig.formspreeEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(payload),
        })

        if (!response.ok) {
          const data = await response.json().catch(() => null)
          const msg =
            data?.error || data?.errors?.[0]?.message || "Erreur lors de l'envoi du message"
          throw new Error(msg)
        }
      } else {
        // Mode simulation
        await new Promise((r) => setTimeout(r, 1200))
        console.info(
          '[Contact] Mode simulation. Configurez VITE_FORMSPREE_ENDPOINT et VITE_RECAPTCHA_SITE_KEY.'
        )
      }

      setSubmitted(true)
      setFormData({ name: '', email: '', subject: '', message: '', website: '' })
      setTimeout(() => setSubmitted(false), 6000)
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Une erreur est survenue. Veuillez réessayer ou me contacter directement par email.'
      )
    } finally {
      setSending(false)
    }
  }

  const isPlaceholder = (value: string) =>
    value.includes('exemple.com') || value.includes('XX XX') || value.includes('votre-profil')

  return (
    <section id="contact" className="section-padding bg-white">
      <div className="container-custom">
        <div className="text-center mb-14">
          <p className="section-subtitle">Restons en contact</p>
          <h2 className="section-title">Contact</h2>
          <div className="gold-line mx-auto" />
        </div>

        <div className="grid lg:grid-cols-5 gap-10 max-w-5xl mx-auto">
          {/* Contact info */}
          <div className="lg:col-span-2 space-y-6">
            <p className="text-navy/70 leading-relaxed">
              Vous souhaitez échanger sur un projet, une opportunité ou simplement en savoir plus
              sur mon parcours ? N'hésitez pas à me contacter.
            </p>

            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 bg-soft rounded-xl">
                <div className="w-10 h-10 rounded-lg bg-navy flex items-center justify-center flex-shrink-0">
                  <Mail size={18} className="text-gold" />
                </div>
                <div>
                  <p className="text-xs text-navy/50 font-medium uppercase tracking-wide">Email</p>
                  {isPlaceholder(contactConfig.email) ? (
                    <p className="text-navy/40 italic text-sm">{contactConfig.email}</p>
                  ) : (
                    <a
                      href={`mailto:${contactConfig.email}`}
                      className="text-navy font-medium text-sm hover:text-gold transition-colors"
                    >
                      {contactConfig.email}
                    </a>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 bg-soft rounded-xl">
                <div className="w-10 h-10 rounded-lg bg-navy flex items-center justify-center flex-shrink-0">
                  <Phone size={18} className="text-gold" />
                </div>
                <div>
                  <p className="text-xs text-navy/50 font-medium uppercase tracking-wide">
                    Téléphone
                  </p>
                  {isPlaceholder(contactConfig.phone) ? (
                    <p className="text-navy/40 italic text-sm">{contactConfig.phone}</p>
                  ) : (
                    <a
                      href={`tel:${contactConfig.phone.replace(/\s/g, '')}`}
                      className="text-navy font-medium text-sm hover:text-gold transition-colors"
                    >
                      {contactConfig.phone}
                    </a>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 bg-soft rounded-xl">
                <div className="w-10 h-10 rounded-lg bg-navy flex items-center justify-center flex-shrink-0">
                  <Linkedin size={18} className="text-gold" />
                </div>
                <div>
                  <p className="text-xs text-navy/50 font-medium uppercase tracking-wide">
                    LinkedIn
                  </p>
                  {isPlaceholder(contactConfig.linkedin) ? (
                    <p className="text-navy/40 italic text-sm">linkedin.com/in/votre-profil</p>
                  ) : (
                    <a
                      href={contactConfig.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-navy font-medium text-sm hover:text-gold transition-colors"
                    >
                      Voir le profil
                    </a>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 bg-soft rounded-xl">
                <div className="w-10 h-10 rounded-lg bg-navy flex items-center justify-center flex-shrink-0">
                  <MapPin size={18} className="text-gold" />
                </div>
                <div>
                  <p className="text-xs text-navy/50 font-medium uppercase tracking-wide">
                    Localisation
                  </p>
                  <p className="text-navy font-medium text-sm">{contactConfig.location}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            <form
              onSubmit={handleSubmit}
              className="relative bg-soft rounded-2xl p-6 md:p-8 space-y-5"
            >
              {submitted ? (
                <div className="flex flex-col items-center justify-center py-12 text-center animate-fade-in">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mb-4">
                    <CheckCircle size={32} className="text-emerald-600" />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-navy mb-2">
                    Message envoyé !
                  </h3>
                  <p className="text-navy/60 text-sm">
                    Merci pour votre message. Je vous répondrai dans les plus brefs délais.
                  </p>
                </div>
              ) : (
                <>
                  {error && (
                    <div className="flex items-start gap-3 p-4 bg-red-50 border border-red-100 rounded-xl text-red-700 text-sm">
                      <AlertCircle size={18} className="flex-shrink-0 mt-0.5" />
                      <p>{error}</p>
                    </div>
                  )}

                  {/* Honeypot anti-spam — invisible */}
                  <div
                    className="absolute opacity-0 h-0 w-0 overflow-hidden"
                    aria-hidden="true"
                    tabIndex={-1}
                  >
                    <label htmlFor="website">Website</label>
                    <input
                      id="website"
                      type="text"
                      name="website"
                      value={formData.website}
                      onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                      autoComplete="off"
                      tabIndex={-1}
                    />
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-navy mb-1.5">
                        Nom complet
                      </label>
                      <input
                        id="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-lg border border-gray-200 bg-white text-navy text-sm focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold transition-all"
                        placeholder="Votre nom"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-navy mb-1.5">
                        Adresse e-mail
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-lg border border-gray-200 bg-white text-navy text-sm focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold transition-all"
                        placeholder="votre@email.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-navy mb-1.5">
                      Objet
                    </label>
                    <input
                      id="subject"
                      type="text"
                      required
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-lg border border-gray-200 bg-white text-navy text-sm focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold transition-all"
                      placeholder="Objet de votre message"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-navy mb-1.5">
                      Message
                    </label>
                    <textarea
                      id="message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-lg border border-gray-200 bg-white text-navy text-sm focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold transition-all resize-none"
                      placeholder="Votre message..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={sending}
                    className="btn-primary w-full justify-center disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {sending ? (
                      <span className="flex items-center gap-2">
                        <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                            fill="none"
                          />
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                          />
                        </svg>
                        Envoi en cours...
                      </span>
                    ) : (
                      <>
                        <Send size={18} />
                        Envoyer le message
                      </>
                    )}
                  </button>

                  {isRecaptchaConfigured && (
                    <p className="text-[11px] text-navy/40 text-center leading-relaxed">
                      Ce site est protégé par reCAPTCHA. Les{' '}
                      <a
                        href="https://policies.google.com/privacy"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline hover:text-navy/60"
                      >
                        règles de confidentialité
                      </a>{' '}
                      et les{' '}
                      <a
                        href="https://policies.google.com/terms"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline hover:text-navy/60"
                      >
                        conditions d'utilisation
                      </a>{' '}
                      de Google s'appliquent.
                    </p>
                  )}
                </>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
