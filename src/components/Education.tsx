import { GraduationCap, Award, FileText, TrendingUp } from 'lucide-react'

export default function Education() {
  return (
    <section id="parcours" className="section-padding bg-white">
      <div className="container-custom">
        <div className="text-center mb-14">
          <p className="section-subtitle">Formation</p>
          <h2 className="section-title">Parcours académique</h2>
          <div className="gold-line mx-auto" />
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Timeline item */}
          <div className="relative pl-8 md:pl-0">
            {/* Timeline line */}
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gold/30 -translate-x-1/2" />
            
            <div className="md:grid md:grid-cols-2 md:gap-12 items-start">
              {/* Left - Date & Institution */}
              <div className="md:text-right mb-6 md:mb-0 relative">
                <div className="hidden md:flex absolute -right-6 top-2 w-4 h-4 rounded-full bg-gold border-4 border-white shadow-md" />
                <div className="absolute -left-8 md:hidden top-2 w-4 h-4 rounded-full bg-gold border-4 border-white shadow-md" />
                
                <p className="text-gold font-semibold text-sm tracking-wide uppercase mb-1">Licence Professionnelle</p>
                <h3 className="font-display text-xl font-semibold text-navy mb-2">
                  Création d'entreprise et gestion des projets
                </h3>
                <p className="text-navy/70 font-medium">Institut universitaire Les Cours Sonou</p>
                <p className="text-navy/50 text-sm">Abomey-Calavi, Bénin</p>
              </div>

              {/* Right - Details */}
              <div className="bg-soft rounded-2xl p-6 md:p-8 border border-gray-100">
                <h4 className="font-semibold text-navy mb-4 flex items-center gap-2">
                  <Award size={20} className="text-gold" />
                  Résultats valorisés
                </h4>
                
                <div className="grid sm:grid-cols-3 gap-4 mb-6">
                  <div className="bg-white rounded-xl p-4 text-center shadow-sm">
                    <p className="text-2xl font-bold text-navy">14,45</p>
                    <p className="text-xs text-navy/60 mt-1">Moyenne L3 /20</p>
                  </div>
                  <div className="bg-white rounded-xl p-4 text-center shadow-sm">
                    <p className="text-2xl font-bold text-navy">TB</p>
                    <p className="text-xs text-navy/60 mt-1">Mention soutenance</p>
                  </div>
                  <div className="bg-white rounded-xl p-4 text-center shadow-sm">
                    <p className="text-2xl font-bold text-navy">2<sup className="text-sm">e</sup></p>
                    <p className="text-xs text-navy/60 mt-1">de promotion</p>
                  </div>
                </div>

                {/* Mémoire */}
                <div className="border-t border-gray-200 pt-5">
                  <h4 className="font-semibold text-navy mb-3 flex items-center gap-2">
                    <FileText size={18} className="text-gold" />
                    Mémoire de licence
                  </h4>
                  <p className="text-navy/80 font-medium mb-3 italic">
                    « Étude de faisabilité du projet d'élevage cunicole ELCUVERT à Abomey-Calavi »
                  </p>
                  <p className="text-sm text-navy/60 mb-4">
                    Réalisation académique majeure structurée autour de l'étude de marché, 
                    de l'analyse financière et de la faisabilité économique d'une activité génératrice de revenus.
                  </p>
                  
                  <div className="flex flex-wrap gap-2">
                    {[
                      'Étude de marché',
                      'Analyse financière',
                      'Faisabilité économique',
                      'Analyse de l\'environnement',
                      'Structuration AGR',
                    ].map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 bg-navy/5 text-navy/70 text-xs font-medium rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Additional note */}
          <div className="mt-12 flex items-start gap-4 p-5 bg-navy/5 rounded-xl">
            <GraduationCap size={24} className="text-gold flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-navy font-medium mb-1">Formation continue</p>
              <p className="text-sm text-navy/70">
                Ouvert aux certifications professionnelles et formations complémentaires en gestion de projets, 
                suivi-évaluation et outils numériques. Section dédiée disponible plus bas.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
