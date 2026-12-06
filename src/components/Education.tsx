import { ArrowUpRight } from 'lucide-react'

const thesisDomains = [
  'Étude de marché',
  'Analyse financière',
  'Faisabilité économique',
  "Analyse de l'environnement",
  'Structuration AGR',
]

export default function Education() {
  return (
    <section id="parcours" className="section-padding bg-white border-b border-ivory-border">
      <div className="container-custom">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Header */}
          <div className="lg:col-span-4">
            <p className="section-kicker">Formation</p>
            <h2 className="section-title mb-4">Parcours académique</h2>
            <div className="w-12 h-[1px] bg-gold mb-6" />
            <p className="text-sm text-ink-muted leading-relaxed">
              Une formation supérieure axée sur la structuration d&apos;entreprises, le pilotage de projets
              et l&apos;évaluation économique des initiatives locales.
            </p>
          </div>

          {/* Right Monograph */}
          <div className="lg:col-span-8">
            <div className="border-t border-navy/15 pt-8">
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-dark">
                  Licence Professionnelle
                </p>
                <p className="text-xs text-ink-muted">
                  Institut universitaire Les Cours Sonou · Abomey-Calavi, Bénin
                </p>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-navy leading-snug mb-8">
                Création d&apos;entreprise et gestion des projets
              </h3>

              {/* Academic Distinctions — Clean Hairline Metrics */}
              <div className="grid grid-cols-1 sm:grid-cols-3 border-y border-ivory-border divide-y sm:divide-y-0 sm:divide-x divide-ivory-border mb-10">
                <div className="py-5 sm:pr-6">
                  <p className="font-display text-3xl sm:text-4xl font-semibold text-navy tabular-nums">
                    14,45<span className="text-lg text-ink-muted font-normal"> / 20</span>
                  </p>
                  <p className="text-xs text-ink-muted uppercase tracking-wider mt-1">
                    Moyenne L3
                  </p>
                </div>
                <div className="py-5 sm:px-6">
                  <p className="font-display text-3xl sm:text-4xl font-semibold text-navy">
                    Très Bien
                  </p>
                  <p className="text-xs text-ink-muted uppercase tracking-wider mt-1">
                    Mention soutenance
                  </p>
                </div>
                <div className="py-5 sm:pl-6">
                  <p className="font-display text-3xl sm:text-4xl font-semibold text-navy tabular-nums">
                    2<sup className="text-base">e</sup>
                  </p>
                  <p className="text-xs text-ink-muted uppercase tracking-wider mt-1">
                    De promotion
                  </p>
                </div>
              </div>

              {/* Mémoire de licence */}
              <div className="bg-ivory p-6 sm:p-8 border border-ivory-border">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-dark">
                    Mémoire de licence
                  </p>
                  <a
                    href="#projets"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-navy hover:text-gold-dark transition-colors whitespace-nowrap shrink-0"
                  >
                    Explorer le cas ELCUVERT
                    <ArrowUpRight size={14} />
                  </a>
                </div>

                <p className="font-display italic text-xl sm:text-2xl text-navy leading-snug mb-4">
                  « Étude de faisabilité du projet d&apos;élevage cunicole ELCUVERT à Abomey-Calavi »
                </p>

                <p className="text-sm text-ink-muted leading-relaxed mb-5">
                  Réalisation académique majeure structurée autour de l&apos;étude de marché, de l&apos;analyse
                  financière et de la faisabilité économique d&apos;une activité génératrice de revenus.
                </p>

                <p className="text-xs text-navy/75 font-medium">
                  {thesisDomains.join(' · ')}
                </p>
              </div>

              {/* Formation continue note */}
              <div className="mt-8 pt-6 border-t border-ivory-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-navy">Formation continue</p>
                  <p className="text-sm text-ink-muted mt-0.5">
                    Ouvert aux certifications professionnelles et formations complémentaires en gestion de projets,
                    suivi-évaluation et outils numériques.
                  </p>
                </div>
                <a
                  href="#formations"
                  className="text-xs font-semibold uppercase tracking-wider text-gold-dark hover:text-navy transition-colors whitespace-nowrap shrink-0"
                >
                  Voir les certifications
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
