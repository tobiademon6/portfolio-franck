import { useEffect } from 'react'
import { X, Printer, Mail, MapPin, Phone, Linkedin } from 'lucide-react'
import { contactConfig } from '../config/contact'

interface CurriculumModalProps {
  open: boolean
  onClose: () => void
}

export default function CurriculumModal({ open, onClose }: CurriculumModalProps) {
  useEffect(() => {
    if (!open) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [open, onClose])

  if (!open) return null

  const isPlaceholder = (value: string) =>
    value.includes('exemple.com') || value.includes('XX XX') || value.includes('votre-profil')

  return (
    <div
      id="cv-print-root"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
      className="fixed inset-0 z-[70] bg-navy-dark/80 backdrop-blur-sm overflow-y-auto p-4 sm:p-6 md:p-10 flex justify-center items-start"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="w-full max-w-4xl bg-white text-ink shadow-2xl border border-ivory-border my-auto animate-fade-in">
        {/* Toolbar */}
        <div
          id="cv-print-toolbar"
          className="flex flex-wrap items-center justify-between gap-4 px-6 py-4 bg-navy text-ivory border-b border-white/10"
        >
          <div>
            <p className="text-[11px] uppercase tracking-[0.18em] text-gold font-semibold">
              Curriculum Vitae Synthétique
            </p>
            <h2 id="cv-modal-title" className="font-display text-xl font-semibold">
              ADEMON OLOUWA-TOBI Franck
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-4 py-2 bg-gold text-navy text-xs font-semibold rounded-sm hover:bg-gold-light transition-colors whitespace-nowrap shrink-0"
            >
              <Printer size={15} />
              Imprimer / Enregistrer PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Fermer l'aperçu du CV"
              className="inline-flex items-center justify-center w-10 h-10 text-ivory/80 hover:text-ivory hover:bg-white/10 rounded-sm transition-colors"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Printable A4 Executive CV Sheet */}
        <div id="cv-print-sheet" className="p-6 sm:p-10 space-y-8 bg-white text-ink">
          {/* Header */}
          <div className="border-b border-ivory-border pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h3 className="font-display text-3xl font-semibold text-navy">
                ADEMON OLOUWA-TOBI Franck
              </h3>
              <p className="text-sm font-medium text-gold-dark mt-1">
                Gestion de Projets · Entrepreneuriat · Développement Territorial
              </p>
            </div>
            <div className="text-xs text-ink-muted space-y-1">
              <p className="flex items-center gap-1.5">
                <MapPin size={13} className="text-gold-dark" />
                {contactConfig.location}
              </p>
              {!isPlaceholder(contactConfig.email) && (
                <p className="flex items-center gap-1.5">
                  <Mail size={13} className="text-gold-dark" />
                  {contactConfig.email}
                </p>
              )}
              {!isPlaceholder(contactConfig.phone) && (
                <p className="flex items-center gap-1.5">
                  <Phone size={13} className="text-gold-dark" />
                  {contactConfig.phone}
                </p>
              )}
              {!isPlaceholder(contactConfig.linkedin) && (
                <p className="flex items-center gap-1.5">
                  <Linkedin size={13} className="text-gold-dark" />
                  {contactConfig.linkedin}
                </p>
              )}
            </div>
          </div>

          {/* Profil */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-dark mb-2">
              Profil Professionnel
            </h4>
            <p className="text-sm text-ink-muted leading-relaxed">
              Titulaire d&apos;une Licence professionnelle en Création d&apos;entreprise et gestion des projets
              (Institut universitaire Les Cours Sonou, Bénin — moyenne L3 de 14,45/20, Mention Très Bien,
              2e de promotion). Expérience en conseil au développement, collecte et analyse de données,
              accompagnement de bénéficiaires, suivi d&apos;activités génératrices de revenus et rédaction de rapports.
            </p>
          </div>

          {/* Expériences */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-dark mb-3">
              Expériences Professionnelles &amp; Stages
            </h4>
            <div className="space-y-4 text-sm">
              <div>
                <div className="flex flex-wrap justify-between gap-2 font-semibold text-navy">
                  <span>Agence béninoise pour le Télé-Enseignement (ABTE) — Stage / Immersion</span>
                  <span className="text-xs text-ink-muted font-normal">Expérience actuelle</span>
                </div>
                <p className="text-xs text-ink-muted mt-0.5">
                  Découverte du fonctionnement administratif et financier, observation des processus de gestion institutionnelle et enjeux du télé-enseignement au Bénin.
                </p>
              </div>

              <div>
                <div className="flex flex-wrap justify-between gap-2 font-semibold text-navy">
                  <span>IFE AFRICA — Assistant consultant</span>
                  <span className="text-xs text-ink-muted font-normal tabular-nums">Mai 2024 – Janvier 2025</span>
                </div>
                <p className="text-xs text-ink-muted mt-0.5">
                  Collecte et traitement de données sous Excel, analyse des besoins des jeunes et des femmes, identification de besoins en AGR et mise en forme de documents professionnels.
                </p>
              </div>

              <div>
                <div className="flex flex-wrap justify-between gap-2 font-semibold text-navy">
                  <span>SOS Villages d&apos;Enfants Bénin — Appui aux activités de terrain</span>
                  <span className="text-xs text-ink-muted font-normal">Expérience antérieure</span>
                </div>
                <p className="text-xs text-ink-muted mt-0.5">
                  Accompagnement des parents et tuteurs, visites de suivi, enquêtes par questionnaires, suivi des AGR et rédaction de rapports.
                </p>
              </div>

              <div>
                <div className="flex flex-wrap justify-between gap-2 font-semibold text-navy">
                  <span>AGRECO — Appui terrain</span>
                  <span className="text-xs text-ink-muted font-normal">Expérience antérieure</span>
                </div>
                <p className="text-xs text-ink-muted mt-0.5">
                  Accompagnement des producteurs dans l&apos;utilisation des engrais biologiques, sensibilisation et suivi de l&apos;adoption de nouvelles pratiques agricoles.
                </p>
              </div>
            </div>
          </div>

          {/* Formation & Projet */}
          <div className="grid sm:grid-cols-2 gap-6 pt-2 border-t border-ivory-border">
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-dark mb-2">
                Formation Académique
              </h4>
              <p className="text-sm font-semibold text-navy">
                Licence Professionnelle — Création d&apos;entreprise et gestion des projets
              </p>
              <p className="text-xs text-ink-muted mt-1">
                Institut universitaire Les Cours Sonou, Abomey-Calavi · 14,45/20 · Mention TB · 2e de promotion
              </p>
              <p className="text-xs text-ink-muted mt-2">
                <strong>Mémoire :</strong> Étude de faisabilité du projet d&apos;élevage cunicole ELCUVERT à Abomey-Calavi.
              </p>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-dark mb-2">
                Compétences Clés &amp; Outils
              </h4>
              <p className="text-xs text-ink-muted leading-relaxed">
                <strong>Gestion de projets :</strong> Planification, organisation, suivi des activités, suivi-évaluation, gestion des risques.<br />
                <strong>Analyse &amp; Entrepreneuriat :</strong> Analyse financière, étude de marché, étude de faisabilité, collecte et analyse de données.<br />
                <strong>Outils numériques :</strong> Microsoft Excel, Word, PowerPoint, MS Project.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
