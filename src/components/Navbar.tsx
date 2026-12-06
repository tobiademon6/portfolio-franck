import { useState } from 'react'
import { Menu, X } from 'lucide-react'

interface NavbarProps {
  scrolled: boolean
}

const navLinks = [
  { href: '#apropos', label: 'À propos' },
  { href: '#parcours', label: 'Formation' },
  { href: '#experiences', label: 'Expériences' },
  { href: '#competences', label: 'Compétences' },
  { href: '#projets', label: 'Projets' },
]

export default function Navbar({ scrolled }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 ${
        scrolled
          ? 'bg-ivory/95 backdrop-blur-md border-b border-ivory-border'
          : 'bg-navy/90 backdrop-blur-sm border-b border-white/10'
      }`}
    >
      <div className="container-custom px-4 sm:px-6 lg:px-8 h-16 md:h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#accueil"
          className={`font-display text-xl md:text-2xl font-semibold tracking-tight whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded-sm ${
            scrolled ? 'text-navy' : 'text-ivory'
          }`}
        >
          Franck ADEMON
        </a>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav
          aria-label="Navigation principale"
          className="hidden lg:flex items-center gap-7"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200 after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-0 after:bg-gold hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded-sm ${
                scrolled
                  ? 'text-ink-muted hover:text-navy'
                  : 'text-ivory/80 hover:text-ivory'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            className={`hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold tracking-wide rounded-sm transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
              scrolled
                ? 'bg-navy text-ivory hover:bg-navy-light'
                : 'bg-gold text-navy hover:bg-gold-light'
            }`}
          >
            Prendre contact
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className={`lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
              scrolled
                ? 'text-navy hover:bg-ivory-warm'
                : 'text-ivory hover:bg-white/10'
            }`}
            aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-ivory border-b border-ivory-border animate-fade-in">
          <nav
            aria-label="Navigation mobile"
            className="container-custom px-4 py-4 flex flex-col divide-y divide-ivory-border"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-3.5 text-sm font-medium text-navy hover:text-gold-dark transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-3 btn-executive text-center"
            >
              Prendre contact
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}
