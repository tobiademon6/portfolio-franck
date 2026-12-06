import { Award, FileCheck, GraduationCap } from 'lucide-react'

const items = [
  {
    type: 'Diplôme',
    title: "Licence professionnelle en Création d'entreprise et gestion des projets",
    issuer: 'Institut universitaire Les Cours Sonou',
    date: '',
    note: 'Diplôme universitaire principal',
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
    <section id="formations" className="section-padding bg-white">
      <div className="container-custom">
        <div className="text-center mb-14">
          <p className="section-subtitle">Formation continue</p>
          <h2 className="section-title">Formations & Certifications</h2>
          <div className="gold-line mx-auto" />
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {items.map((item, i) => (
            <div
              key={i}
              className="flex items-start gap-4 p-5 bg-soft rounded-xl border border-gray-100 hover:shadow-sm transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-navy flex items-center justify-center flex-shrink-0">
                {item.type === 'Diplôme' ? (
                  <GraduationCap size={22} className="text-gold" />
                ) : (
                  <Award size={22} className="text-gold" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <span className="text-xs font-semibold text-gold uppercase tracking-wide">
                  {item.type}
                </span>
                <h3 className="font-semibold text-navy mt-0.5">{item.title}</h3>
                <p className="text-sm text-navy/60 mt-1">{item.issuer}</p>
                {item.date && (
                  <p className="text-xs text-navy/50 mt-1">{item.date}</p>
                )}
                {item.note && (
                  <p className="text-xs text-navy/40 mt-2">{item.note}</p>
                )}
              </div>
              {item.pdf && (
                <a
                  href={item.pdf}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-navy border border-navy/20 rounded-lg hover:bg-navy hover:text-white transition-colors flex-shrink-0"
                >
                  <FileCheck size={14} />
                  PDF
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
