import { Brain, ListChecks, RefreshCw, Users, Target, Shield } from 'lucide-react'

const qualities = [
  { icon: Brain, label: "Esprit d'analyse" },
  { icon: ListChecks, label: "Sens de l'organisation" },
  { icon: RefreshCw, label: "Capacité d'adaptation" },
  { icon: Users, label: "Travail en équipe" },
  { icon: Target, label: "Rigueur" },
  { icon: Shield, label: "Sens des responsabilités" },
]

export default function About() {
  return (
    <section id="apropos" className="section-padding bg-soft">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Photo */}
          <div className="relative order-2 lg:order-1">
            <div className="relative aspect-[4/5] max-w-md mx-auto">
              {/* Decorative frame */}
              <div className="absolute -top-4 -left-4 w-full h-full border-2 border-gold/30 rounded-2xl" />
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-gold/10 rounded-2xl" />

              {/* Photo container */}
              <div className="relative w-full h-full bg-navy rounded-2xl overflow-hidden shadow-xl">
                <img
                  src="/franck-ademon.png"
                  alt="ADEMON OLOUWA-TOBI Franck, gestionnaire de projets"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="order-1 lg:order-2 animate-slide-up">
            <p className="section-subtitle">À propos</p>
            <h2 className="section-title">Qui suis-je ?</h2>
            <div className="gold-line mb-8" />

            <div className="space-y-4 text-navy/80 leading-relaxed">
              <p>
                Je suis <strong className="text-navy">ADEMON OLOUWA-TOBI Franck</strong>, titulaire d'une
                Licence professionnelle en Création d'entreprise et gestion des projets, obtenue à
                l'Institut universitaire Les Cours Sonou, au Bénin.
              </p>
              <p>
                Mon parcours académique et mes expériences professionnelles m'ont permis de développer
                un intérêt particulier pour la gestion de projets, l'entrepreneuriat, l'analyse économique
                et le développement territorial.
              </p>
              <p>
                Au cours de mes différentes expériences, j'ai participé à des activités de collecte et
                d'analyse de données, d'accompagnement des bénéficiaires, de suivi des activités et de
                rédaction de rapports.
              </p>
              <p>
                Je souhaite continuer à développer mes compétences et contribuer à la conception et à
                la mise en œuvre de projets ayant un impact économique et social positif.
              </p>
            </div>

            {/* Qualities */}
            <div className="mt-10">
              <h3 className="text-lg font-semibold text-navy mb-5">Qualités professionnelles</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {qualities.map((q) => (
                  <div
                    key={q.label}
                    className="flex items-center gap-3 p-3 bg-white rounded-xl border border-gray-100 hover:border-gold/30 hover:shadow-sm transition-all duration-300"
                  >
                    <div className="w-9 h-9 rounded-lg bg-navy/5 flex items-center justify-center flex-shrink-0">
                      <q.icon size={18} className="text-gold" />
                    </div>
                    <span className="text-sm font-medium text-navy">{q.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
