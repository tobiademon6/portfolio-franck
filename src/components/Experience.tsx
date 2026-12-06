import { useState } from 'react'
import { ArrowRight } from 'lucide-react'

const experiences = [
  {
    id: 'abte',
    index: '01',
    org: 'Agence béninoise pour le Télé-Enseignement (ABTE)',
    role: 'Stage / Immersion professionnelle',
    period: 'Expérience actuelle',
    domain: 'Administration publique · Enseignement à distance',
    activities: [
      "Découverte du fonctionnement administratif et financier d'un établissement public",
      "Observation des processus de gestion et d'organisation institutionnelle",
      'Familiarisation avec les enjeux du télé-enseignement au Bénin',
    ],
  },
  {
    id: 'ife',
    index: '02',
    org: 'IFE AFRICA',
    role: 'Assistant consultant',
    period: 'Mai 2024 – Janvier 2025',
    domain: 'Conseil · Accompagnement au développement',
    activities: [
      'Collecte de données',
      'Organisation et traitement de données sous Excel',
      "Contribution à l'analyse des besoins des jeunes et des femmes",
      "Participation à l'identification des besoins en activités génératrices de revenus",
      'Mise en forme de documents professionnels',
    ],
  },
  {
    id: 'sos',
    index: '03',
    org: "SOS Villages d'Enfants Bénin",
    role: 'Appui aux activités de terrain',
    period: 'Expérience antérieure',
    domain: 'Accompagnement social · Renforcement de la famille',
    activities: [
      "Participation aux activités d'accompagnement des parents et tuteurs",
      'Participation aux visites de suivi auprès des bénéficiaires',
      "Collecte d'informations à travers des questionnaires",
      'Participation au suivi des activités génératrices de revenus',
      'Contribution à la rédaction de rapports',
    ],
  },
  {
    id: 'agreco',
    index: '04',
    org: 'AGRECO',
    role: 'Appui terrain',
    period: 'Expérience antérieure',
    domain: 'Agriculture · Fertilisation biologique',
    activities: [
      "Accompagnement des producteurs dans l'utilisation des engrais biologiques",
      'Sensibilisation sur les avantages de ces produits',
      'Participation aux échanges avec les producteurs',
      "Observation des difficultés liées à l'adoption de nouvelles pratiques",
    ],
  },
]

export default function Experience() {
  const [active, setActive] = useState(experiences[0].id)
  const current = experiences.find((e) => e.id === active) || experiences[0]

  return (
    <section id="experiences" className="section-padding bg-ivory border-b border-ivory-border">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <p className="section-kicker">Carrière &amp; Terrain</p>
            <h2 className="section-title">Expériences professionnelles</h2>
          </div>
          <p className="text-sm text-ink-muted max-w-md leading-relaxed">
            Immersion institutionnelle, conseil au développement, appui social et accompagnement agricole au Bénin.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Selector List */}
          <div className="lg:col-span-5 border-t border-ivory-border divide-y divide-ivory-border">
            {experiences.map((exp) => {
              const isActive = active === exp.id
              return (
                <button
                  key={exp.id}
                  type="button"
                  onClick={() => setActive(exp.id)}
                  className={`w-full text-left py-5 px-4 transition-colors duration-200 flex items-start justify-between gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
                    isActive
                      ? 'bg-navy text-ivory'
                      : 'bg-transparent text-navy hover:bg-ivory-warm'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2.5 text-xs mb-1">
                      <span className={`font-semibold tabular-nums ${isActive ? 'text-gold' : 'text-gold-dark'}`}>
                        {exp.index}.
                      </span>
                      <span className={isActive ? 'text-ivory/70' : 'text-ink-muted'}>
                        {exp.period}
                      </span>
                    </div>
                    <p className={`font-semibold text-sm sm:text-base leading-snug ${isActive ? 'text-ivory' : 'text-navy'}`}>
                      {exp.org}
                    </p>
                    <p className={`text-xs mt-1 ${isActive ? 'text-ivory/75' : 'text-ink-muted'}`}>
                      {exp.role}
                    </p>
                  </div>
                  <ArrowRight
                    size={16}
                    className={`flex-shrink-0 mt-1 transition-transform duration-200 ${
                      isActive ? 'text-gold translate-x-0.5' : 'text-ink-muted/50'
                    }`}
                  />
                </button>
              )
            })}
          </div>

          {/* Right Detail Dossier */}
          <div className="lg:col-span-7 bg-white border border-ivory-border p-7 sm:p-10">
            <div className="border-b border-ivory-border pb-6 mb-7">
              <div className="flex flex-wrap items-center gap-2 text-xs text-gold-dark font-semibold uppercase tracking-[0.14em] mb-2">
                <span>{current.role}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums text-ink-muted font-medium normal-case tracking-normal">
                  {current.period}
                </span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-navy leading-snug">
                {current.org}
              </h3>

              <p className="text-xs text-ink-muted mt-2">
                {current.domain}
              </p>
            </div>

            <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-navy/60 mb-5">
              Missions &amp; activités réalisées
            </h4>

            <ul className="space-y-4">
              {current.activities.map((act, i) => (
                <li
                  key={i}
                  className="flex items-baseline gap-4 text-sm sm:text-base text-ink/85 leading-relaxed"
                >
                  <span className="text-xs font-semibold text-gold-dark tabular-nums shrink-0">
                    0{i + 1}
                  </span>
                  <span>{act}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
