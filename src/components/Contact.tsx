import { useState, useEffect, FormEvent } from 'react'
import { Mail, Phone, MapPin, Linkedin, ArrowUpRight, CheckCircle, AlertCircle, Send } from 'lucide-react'
import {
  contactConfig,
  isRecaptchaConfigured,
} from '../config/contact'

/** Charge le script Google reCAPTCHA v3 une seule fois */
function loadRecaptchaScript(siteKey: string): Promise<void> {
  return new Promise((resolve, reject) => {
    if (window.grecaptcha) {
      resolve()
      return
    }

    const existing = document.querySelector<HTMLScriptElement>('script[data-recaptcha]')
    if (existing) {
      if (existing.dataset.error === 'true') {
        existing.remove()
      } else if (existing.dataset.loaded === 'true') {
        resolve()
        return
      } else {
        existing.addEventListener('load', () => resolve(), { once: true })
        existing.addEventListener(
          'error',
          () => reject(new Error('Impossible de charger reCAPTCHA')),
          { once: true }
        )
        return
      }
    }

    const script = document.createElement('script')
    script.src = `https://www.google.com/recaptcha/api.js?render=${siteKey}`
    script.async = true
    script.defer = true
    script.dataset.recaptcha = 'true'
    script.onload = () => {
      script.dataset.loaded = 'true'
      resolve()
    }
    script.onerror = () => {
      script.dataset.error = 'true'
      reject(new Error('Impossible de charger reCAPTCHA'))
    }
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
    website: '', // Honeypot anti-spam
  })
  const [submitted, setSubmitted] = useState(false)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (isRecaptchaConfigured) {
      loadRecaptchaScript(contactConfig.recaptchaSiteKey).catch(() => {
        // Chargement réessayé lors de la soumission
      })
    }
  }, [])

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setSending(true)
    setError(null)

    // Protection honeypot : si rempli → bot probable, succès silencieux
    if (formData.website.trim() !== '') {
      setSending(false)
      setSubmitted(true)
      setTimeout(() => setSubmitted(false), 6000)
      return
    }

    try {
      if (!isRecaptchaConfigured) {
        throw new Error(
          'La protection anti-spam reCAPTCHA n’est pas configurée (VITE_RECAPTCHA_SITE_KEY).'
        )
      }

      let recaptchaToken = ''
      try {
        recaptchaToken = await getRecaptchaToken(contactConfig.recaptchaSiteKey)
      } catch {
        throw new Error(
          'La vérification anti-spam a échoué. Veuillez actualiser la page et réessayer.'
        )
      }

      if (!recaptchaToken) {
        throw new Error('Jeton anti-spam invalide. Veuillez réessayer.')
      }

      // Envoi exclusif vers le backend Vercel /api/contact
      const apiResponse = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
          website: formData.website,
          recaptchaToken,
        }),
      })

      const data = await apiResponse.json().catch(() => null)

      if (!apiResponse.ok || data?.ok === false) {
        if (apiResponse.status === 404) {
          throw new Error(
            "Le endpoint serveur /api/contact est introuvable. En local, utilisez 'vercel dev' ou testez sur Vercel."
          )
        }
        const msg =
          data?.error ||
          data?.errors?.[0]?.message ||
          "Erreur lors de l'envoi du message. Veuillez réessayer."
        throw new Error(msg)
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
    <section id="contact" className="section-padding bg-ivory">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <p className="section-kicker">Échanges &amp; Opportunités</p>
            <h2 className="section-title">Prendre contact</h2>
          </div>
          <p className="text-sm text-ink-muted max-w-md leading-relaxed">
            Vous souhaitez échanger sur un projet, une opportunité ou en savoir plus sur mon parcours ? Écrivez-moi directement.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Executive Contact Dossier */}
          <div className="lg:col-span-5 bg-navy text-ivory p-8 sm:p-10 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold mb-3">
                Coordonnées directes
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-ivory leading-snug mb-8">
                Disponible pour des projets à impact économique et territorial
              </h3>

              <div className="border-t border-white/15 divide-y divide-white/15">
                <div className="py-4 flex items-start gap-4">
                  <Mail size={18} className="text-gold mt-0.5 flex-shrink-0" />
                  <div className="min-w-0">
                    <p className="text-[11px] uppercase tracking-[0.14em] text-ivory/55 font-medium">
                      E-mail
                    </p>
                    {isPlaceholder(contactConfig.email) ? (
                      <p className="text-ivory/45 italic text-sm mt-0.5">{contactConfig.email}</p>
                    ) : (
                      <a
                        href={`mailto:${contactConfig.email}`}
                        className="text-ivory text-sm font-medium hover:text-gold transition-colors break-all"
                      >
                        {contactConfig.email}
                      </a>
                    )}
                  </div>
                </div>

                <div className="py-4 flex items-start gap-4">
                  <Phone size={18} className="text-gold mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.14em] text-ivory/55 font-medium">
                      Téléphone
                    </p>
                    {isPlaceholder(contactConfig.phone) ? (
                      <p className="text-ivory/45 italic text-sm mt-0.5">{contactConfig.phone}</p>
                    ) : (
                      <a
                        href={`tel:${contactConfig.phone.replace(/\s/g, '')}`}
                        className="text-ivory text-sm font-medium hover:text-gold transition-colors tabular-nums"
                      >
                        {contactConfig.phone}
                      </a>
                    )}
                  </div>
                </div>

                <div className="py-4 flex items-start gap-4">
                  <Linkedin size={18} className="text-gold mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.14em] text-ivory/55 font-medium">
                      LinkedIn
                    </p>
                    {isPlaceholder(contactConfig.linkedin) ? (
                      <p className="text-ivory/45 italic text-sm mt-0.5">
                        linkedin.com/in/votre-profil
                      </p>
                    ) : (
                      <a
                        href={contactConfig.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-ivory text-sm font-medium hover:text-gold transition-colors"
                      >
                        Consulter le profil
                        <ArrowUpRight size={14} />
                      </a>
                    )}
                  </div>
                </div>

                <div className="py-4 flex items-start gap-4">
                  <MapPin size={18} className="text-gold mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.14em] text-ivory/55 font-medium">
                      Localisation
                    </p>
                    <p className="text-ivory text-sm font-medium mt-0.5">
                      {contactConfig.location}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-8 mt-6 border-t border-white/15">
              <p className="text-xs text-ivory/60 leading-relaxed">
                Gestion de projets · Suivi-évaluation · Études de faisabilité · Conseil en entrepreneuriat
              </p>
            </div>
          </div>

          {/* Right Form Panel */}
          <div className="lg:col-span-7 bg-white border border-ivory-border p-8 sm:p-10">
            <form onSubmit={handleSubmit} className="relative space-y-6">
              {submitted ? (
                <div className="flex flex-col items-center justify-center py-14 text-center animate-fade-in">
                  <div className="w-14 h-14 border border-emerald-200 bg-emerald-50 flex items-center justify-center mb-4">
                    <CheckCircle size={26} className="text-emerald-700" />
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-navy mb-2">
                    Message envoyé
                  </h3>
                  <p className="text-ink-muted text-sm max-w-sm leading-relaxed">
                    Merci pour votre message. Je vous répondrai dans les plus brefs délais.
                  </p>
                </div>
              ) : (
                <>
                  {error && (
                    <div
                      role="alert"
                      className="flex items-start gap-3 p-4 bg-red-50 border border-red-200 text-red-800 text-sm"
                    >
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

                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-xs font-semibold uppercase tracking-[0.12em] text-navy mb-2"
                      >
                        Nom complet
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        maxLength={200}
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3 border border-ivory-border bg-ivory/40 text-ink text-sm rounded-sm focus:outline-none focus:bg-white focus:border-navy focus:ring-1 focus:ring-navy transition-colors"
                        placeholder="Votre nom"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs font-semibold uppercase tracking-[0.12em] text-navy mb-2"
                      >
                        Adresse e-mail
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        maxLength={320}
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 border border-ivory-border bg-ivory/40 text-ink text-sm rounded-sm focus:outline-none focus:bg-white focus:border-navy focus:ring-1 focus:ring-navy transition-colors"
                        placeholder="votre@email.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="subject"
                      className="block text-xs font-semibold uppercase tracking-[0.12em] text-navy mb-2"
                    >
                      Objet
                    </label>
                    <input
                      id="subject"
                      name="subject"
                      type="text"
                      required
                      maxLength={300}
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-4 py-3 border border-ivory-border bg-ivory/40 text-ink text-sm rounded-sm focus:outline-none focus:bg-white focus:border-navy focus:ring-1 focus:ring-navy transition-colors"
                      placeholder="Objet de votre message"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-xs font-semibold uppercase tracking-[0.12em] text-navy mb-2"
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      maxLength={5000}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 border border-ivory-border bg-ivory/40 text-ink text-sm rounded-sm focus:outline-none focus:bg-white focus:border-navy focus:ring-1 focus:ring-navy transition-colors resize-none"
                      placeholder="Décrivez votre projet, votre besoin ou votre prise de contact..."
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={sending}
                      className="btn-executive w-full sm:w-auto disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {sending ? (
                        <span className="flex items-center gap-2">
                          <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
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
                          <Send size={15} />
                          Envoyer le message
                        </>
                      )}
                    </button>
                  </div>

                  {isRecaptchaConfigured && (
                    <p className="text-[11px] text-ink-muted leading-relaxed">
                      Ce site est protégé par reCAPTCHA. Les{' '}
                      <a
                        href="https://policies.google.com/privacy"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline hover:text-navy"
                      >
                        règles de confidentialité
                      </a>{' '}
                      et les{' '}
                      <a
                        href="https://policies.google.com/terms"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline hover:text-navy"
                      >
                        conditions d&apos;utilisation
                      </a>{' '}
                      de Google s&apos;appliquent.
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
