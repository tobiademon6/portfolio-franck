import { ArrowDown, Download } from 'lucide-react'

export default function Hero() {
  return (
    <section
      id="accueil"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-navy"
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Geometric shapes */}
        <div className="absolute top-20 left-10 w-72 h-72 border border-gold/10 rounded-full" />
        <div className="absolute top-40 left-32 w-48 h-48 border border-gold/5 rounded-full" />
        <div className="absolute bottom-20 right-10 w-96 h-96 border border-gold/10 rounded-full" />
        <div className="absolute bottom-40 right-40 w-64 h-64 border border-gold/5 rounded-full" />

        {/* Subtle grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(198,161,91,0.5) 1px, transparent 1px),
                              linear-gradient(90deg, rgba(198,161,91,0.5) 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
          }}
        />

        {/* Gradient overlays */}
        <div className="absolute top-0 left-0 w-full h-1/3 bg-gradient-to-b from-navy-dark/50 to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-1/3 bg-gradient-to-t from-navy-dark/50 to-transparent" />
      </div>

      <div className="container-custom relative z-10 text-center px-4">
        <div className="animate-fade-in">
          {/* Photo */}
          <img
            src="/franck-ademon.png"
            alt="Franck Ademon, gestionnaire de projets"
            width="176"
            height="176"
            className="w-36 h-36 sm:w-44 sm:h-44 mx-auto mb-8 rounded-full object-cover border-4 border-gold shadow-2xl"
          />

          {/* Small label */}
          <p className="text-gold font-medium tracking-[0.2em] uppercase text-sm mb-6">
            Portfolio Professionnel
          </p>

          {/* Name */}
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4 leading-tight">
            ADEMON OLOUWA-TOBI
            <span className="block text-gold mt-1">Franck</span>
          </h1>

          {/* Title */}
          <p className="text-white/80 text-sm sm:text-base md:text-lg tracking-wide font-medium mb-8 max-w-2xl mx-auto">
            GESTION DE PROJETS &nbsp;|&nbsp; ENTREPRENEURIAT &nbsp;|&nbsp; DÉVELOPPEMENT TERRITORIAL
          </p>

          {/* Tagline */}
          <p className="font-display text-xl sm:text-2xl text-white/90 italic max-w-3xl mx-auto mb-6 leading-relaxed">
            « Transformer les idées en projets structurés et les initiatives en opportunités de développement. »
          </p>

          {/* Intro text */}
          <p className="text-white/70 text-base sm:text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
            Passionné par l'économie, la gestion et le développement, je m'intéresse particulièrement à la conception,
            à la planification et au suivi des projets contribuant à la création de valeur et à l'amélioration
            des conditions de vie des communautés.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="#apropos" className="btn-gold">
              Découvrir mon parcours
              <ArrowDown size={18} />
            </a>
            <a href="#cv" className="inline-flex items-center gap-2 px-6 py-3 border-2 border-white/30 text-white font-medium rounded-lg hover:bg-white/10 hover:border-white/50 transition-all duration-300">
              <Download size={18} />
              Télécharger mon CV
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <a href="#apropos" className="text-white/50 hover:text-gold transition-colors">
          <ArrowDown size={24} />
        </a>
      </div>
    </section>
  )
}
