import { useState } from 'react'
import {
  FolderKanban,
  Target,
  TrendingUp,
  PieChart,
  CheckCircle,
  Lightbulb,
  Plus,
} from 'lucide-react'

const project = {
  title: 'ELCUVERT',
  subtitle: 'Étude de faisabilité d\'un projet d\'élevage cunicole à Abomey-Calavi',
  type: 'Mémoire de Licence Professionnelle',
  description:
    'Étude complète de faisabilité d\'une activité génératrice de revenus centrée sur l\'élevage cunicole. Le projet a permis d\'appliquer une méthodologie rigoureuse d\'analyse de marché, de structuration financière et d\'évaluation de la viabilité économique dans le contexte local d\'Abomey-Calavi.',
  sections: [
    {
      icon: Target,
      title: 'Objectifs',
      content:
        'Évaluer la faisabilité technique, économique et financière d\'un projet d\'élevage cunicole, identifier les conditions de réussite et proposer un modèle d\'activité génératrice de revenus structuré.',
    },
    {
      icon: TrendingUp,
      title: 'Étude de marché',
      content:
        'Analyse de la demande locale en viande de lapin, identification des acteurs de la filière, étude de la concurrence et des opportunités de positionnement.',
    },
    {
      icon: PieChart,
      title: 'Analyse financière',
      content:
        'Élaboration d\'un plan d\'investissement, estimation des coûts de production, projection des recettes et analyse de la rentabilité prévisionnelle.',
    },
    {
      icon: CheckCircle,
      title: 'Faisabilité',
      content:
        'Évaluation de la faisabilité technique (élevage, infrastructure), économique et organisationnelle du projet dans le contexte d\'Abomey-Calavi.',
    },
    {
      icon: Lightbulb,
      title: 'Résultats & enseignements',
      content:
        'Synthèse des conclusions de l\'étude, identification des facteurs clés de succès et des risques, recommandations pour la mise en œuvre d\'une activité génératrice de revenus viable.',
    },
  ],
}

export default function Projects() {
  const [activeSection, setActiveSection] = useState(0)

  return (
    <section id="projets" className="section-padding bg-soft">
      <div className="container-custom">
        <div className="text-center mb-14">
          <p className="section-subtitle">Réalisations</p>
          <h2 className="section-title">Projets et réalisations</h2>
          <div className="gold-line mx-auto" />
        </div>

        {/* Main project card */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          {/* Header */}
          <div className="bg-navy p-6 md:p-8 text-white">
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 rounded-xl bg-gold flex items-center justify-center flex-shrink-0">
                <FolderKanban size={28} className="text-navy" />
              </div>
              <div>
                <span className="text-gold text-xs font-semibold tracking-wider uppercase">
                  {project.type}
                </span>
                <h3 className="font-display text-2xl md:text-3xl font-semibold mt-1">
                  {project.title}
                </h3>
                <p className="text-white/70 mt-1 text-sm md:text-base">{project.subtitle}</p>
              </div>
            </div>
          </div>

          {/* Body */}
          <div className="p-6 md:p-8">
            <p className="text-navy/80 leading-relaxed mb-8 max-w-3xl">
              {project.description}
            </p>

            {/* Section tabs */}
            <div className="flex flex-wrap gap-2 mb-6">
              {project.sections.map((sec, i) => (
                <button
                  key={sec.title}
                  onClick={() => setActiveSection(i)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    activeSection === i
                      ? 'bg-navy text-white'
                      : 'bg-soft text-navy/70 hover:bg-navy/10'
                  }`}
                >
                  {sec.title}
                </button>
              ))}
            </div>

            {/* Active section content */}
            <div className="bg-soft rounded-xl p-6 animate-fade-in">
              <div className="flex items-start gap-4">
                {(() => {
                  const Icon = project.sections[activeSection].icon
                  return (
                    <div className="w-10 h-10 rounded-lg bg-gold/20 flex items-center justify-center flex-shrink-0">
                      <Icon size={20} className="text-gold" />
                    </div>
                  )
                })()}
                <div>
                  <h4 className="font-semibold text-navy mb-2">
                    {project.sections[activeSection].title}
                  </h4>
                  <p className="text-navy/70 text-sm leading-relaxed">
                    {project.sections[activeSection].content}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Placeholder for future projects */}
        <div className="mt-8 border-2 border-dashed border-gray-200 rounded-2xl p-8 text-center">
          <div className="w-12 h-12 rounded-full bg-soft flex items-center justify-center mx-auto mb-4">
            <Plus size={24} className="text-navy/40" />
          </div>
          <p className="text-navy/50 font-medium">Espace réservé pour de futurs projets</p>
          <p className="text-navy/40 text-sm mt-1">
            Cette section pourra accueillir d'autres réalisations professionnelles et académiques.
          </p>
        </div>
      </div>
    </section>
  )
}
