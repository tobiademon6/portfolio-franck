import { useState, useEffect, useCallback } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Education from './components/Education'
import Experience from './components/Experience'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Certifications from './components/Certifications'
import Contact from './components/Contact'
import Footer from './components/Footer'
import CurriculumModal from './components/CurriculumModal'

function App() {
  const [scrolled, setScrolled] = useState(false)
  const [cvOpen, setCvOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleOpenCV = useCallback(async () => {
    try {
      const res = await fetch('/CV_ADEMON_Franck.pdf', { method: 'HEAD' })
      const contentType = res.headers.get('content-type') || ''
      if (res.ok && contentType.includes('application/pdf')) {
        const link = document.createElement('a')
        link.href = '/CV_ADEMON_Franck.pdf'
        link.download = 'CV_ADEMON_Franck.pdf'
        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)
        return
      }
    } catch {
      // Ouvre l'aperçu imprimable si aucun PDF statique n'est présent
    }
    setCvOpen(true)
  }, [])

  return (
    <div className="min-h-screen bg-ivory text-ink">
      <Navbar scrolled={scrolled} />
      <main>
        <Hero onOpenCV={handleOpenCV} />
        <About />
        <Education />
        <Experience />
        <Skills />
        <Projects />
        <Certifications />
        <Contact />
      </main>
      <Footer />
      <CurriculumModal open={cvOpen} onClose={() => setCvOpen(false)} />
    </div>
  )
}

export default App
