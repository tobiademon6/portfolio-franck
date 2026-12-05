import type { VercelRequest, VercelResponse } from '@vercel/node'

/**
 * API Route Vercel — /api/contact
 *
 * 1. Vérifie le token reCAPTCHA v3 auprès de Google (Secret key côté serveur)
 * 2. Applique un seuil de score configurable (RECAPTCHA_SCORE_THRESHOLD)
 * 3. Transmet le message à Formspree si le score est acceptable
 *
 * Variables d'environnement SERVEUR (sans préfixe VITE_) :
 * - RECAPTCHA_SECRET_KEY       (obligatoire)
 * - RECAPTCHA_SCORE_THRESHOLD  (défaut: 0.5)
 * - FORMSPREE_ENDPOINT         (obligatoire, URL Formspree)
 * - CONTACT_ALLOWED_ORIGIN     (optionnel, CORS — ex: https://votre-domaine.vercel.app)
 */

type ContactBody = {
  name?: string
  email?: string
  subject?: string
  message?: string
  website?: string // honeypot
  'g-recaptcha-response'?: string
  recaptchaToken?: string
}

type GoogleSiteVerifyResponse = {
  success: boolean
  score?: number
  action?: string
  challenge_ts?: string
  hostname?: string
  'error-codes'?: string[]
}

const DEFAULT_THRESHOLD = 0.5
const EXPECTED_ACTION = 'contact_submit'

function getOrigin(req: VercelRequest): string | undefined {
  const origin = req.headers.origin
  return typeof origin === 'string' ? origin : undefined
}

function setCors(res: VercelResponse, origin?: string) {
  const allowed = process.env.CONTACT_ALLOWED_ORIGIN
  if (allowed && origin && origin === allowed) {
    res.setHeader('Access-Control-Allow-Origin', origin)
  } else if (!allowed) {
    // En dev / si non configuré : refléter l'origin (restreindre en prod via CONTACT_ALLOWED_ORIGIN)
    if (origin) res.setHeader('Access-Control-Allow-Origin', origin)
  }
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

function sanitize(input: string, max = 5000): string {
  return input.trim().slice(0, max)
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  const origin = getOrigin(req)
  setCors(res, origin)

  if (req.method === 'OPTIONS') {
    return res.status(204).end()
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Méthode non autorisée' })
  }

  const secret = process.env.RECAPTCHA_SECRET_KEY
  const formspreeEndpoint = process.env.FORMSPREE_ENDPOINT
  const threshold = Number(process.env.RECAPTCHA_SCORE_THRESHOLD ?? DEFAULT_THRESHOLD)

  if (!secret || !formspreeEndpoint) {
    console.error('[api/contact] Variables manquantes: RECAPTCHA_SECRET_KEY ou FORMSPREE_ENDPOINT')
    return res.status(500).json({
      error: 'Configuration serveur incomplète. Contactez l’administrateur du site.',
    })
  }

  if (Number.isNaN(threshold) || threshold < 0 || threshold > 1) {
    console.error('[api/contact] RECAPTCHA_SCORE_THRESHOLD invalide:', process.env.RECAPTCHA_SCORE_THRESHOLD)
    return res.status(500).json({ error: 'Configuration serveur invalide.' })
  }

  const body = (req.body || {}) as ContactBody

  // Honeypot : si rempli → bot, succès silencieux
  if (body.website && body.website.trim() !== '') {
    return res.status(200).json({ ok: true, filtered: true })
  }

  const name = sanitize(body.name || '', 200)
  const email = sanitize(body.email || '', 320)
  const subject = sanitize(body.subject || '', 300)
  const message = sanitize(body.message || '', 5000)
  const token = (body['g-recaptcha-response'] || body.recaptchaToken || '').trim()

  if (!name || !email || !subject || !message) {
    return res.status(400).json({ error: 'Tous les champs sont obligatoires.' })
  }

  if (!isValidEmail(email)) {
    return res.status(400).json({ error: 'Adresse e-mail invalide.' })
  }

  if (!token) {
    return res.status(400).json({ error: 'Vérification anti-spam manquante. Actualisez la page.' })
  }

  // --- Vérification Google reCAPTCHA v3 ---
  let score = 0
  let action = ''

  try {
    const verifyParams = new URLSearchParams({
      secret,
      response: token,
    })

    // remoteip optionnel
    const forwarded = req.headers['x-forwarded-for']
    const ip = typeof forwarded === 'string' ? forwarded.split(',')[0]?.trim() : undefined
    if (ip) verifyParams.set('remoteip', ip)

    const verifyRes = await fetch('https://www.google.com/recaptcha/api/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: verifyParams.toString(),
    })

    const verifyData = (await verifyRes.json()) as GoogleSiteVerifyResponse

    if (!verifyData.success) {
      console.warn('[api/contact] reCAPTCHA échec', verifyData['error-codes'])
      return res.status(400).json({
        error: 'Vérification anti-spam échouée. Veuillez réessayer.',
        codes: verifyData['error-codes'],
      })
    }

    score = typeof verifyData.score === 'number' ? verifyData.score : 0
    action = verifyData.action || ''

    // Action attendue (doit correspondre à grecaptcha.execute action)
    if (action && action !== EXPECTED_ACTION) {
      console.warn('[api/contact] Action reCAPTCHA inattendue:', action)
      return res.status(400).json({ error: 'Vérification anti-spam invalide.' })
    }

    // Seuil de rejet
    if (score < threshold) {
      console.info('[api/contact] Score trop bas — rejeté', { score, threshold, email })
      return res.status(403).json({
        error: 'Votre envoi a été bloqué par la protection anti-spam. Réessayez plus tard ou contactez-moi par e-mail.',
        // En production on ne renvoie pas le score au client pour limiter le fingerprinting
        ...(process.env.NODE_ENV !== 'production' ? { score, threshold } : {}),
      })
    }
  } catch (err) {
    console.error('[api/contact] Erreur siteverify', err)
    return res.status(502).json({
      error: 'Service anti-spam temporairement indisponible. Réessayez dans un instant.',
    })
  }

  // --- Transmission à Formspree ---
  try {
    const formspreeRes = await fetch(formspreeEndpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        name,
        email,
        subject,
        message,
        _replyto: email,
        // Métadonnées utiles (visibles dans Formspree)
        _recaptcha_score: score.toFixed(2),
        _recaptcha_action: action || EXPECTED_ACTION,
      }),
    })

    if (!formspreeRes.ok) {
      const errBody = await formspreeRes.text().catch(() => '')
      console.error('[api/contact] Formspree error', formspreeRes.status, errBody)
      return res.status(502).json({
        error: 'Impossible de transmettre le message. Réessayez ou contactez-moi par e-mail.',
      })
    }

    console.info('[api/contact] Message accepté', { score, threshold, email })
    return res.status(200).json({
      ok: true,
      ...(process.env.NODE_ENV !== 'production' ? { score, threshold } : {}),
    })
  } catch (err) {
    console.error('[api/contact] Formspree fetch failed', err)
    return res.status(502).json({
      error: 'Impossible de transmettre le message. Réessayez plus tard.',
    })
  }
}
