import { Linkedin, Mail, MapPin } from 'lucide-react'
import { contactConfig } from '../config/contact'

export default function Footer() {
  const year = new Date().getFullYear()

  const isPlaceholder = (value: string) =>
    value.includes('exemple.com') || value.includes('XX XX') || value.includes('votre-profil')

  return (
    <footer className="bg-navy text-white">
      <div className="container-custom py-12 px-4">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-full bg-gold flex items-center justify-center text-navy font-display font-bold text-sm">
                AF
              </div>
              <span className="font-display font-semibold text-lg">ADEMON Franck</span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed max-w-xs">
              Professionnel polyvalent en économie, gestion et développement territorial.
              Spécialisé en gestion de projets et entrepreneuriat.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-semibold text-gold text-sm uppercase tracking-wider mb-4">
              Navigation
            </h4>
            <ul className="space-y-2">
              {[
                { href: '#accueil', label: 'Accueil' },
                { href: '#apropos', label: 'À propos' },
                { href: '#experiences', label: 'Expériences' },
                { href: '#projets', label: 'Projets' },
                { href: '#contact', label: 'Contact' },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-white/60 hover:text-gold text-sm transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact quick */}
          <div>
            <h4 className="font-semibold text-gold text-sm uppercase tracking-wider mb-4">
              Contact
            </h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-white/60 text-sm">
                <MapPin size={16} className="text-gold flex-shrink-0" />
                {contactConfig.location}
              </li>
              <li className="flex items-center gap-2 text-white/60 text-sm">
                <Mail size={16} className="text-gold flex-shrink-0" />
                {isPlaceholder(contactConfig.email) ? (
                  <span className="italic text-white/40">{contactConfig.email}</span>
                ) : (
                  <a href={`mailto:${contactConfig.email}`} className="hover:text-gold transition-colors">
                    {contactConfig.email}
                  </a>
                )}
              </li>
              <li className="flex items-center gap-2 text-white/60 text-sm">
                <Linkedin size={16} className="text-gold flex-shrink-0" />
                {isPlaceholder(contactConfig.linkedin) ? (
                  <span className="italic text-white/40">Profil LinkedIn</span>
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

        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-sm">
            © {year} ADEMON OLOUWA-TOBI Franck. Tous droits réservés.
          </p>
          <p className="text-white/30 text-xs">
            Portfolio professionnel — Gestion de projets & Entrepreneuriat
          </p>
        </div>
      </div>
    </footer>
  )
}
