import { useState } from 'react'
import { Menu, X, Download } from 'lucide-react'

interface NavbarProps {
  scrolled: boolean
}

const navLinks = [
  { href: '#accueil', label: 'Accueil' },
  { href: '#apropos', label: 'À propos' },
  { href: '#parcours', label: 'Parcours' },
  { href: '#experiences', label: 'Expériences' },
  { href: '#competences', label: 'Compétences' },
  { href: '#projets', label: 'Projets' },
  { href: '#contact', label: 'Contact' },
]

export default function Navbar({ scrolled }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-sm py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="container-custom flex items-center justify-between">
        {/* Logo / Name */}
        <a href="#accueil" className="flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-full bg-navy flex items-center justify-center text-gold font-display font-bold text-lg group-hover:bg-gold group-hover:text-navy transition-colors duration-300">
            AF
          </div>
          <span
            className={`font-display font-semibold text-lg hidden sm:block transition-colors ${
              scrolled ? 'text-navy' : 'text-white'
            }`}
          >
            ADEMON Franck
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors duration-200 ${
                scrolled
                  ? 'text-navy/80 hover:text-navy hover:bg-soft'
                  : 'text-white/90 hover:text-white hover:bg-white/10'
              }`}
            >
              {link.label}
            </a>
          ))}
          <a
            href="/CV_ADEMON_Franck.pdf"
            download="CV_ADEMON_Franck.pdf"
            className={`ml-3 inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-lg transition-all duration-300 ${
              scrolled
                ? 'bg-navy text-white hover:bg-navy-light'
                : 'bg-gold text-navy hover:bg-gold-light'
            }`}
          >
            <Download size={16} />
            CV
          </a>
        </nav>

        {/* Mobile toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className={`lg:hidden p-2 rounded-lg transition-colors ${
            scrolled ? 'text-navy hover:bg-soft' : 'text-white hover:bg-white/10'
          }`}
          aria-label="Menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-white shadow-lg border-t border-gray-100 animate-fade-in">
          <nav className="flex flex-col p-4 gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="px-4 py-3 text-navy font-medium rounded-lg hover:bg-soft transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="/CV_ADEMON_Franck.pdf"
              download="CV_ADEMON_Franck.pdf"
              onClick={() => setMobileOpen(false)}
              className="mt-2 flex items-center justify-center gap-2 px-4 py-3 bg-navy text-white font-semibold rounded-lg"
            >
              <Download size={18} />
              Télécharger mon CV
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}
