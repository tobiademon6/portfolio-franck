const skillCategories = [
  {
    index: '01',
    title: 'Gestion de projets',
    skills: [
      'Planification',
      'Organisation',
      'Suivi des activités',
      'Suivi-évaluation',
      'Gestion des risques',
    ],
  },
  {
    index: '02',
    title: 'Analyse et gestion',
    skills: [
      'Analyse financière des projets',
      'Collecte de données',
      'Analyse de données',
      'Rédaction de rapports',
    ],
  },
  {
    index: '03',
    title: 'Entrepreneuriat',
    skills: [
      "Création d'entreprise",
      'Étude de faisabilité',
      'Analyse de marché',
      'Accompagnement des initiatives entrepreneuriales',
    ],
  },
  {
    index: '04',
    title: 'Outils numériques',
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
    <section id="competences" className="section-padding bg-navy text-ivory">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 pb-8 border-b border-white/15">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-gold mb-3">
              Domaines de maîtrise
            </p>
            <h2 className="font-display text-3xl sm:text-4xl md:text-[2.75rem] font-semibold text-ivory leading-[1.12] tracking-tight">
              Compétences professionnelles
            </h2>
          </div>
          <p className="text-sm text-ivory/70 max-w-md leading-relaxed">
            Savoir-faire opérationnels mobilisés de la conception stratégique jusqu&apos;au suivi-évaluation et au reporting.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-white/15">
          {skillCategories.map((cat) => (
            <div
              key={cat.title}
              className="p-7 md:p-8 border-r border-b border-white/15 flex flex-col justify-between transition-colors duration-200 hover:bg-navy-light/60"
            >
              <div>
                <p className="text-xs font-semibold text-gold tracking-widest tabular-nums mb-3">
                  {cat.index}.
                </p>
                <h3 className="font-display text-2xl font-semibold text-ivory mb-6">
                  {cat.title}
                </h3>
                <ul className="space-y-3">
                  {cat.skills.map((skill) => (
                    <li
                      key={skill}
                      className="flex items-baseline gap-2.5 text-sm text-ivory/85 leading-relaxed"
                    >
                      <span aria-hidden="true" className="text-gold text-xs">—</span>
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
