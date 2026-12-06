import { ArrowUpRight } from 'lucide-react'

const items = [
  {
    type: 'Diplôme',
    title: "Licence professionnelle en Création d'entreprise et gestion des projets",
    issuer: 'Institut universitaire Les Cours Sonou',
    date: 'Formation supérieure principale',
    note: 'Moyenne L3 : 14,45/20 · Mention Très Bien · 2e de promotion',
    pdf: '',
  },
  {
    type: 'Certification',
    title: 'La gestion de projet : Maîtriser son temps et ses tâches',
    issuer: 'LinkedIn Learning',
    date: '3 décembre 2026 · 29 minutes',
    note: 'Compétences : gestion du temps, gestion de projet',
    pdf: '/gestion%20projet%20temps%20taches.pdf',
  },
  {
    type: 'Certification',
    title: 'Les fondements du Product Management',
    issuer: 'LinkedIn Learning',
    date: '24 novembre 2026 · 3 h 18 min',
    note: 'Compétences : gestion de produit',
    pdf: '/fondements-product-management.pdf',
  },
  {
    type: 'Certification',
    title: 'Managing Project and Program Transition',
    issuer: 'LinkedIn Learning · PMI Registered Education Provider',
    date: '23 novembre 2026 · 0,25 PDU',
    note: 'Compétences : gestion de projet agile',
    pdf: '/managing-project-program-transition.pdf',
  },
  {
    type: 'Certification',
    title: 'Les fondements de la gestion de projet',
    issuer: 'LinkedIn Learning · PMI Registered Education Provider',
    date: '22 novembre 2026 · 1,75 PDU',
    note: 'Compétences : gestion de projet',
    pdf: '/fondements-gestion-projet.pdf',
  },
  {
    type: 'Certification',
    title: 'Astuces nano pour réussir sa 1ère expérience en entreprise',
    issuer: 'LinkedIn Learning',
    date: '14 novembre 2026 · 8 minutes',
    note: 'Compétences : adaptabilité, développement de carrière',
    pdf: '/astuces-premiere-experience.pdf',
  },
]

export default function Certifications() {
  return (
    <section id="formations" className="section-padding bg-white border-b border-ivory-border">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <p className="section-kicker">Accréditations &amp; Formation continue</p>
            <h2 className="section-title">Formations &amp; Certifications</h2>
          </div>
          <p className="text-sm text-ink-muted max-w-md leading-relaxed">
            Diplôme universitaire et attestations vérifiables en gestion de projet, management produit et transition de programmes.
          </p>
        </div>

        <div className="border-t border-navy/15 divide-y divide-ivory-border">
          {items.map((item, i) => (
            <div
              key={i}
              className="py-6 grid md:grid-cols-12 gap-4 items-center transition-colors duration-150 hover:bg-ivory/60 px-2 sm:px-4"
            >
              {/* Type & Date */}
              <div className="md:col-span-3">
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-gold-dark">
                  {item.type}
                </p>
                {item.date && (
                  <p className="text-xs text-ink-muted mt-1 tabular-nums">{item.date}</p>
                )}
              </div>

              {/* Title & Issuer */}
              <div className="md:col-span-7">
                <h3 className="font-display text-xl font-semibold text-navy leading-snug">
                  {item.title}
                </h3>
                <p className="text-sm text-ink/75 mt-1">
                  {item.issuer}
                  {item.note && (
                    <>
                      <span aria-hidden="true"> · </span>
                      <span className="text-ink-muted">{item.note}</span>
                    </>
                  )}
                </p>
              </div>

              {/* PDF Action */}
              <div className="md:col-span-2 flex md:justify-end">
                {item.pdf ? (
                  <a
                    href={item.pdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-navy border border-navy/25 rounded-sm hover:bg-navy hover:text-ivory transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                  >
                    Certificat PDF
                    <ArrowUpRight size={14} />
                  </a>
                ) : (
                  <span className="text-xs text-ink-muted font-medium">
                    Diplôme d&apos;État / Universitaire
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
