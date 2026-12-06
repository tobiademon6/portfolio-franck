import { useState } from 'react'
import { ArrowDownRight, Download, User } from 'lucide-react'

interface HeroProps {
  onOpenCV: () => void
}

const executiveHighlights = [
  {
    label: 'Formation',
    value: 'Licence Professionnelle',
    detail: "Création d'entreprise & gestion des projets",
  },
  {
    label: 'Distinction académique',
    value: '14,45 / 20 · Mention TB',
    detail: '2e de promotion · Les Cours Sonou',
  },
  {
    label: 'Expériences terrain',
    value: '4 Missions & Stages',
    detail: 'ABTE · IFE AFRICA · SOS Villages · AGRECO',
  },
  {
    label: 'Formations continues',
    value: '5 Certifications',
    detail: 'Gestion de projet & Product Management',
  },
]

export default function Hero({ onOpenCV }: HeroProps) {
  const [imgError, setImgError] = useState(false)

  return (
    <section
      id="accueil"
      className="relative bg-navy text-ivory pt-24 md:pt-28 pb-14 md:pb-20 overflow-hidden"
    >
      {/* Subtle architectural hairline backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.045]"
        style={{
          backgroundImage: `linear-gradient(to right, #B89352 1px, transparent 1px), linear-gradient(to bottom, #B89352 1px, transparent 1px)`,
          backgroundSize: '88px 88px',
        }}
      />

      <div className="container-custom relative z-10 px-4 sm:px-6 lg:px-8">
        {/* Split-Screen Editorial Hero */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-stretch pt-4 md:pt-8 pb-12 md:pb-16">
          {/* Left Column: Typographic Hierarchy */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-gold mb-5">
              Gestion de projets · Entrepreneuriat · Développement territorial
            </p>

            <h1
              className="font-display font-semibold text-ivory tracking-tight leading-[1.03] mb-4"
              style={{
                fontSize: 'clamp(2.75rem, 5.2vw, 4.5rem)',
                textWrap: 'balance',
              }}
            >
              Franck ADEMON
            </h1>

            <p className="text-sm text-ivory/65 font-medium tracking-wide mb-8">
              ADEMON OLOUWA-TOBI Franck · Abomey-Calavi, Bénin
            </p>

            <blockquote className="font-display italic text-xl sm:text-2xl text-ivory/95 leading-snug mb-6 max-w-2xl">
              « Transformer les idées en projets structurés et les initiatives en opportunités de développement. »
            </blockquote>

            <p className="text-ivory/75 text-base leading-relaxed max-w-xl mb-10">
              Passionné par l&apos;économie, la gestion et le développement, je m&apos;intéresse particulièrement à la
              conception, à la planification et au suivi des projets contribuant à la création de valeur et à
              l&apos;amélioration des conditions de vie des communautés.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-4">
              <a href="#apropos" className="btn-gold-executive">
                Consulter le parcours
                <ArrowDownRight size={17} />
              </a>

              <button
                type="button"
                onClick={onOpenCV}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3 bg-transparent text-ivory text-sm font-medium rounded-sm border border-ivory/30 hover:border-gold hover:text-gold transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                <Download size={16} />
                Télécharger le CV
              </button>
            </div>
          </div>

          {/* Right Column: Large Professional Portrait */}
          <div className="lg:col-span-5 flex items-stretch">
            <div className="relative w-full min-h-[400px] sm:min-h-[460px] lg:min-h-full border border-gold/30 p-2 bg-navy-light/50">
              <div className="relative w-full h-full min-h-[384px] sm:min-h-[444px] lg:min-h-full overflow-hidden bg-navy-dark">
                {!imgError ? (
                  <img
                    src="/franck-ademon.png"
                    alt="Portrait professionnel de Franck ADEMON (ADEMON OLOUWA-TOBI Franck)"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-navy-light to-navy-dark">
                    <div className="w-16 h-16 rounded-full border border-gold/40 flex items-center justify-center mb-4">
                      <User size={28} className="text-gold" />
                    </div>
                    <p className="font-display text-2xl text-ivory">Franck ADEMON</p>
                    <p className="text-xs text-ivory/60 mt-1">
                      Gestion de projets &amp; Entrepreneuriat
                    </p>
                  </div>
                )}

                {/* Measured contrast scrim at bottom */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-navy-dark/90 via-navy-dark/45 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 flex items-end justify-between gap-4">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.16em] text-gold font-semibold">
                      Profil Exécutif
                    </p>
                    <p className="text-sm text-ivory font-medium mt-0.5">
                      Création d&apos;entreprise &amp; Gestion des projets
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Verified Highlights Strip below Split */}
        <div className="border-t border-white/15 pt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-white/15">
          {executiveHighlights.map((item, idx) => (
            <div
              key={item.label}
              className={idx === 0 ? 'lg:pr-6' : idx === executiveHighlights.length - 1 ? 'lg:pl-6' : 'lg:px-6'}
            >
              <p className="text-[11px] uppercase tracking-[0.16em] text-gold font-semibold">
                {item.label}
              </p>
              <p className="font-display text-xl sm:text-2xl font-semibold text-ivory mt-1 tabular-nums">
                {item.value}
              </p>
              <p className="text-xs text-ivory/65 mt-1 leading-relaxed">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
