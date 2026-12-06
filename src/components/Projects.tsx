import { useState } from 'react'
import { FolderKanban } from 'lucide-react'
import elcuvertImage from '../assets/images/elcuvert_agribusiness_1796575706955.jpg'

const project = {
  title: 'ELCUVERT',
  subtitle: "Étude de faisabilité d'un projet d'élevage cunicole à Abomey-Calavi",
  type: 'Mémoire de Licence Professionnelle',
  location: 'Abomey-Calavi, Bénin',
  description:
    "Étude complète de faisabilité d'une activité génératrice de revenus centrée sur l'élevage cunicole. Le projet a permis d'appliquer une méthodologie rigoureuse d'analyse de marché, de structuration financière et d'évaluation de la viabilité économique dans le contexte local d'Abomey-Calavi.",
  sections: [
    {
      index: '01',
      title: 'Objectifs',
      content:
        "Évaluer la faisabilité technique, économique et financière d'un projet d'élevage cunicole, identifier les conditions de réussite et proposer un modèle d'activité génératrice de revenus structuré.",
    },
    {
      index: '02',
      title: 'Étude de marché',
      content:
        'Analyse de la demande locale en viande de lapin, identification des acteurs de la filière, étude de la concurrence et des opportunités de positionnement.',
    },
    {
      index: '03',
      title: 'Analyse financière',
      content:
        "Élaboration d'un plan d'investissement, estimation des coûts de production, projection des recettes et analyse de la rentabilité prévisionnelle.",
    },
    {
      index: '04',
      title: 'Faisabilité',
      content:
        "Évaluation de la faisabilité technique (élevage, infrastructure), économique et organisationnelle du projet dans le contexte d'Abomey-Calavi.",
    },
    {
      index: '05',
      title: 'Résultats & enseignements',
      content:
        "Synthèse des conclusions de l'étude, identification des facteurs clés de succès et des risques, recommandations pour la mise en œuvre d'une activité génératrice de revenus viable.",
    },
  ],
}

export default function Projects() {
  const [activeSection, setActiveSection] = useState(0)
  const [imgError, setImgError] = useState(false)
  const current = project.sections[activeSection]

  return (
    <section id="projets" className="section-padding bg-ivory border-b border-ivory-border">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <p className="section-kicker">Étude de cas phare</p>
            <h2 className="section-title">Projets et réalisations</h2>
          </div>
          <p className="text-sm text-ink-muted max-w-md leading-relaxed">
            Application concrète des outils d&apos;ingénierie de projet, d&apos;analyse de marché et de viabilité économique.
          </p>
        </div>

        {/* Executive Case Study Container */}
        <div className="bg-white border border-ivory-border">
          {/* Top Visual + Summary Split */}
          <div className="grid lg:grid-cols-12 items-stretch border-b border-ivory-border">
            {/* Editorial Visual */}
            <div className="lg:col-span-5 relative min-h-[280px] sm:min-h-[340px] bg-navy overflow-hidden">
              {!imgError ? (
                <img
                  src={elcuvertImage}
                  alt="Illustration éditoriale du projet d'élevage cunicole ELCUVERT à Abomey-Calavi"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-navy to-navy-dark text-ivory">
                  <FolderKanban size={32} className="text-gold mb-3" />
                  <p className="font-display text-2xl">{project.title}</p>
                  <p className="text-xs text-ivory/70 mt-1">{project.location}</p>
                </div>
              )}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-navy-dark/85 via-navy-dark/35 to-transparent" />
              <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-xs text-ivory">
                <span className="font-semibold tracking-wider uppercase text-gold">
                  {project.type}
                </span>
                <span className="text-ivory/80">{project.location}</span>
              </div>
            </div>

            {/* Project Header & Description */}
            <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-center">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-dark mb-2">
                Projet Structuré · Activité Génératrice de Revenus
              </p>
              <h3 className="font-display text-3xl sm:text-4xl font-semibold text-navy tracking-tight mb-2">
                {project.title}
              </h3>
              <p className="font-display italic text-lg sm:text-xl text-navy/80 mb-5">
                {project.subtitle}
              </p>
              <p className="text-sm sm:text-base text-ink/80 leading-relaxed">
                {project.description}
              </p>
            </div>
          </div>

          {/* Interactive 5-Pillar Analysis */}
          <div className="p-7 sm:p-10">
            <div
              role="tablist"
              aria-label="Composantes de l'étude ELCUVERT"
              className="flex flex-wrap gap-2 border-b border-ivory-border pb-4 mb-8"
            >
              {project.sections.map((sec, i) => {
                const isSelected = activeSection === i
                return (
                  <button
                    key={sec.title}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveSection(i)}
                    className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-sm transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
                      isSelected
                        ? 'bg-navy text-ivory'
                        : 'bg-ivory text-ink-muted hover:text-navy hover:bg-ivory-warm'
                    }`}
                  >
                    <span className={`mr-1.5 tabular-nums ${isSelected ? 'text-gold' : 'text-gold-dark'}`}>
                      {sec.index}.
                    </span>
                    {sec.title}
                  </button>
                )
              })}
            </div>

            {/* Active Pillar Content */}
            <div
              role="tabpanel"
              className="grid md:grid-cols-12 gap-6 items-baseline animate-fade-in"
            >
              <div className="md:col-span-4">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-dark tabular-nums mb-1">
                  Volet {current.index} / 05
                </p>
                <h4 className="font-display text-2xl font-semibold text-navy">
                  {current.title}
                </h4>
              </div>
              <div className="md:col-span-8">
                <p className="text-base text-ink/85 leading-relaxed">
                  {current.content}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
