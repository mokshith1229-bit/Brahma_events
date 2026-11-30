import { useState, useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Menu, X, Phone, Crown } from 'lucide-react'
import BRAND_INFO from '../../config/brand'
import Button from '../common/Button'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNavClick = (e, href) => {
    if (href.startsWith('#')) {
      e.preventDefault()
      const scrollToSection = () => {
        const targetElement = document.querySelector(href)
        if (!targetElement) return
        if (window.__lenis) {
          window.__lenis.scrollTo(targetElement, { offset: -80, duration: 1.2 })
        } else {
          targetElement.scrollIntoView({ behavior: 'smooth' })
        }
      }

      if (location.pathname !== '/') {
        navigate('/')
        setTimeout(scrollToSection, 120)
      } else {
        scrollToSection()
      }
      setIsOpen(false)
    }
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-burgundy-950/95 backdrop-blur-md py-3.5 border-b border-gold-500/25 shadow-2xl'
          : 'bg-burgundy-950/75 backdrop-blur-sm py-5 border-b border-gold-500/15'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 flex items-center justify-between">
        {/* Brahma Events Wordmark */}
        <a
          href="#hero"
          onClick={(e) => handleNavClick(e, '#hero')}
          className="flex items-center space-x-3.5 group cursor-pointer"
        >
          <div className="w-10 h-10 border border-gold-500/50 flex items-center justify-center bg-burgundy-900 group-hover:border-gold-400 group-hover:bg-burgundy-800 transition-all duration-300">
            <span className="font-royal text-gold-300 text-lg font-bold group-hover:text-gold-100">B</span>
          </div>
          <div className="flex flex-col">
            <span className="font-royal text-gold-200 text-sm sm:text-base tracking-royal uppercase font-semibold leading-tight group-hover:text-gold-100 transition-colors">
              Brahma Events
            </span>
            <span className="text-[9px] font-sans text-gold-400/80 uppercase tracking-widest mt-0.5">
              Rayagada &bull; Odisha
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-5 xl:space-x-7">
          {BRAND_INFO.navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="font-sans text-[11px] uppercase tracking-royal text-ivory-100/85 hover:text-gold-300 transition-colors relative py-1 group"
            >
              {link.label}
              <span className="absolute bottom-0 left-0 w-0 h-px bg-gold-400 transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* Desktop CTA & Concierge */}
        <div className="hidden lg:flex items-center space-x-6">
          <a
            href={`tel:${BRAND_INFO.contact.phone}`}
            className="flex items-center text-xs text-gold-400 hover:text-gold-200 tracking-wider transition-colors"
          >
            <Phone className="w-3.5 h-3.5 mr-2 text-gold-500" />
            <span className="font-sans text-[11px] tracking-wide">{BRAND_INFO.contact.phone}</span>
          </a>
          <Button
            href="#contact"
            onClick={(e) => handleNavClick(e, '#contact')}
            size="sm"
            variant="gold"
          >
            Enquire Now
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden p-2 text-gold-300 hover:text-gold-100 focus:outline-none transition-colors"
          aria-label="Toggle navigation menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {isOpen && (
        <div className="lg:hidden bg-burgundy-950/98 backdrop-blur-xl border-b border-gold-500/30 px-6 py-8 transition-all animate-fadeIn">
          <div className="flex items-center space-x-2 text-gold-400/70 text-[10px] uppercase tracking-royal mb-4 border-b border-gold-500/10 pb-2">
            <Crown className="w-3.5 h-3.5 text-gold-400" />
            <span>Royal Event Architecture</span>
          </div>

          <nav className="flex flex-col space-y-4">
            {BRAND_INFO.navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="font-royal text-sm uppercase tracking-royal text-ivory-100 hover:text-gold-300 py-1.5 border-b border-gold-500/10 transition-colors"
              >
                {link.label}
              </a>
            ))}

            <div className="pt-4 flex flex-col space-y-4">
              <a
                href={`tel:${BRAND_INFO.contact.phone}`}
                className="flex items-center text-xs text-gold-400 tracking-wider"
              >
                <Phone className="w-4 h-4 mr-2.5 text-gold-500" />
                <span>{BRAND_INFO.contact.phone}</span>
              </a>

              <Button
                href="#contact"
                onClick={(e) => handleNavClick(e, '#contact')}
                size="md"
                variant="gold"
                className="w-full text-center justify-center"
              >
                Enquire Now
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
