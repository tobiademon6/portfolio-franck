import { Award, FileCheck, ExternalLink, GraduationCap } from 'lucide-react'

// Placeholder structure - no invented certifications
const items = [
  {
    type: 'Diplôme',
    title: 'Licence professionnelle en Création d\'entreprise et gestion des projets',
    issuer: 'Institut universitaire Les Cours Sonou',
    year: '—',
    note: 'Diplôme universitaire principal',
    hasPdf: false,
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
                <GraduationCap size={22} className="text-gold" />
              </div>
              <div className="flex-1 min-w-0">
                <span className="text-xs font-semibold text-gold uppercase tracking-wide">
                  {item.type}
                </span>
                <h3 className="font-semibold text-navy mt-0.5">{item.title}</h3>
                <p className="text-sm text-navy/60 mt-1">{item.issuer}</p>
                {item.note && (
                  <p className="text-xs text-navy/40 mt-2">{item.note}</p>
                )}
              </div>
              {item.hasPdf && (
                <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-navy border border-navy/20 rounded-lg hover:bg-navy hover:text-white transition-colors">
                  <FileCheck size={14} />
                  PDF
                </button>
              )}
            </div>
          ))}

          {/* Empty state for future certifications */}
          <div className="border-2 border-dashed border-gray-200 rounded-xl p-8 text-center">
            <Award size={32} className="text-navy/30 mx-auto mb-3" />
            <p className="text-navy/50 font-medium">Certifications et formations à venir</p>
            <p className="text-navy/40 text-sm mt-1 max-w-md mx-auto">
              Cette section permettra d'afficher les certifications professionnelles, 
              formations en ligne et attestations. Chaque certificat pourra être consulté 
              au format PDF.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
