import {
  ClipboardList,
  BarChart3,
  Lightbulb,
  Monitor,
  CheckCircle2,
} from 'lucide-react'

const skillCategories = [
  {
    title: 'Gestion de projets',
    icon: ClipboardList,
    skills: [
      'Planification',
      'Organisation',
      'Suivi des activités',
      'Suivi-évaluation',
      'Gestion des risques',
    ],
  },
  {
    title: 'Analyse et gestion',
    icon: BarChart3,
    skills: [
      'Analyse financière des projets',
      'Collecte de données',
      'Analyse de données',
      'Rédaction de rapports',
    ],
  },
  {
    title: 'Entrepreneuriat',
    icon: Lightbulb,
    skills: [
      'Création d\'entreprise',
      'Étude de faisabilité',
      'Analyse de marché',
      'Accompagnement des initiatives entrepreneuriales',
    ],
  },
  {
    title: 'Outils numériques',
    icon: Monitor,
    skills: [
      'Microsoft Excel',
      'Microsoft Word',
      'Microsoft PowerPoint',
      'MS Project',
    ],
  },
]

export default function Skills() {
  return (
    <section id="competences" className="section-padding bg-white">
      <div className="container-custom">
        <div className="text-center mb-14">
          <p className="section-subtitle">Expertise</p>
          <h2 className="section-title">Compétences professionnelles</h2>
          <div className="gold-line mx-auto" />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((cat) => {
            const Icon = cat.icon
            return (
              <div
                key={cat.title}
                className="group bg-soft rounded-2xl p-6 border border-transparent hover:border-gold/20 hover:shadow-md transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-navy flex items-center justify-center mb-5 group-hover:bg-gold transition-colors duration-300">
                  <Icon size={24} className="text-gold group-hover:text-navy transition-colors duration-300" />
                </div>
                <h3 className="font-display text-lg font-semibold text-navy mb-4">{cat.title}</h3>
                <ul className="space-y-2.5">
                  {cat.skills.map((skill) => (
                    <li key={skill} className="flex items-start gap-2">
                      <CheckCircle2 size={16} className="text-gold mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-navy/80">{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
