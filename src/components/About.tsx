const qualities = [
  { index: '01', label: "Esprit d'analyse", detail: 'Lecture structurée des enjeux économiques et territoriaux' },
  { index: '02', label: "Sens de l'organisation", detail: 'Planification rigoureuse et coordination des activités' },
  { index: '03', label: "Capacité d'adaptation", detail: 'Agilité entre terrain communautaire et cadre institutionnel' },
  { index: '04', label: 'Travail en équipe', detail: 'Collaboration fluide avec partenaires et bénéficiaires' },
  { index: '05', label: 'Rigueur', detail: 'Fiabilité dans le traitement des données et le reporting' },
  { index: '06', label: 'Sens des responsabilités', detail: 'Engagement constant envers la qualité des livrables' },
]

export default function About() {
  return (
    <section id="apropos" className="section-padding bg-ivory border-b border-ivory-border">
      <div className="container-custom">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Editorial Heading & Vision */}
          <div className="lg:col-span-5">
            <p className="section-kicker">À propos</p>
            <h2 className="section-title mb-6">
              Vision professionnelle &amp; engagement terrain
            </h2>
            <div className="w-12 h-[1px] bg-gold mb-8" />

            <p className="font-display italic text-2xl text-navy leading-snug mb-6">
              Allier méthode de gestion de projet, analyse économique et proximité avec les réalités locales.
            </p>

            <div className="pt-6 border-t border-ivory-border space-y-2 text-xs text-ink-muted">
              <p className="uppercase tracking-[0.14em] text-gold-dark font-semibold">
                Positionnement
              </p>
              <p className="text-sm text-navy font-medium">
                Conception · Planification · Suivi-évaluation · Entrepreneuriat
              </p>
            </div>
          </div>

          {/* Right Column: Narrative Prose */}
          <div className="lg:col-span-7 space-y-5 text-ink/85 text-base leading-[1.75]">
            <p>
              Je suis <strong className="font-semibold text-navy">ADEMON OLOUWA-TOBI Franck</strong>,
              titulaire d&apos;une Licence professionnelle en Création d&apos;entreprise et gestion des projets,
              obtenue à l&apos;Institut universitaire Les Cours Sonou, au Bénin.
            </p>
            <p>
              Mon parcours académique et mes expériences professionnelles m&apos;ont permis de développer
              un intérêt particulier pour la gestion de projets, l&apos;entrepreneuriat, l&apos;analyse
              économique et le développement territorial.
            </p>
            <p>
              Au cours de mes différentes expériences, j&apos;ai participé à des activités de collecte et
              d&apos;analyse de données, d&apos;accompagnement des bénéficiaires, de suivi des activités et
              de rédaction de rapports.
            </p>
            <p>
              Je souhaite continuer à développer mes compétences et contribuer à la conception et à la mise
              en œuvre de projets ayant un impact économique et social positif.
            </p>
          </div>
        </div>

        {/* Qualities Matrix — Hairline Architectural Grid */}
        <div className="mt-16 pt-12 border-t border-ivory-border">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="section-kicker">Posture professionnelle</p>
              <h3 className="font-display text-2xl md:text-3xl font-semibold text-navy">
                Qualités professionnelles
              </h3>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-ivory-border bg-white">
            {qualities.map((q) => (
              <div
                key={q.index}
                className="p-6 md:p-7 border-r border-b border-ivory-border transition-colors duration-200 hover:bg-ivory-warm/50"
              >
                <p className="text-xs font-semibold text-gold-dark tracking-widest tabular-nums mb-2">
                  {q.index}.
                </p>
                <h4 className="font-display text-xl font-semibold text-navy mb-1.5">
                  {q.label}
                </h4>
                <p className="text-sm text-ink-muted leading-relaxed">
                  {q.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
