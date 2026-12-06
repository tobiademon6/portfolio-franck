import { contactConfig } from '../config/contact'

export default function Footer() {
  const year = new Date().getFullYear()

  const isPlaceholder = (value: string) =>
    value.includes('exemple.com') || value.includes('XX XX') || value.includes('votre-profil')

  return (
    <footer className="bg-navy text-ivory border-t border-white/10">
      <div className="container-custom py-14 px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-10 border-b border-white/10">
          {/* Identity */}
          <div className="lg:col-span-5">
            <a href="#accueil" className="font-display text-2xl font-semibold text-ivory">
              Franck ADEMON
            </a>
            <p className="text-ivory/65 text-sm leading-relaxed max-w-sm mt-3">
              Professionnel polyvalent en économie, gestion et développement territorial.
              Spécialisé en gestion de projets et entrepreneuriat.
            </p>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-semibold text-gold uppercase tracking-[0.16em] mb-4">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-sm">
              {[
                { href: '#accueil', label: 'Accueil' },
                { href: '#apropos', label: 'À propos' },
                { href: '#parcours', label: 'Formation' },
                { href: '#experiences', label: 'Expériences' },
                { href: '#projets', label: 'Projets' },
                { href: '#contact', label: 'Contact' },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-ivory/65 hover:text-gold transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="lg:col-span-4">
            <h4 className="text-xs font-semibold text-gold uppercase tracking-[0.16em] mb-4">
              Coordonnées
            </h4>
            <ul className="space-y-2.5 text-sm text-ivory/65">
              <li>{contactConfig.location}</li>
              <li>
                {isPlaceholder(contactConfig.email) ? (
                  <span className="italic text-ivory/40">{contactConfig.email}</span>
                ) : (
                  <a
                    href={`mailto:${contactConfig.email}`}
                    className="hover:text-gold transition-colors"
                  >
                    {contactConfig.email}
                  </a>
                )}
              </li>
              <li>
                {isPlaceholder(contactConfig.linkedin) ? (
                  <span className="italic text-ivory/40">Profil LinkedIn</span>
                ) : (
                  <a
                    href={contactConfig.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-gold transition-colors"
                  >
                    LinkedIn
                  </a>
                )}
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ivory/50">
          <p className="tabular-nums">
            © {year} ADEMON OLOUWA-TOBI Franck. Tous droits réservés.
          </p>
          <p>Portfolio professionnel — Gestion de projets &amp; Entrepreneuriat</p>
        </div>
      </div>
    </footer>
  )
}
