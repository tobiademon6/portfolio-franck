import { Building2, Heart, Leaf, Briefcase, ChevronRight } from 'lucide-react'
import { useState } from 'react'

const experiences = [
  {
    id: 'abte',
    org: 'Agence béninoise pour le Télé-Enseignement (ABTE)',
    role: 'Stage / Immersion professionnelle',
    period: 'Expérience actuelle',
    domain: 'Administration publique & enseignement à distance',
    icon: Building2,
    color: 'bg-blue-50 text-blue-700',
    activities: [
      'Découverte du fonctionnement administratif et financier d\'un établissement public',
      'Observation des processus de gestion et d\'organisation institutionnelle',
      'Familiarisation avec les enjeux du télé-enseignement au Bénin',
    ],
  },
  {
    id: 'sos',
    org: 'SOS Villages d\'Enfants Bénin',
    role: 'Appui aux activités de terrain',
    period: 'Expérience antérieure',
    domain: 'Accompagnement social et renforcement de la famille',
    icon: Heart,
    color: 'bg-rose-50 text-rose-700',
    activities: [
      'Participation aux activités d\'accompagnement des parents et tuteurs',
      'Participation aux visites de suivi auprès des bénéficiaires',
      'Collecte d\'informations à travers des questionnaires',
      'Participation au suivi des activités génératrices de revenus',
      'Contribution à la rédaction de rapports',
    ],
  },
  {
    id: 'agreco',
    org: 'AGRECO',
    role: 'Appui terrain',
    period: 'Expérience antérieure',
    domain: 'Agriculture et fertilisation biologique',
    icon: Leaf,
    color: 'bg-emerald-50 text-emerald-700',
    activities: [
      'Accompagnement des producteurs dans l\'utilisation des engrais biologiques',
      'Sensibilisation sur les avantages de ces produits',
      'Participation aux échanges avec les producteurs',
      'Observation des difficultés liées à l\'adoption de nouvelles pratiques',
    ],
  },
  {
    id: 'ife',
    org: 'IFE AFRICA',
    role: 'Assistant consultant',
    period: 'Mai 2024 – Janvier 2025',
    domain: 'Conseil et accompagnement au développement',
    icon: Briefcase,
    color: 'bg-amber-50 text-amber-700',
    activities: [
      'Collecte de données',
      'Organisation et traitement de données sous Excel',
      'Contribution à l\'analyse des besoins des jeunes et des femmes',
      'Participation à l\'identification des besoins en activités génératrices de revenus',
      'Mise en forme de documents professionnels',
    ],
  },
]

export default function Experience() {
  const [active, setActive] = useState(experiences[0].id)
  const current = experiences.find((e) => e.id === active) || experiences[0]

  return (
    <section id="experiences" className="section-padding bg-soft">
      <div className="container-custom">
        <div className="text-center mb-14">
          <p className="section-subtitle">Carrière</p>
          <h2 className="section-title">Expériences professionnelles</h2>
          <div className="gold-line mx-auto" />
        </div>

        <div className="grid lg:grid-cols-12 gap-8">
          {/* Sidebar list */}
          <div className="lg:col-span-4 space-y-3">
            {experiences.map((exp) => {
              const Icon = exp.icon
              const isActive = active === exp.id
              return (
                <button
                  key={exp.id}
                  onClick={() => setActive(exp.id)}
                  className={`w-full text-left p-4 rounded-xl transition-all duration-300 flex items-start gap-3 ${
                    isActive
                      ? 'bg-navy text-white shadow-lg'
                      : 'bg-white text-navy hover:shadow-md border border-gray-100'
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                      isActive ? 'bg-gold text-navy' : exp.color
                    }`}
                  >
                    <Icon size={20} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className={`font-semibold text-sm leading-snug ${isActive ? 'text-white' : 'text-navy'}`}>
                      {exp.org}
                    </p>
                    <p className={`text-xs mt-1 ${isActive ? 'text-white/70' : 'text-navy/50'}`}>
                      {exp.period}
                    </p>
                  </div>
                  {isActive && <ChevronRight size={18} className="text-gold flex-shrink-0 mt-1" />}
                </button>
              )
            })}
          </div>

          {/* Detail panel */}
          <div className="lg:col-span-8">
            <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-gray-100 h-full animate-fade-in">
              <div className="flex items-start gap-4 mb-6">
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center ${current.color}`}>
                  <current.icon size={28} />
                </div>
                <div>
                  <h3 className="font-display text-xl font-semibold text-navy">{current.org}</h3>
                  <p className="text-gold font-medium text-sm mt-0.5">{current.role}</p>
                  <p className="text-navy/50 text-sm mt-1">{current.period}</p>
                </div>
              </div>

              <div className="mb-6">
                <span className="inline-block px-3 py-1 bg-soft text-navy/70 text-xs font-medium rounded-full">
                  {current.domain}
                </span>
              </div>

              <h4 className="font-semibold text-navy mb-4">Activités réalisées</h4>
              <ul className="space-y-3">
                {current.activities.map((act, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-gold mt-2 flex-shrink-0" />
                    <span className="text-navy/80 text-sm leading-relaxed">{act}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
