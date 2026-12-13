import { useState, useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Menu, X, Phone, Crown } from 'lucide-react'
import BRAND_INFO from '../../config/brand'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40)
    }
    handleScroll()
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

  const primaryNavLinks = BRAND_INFO.navLinks.filter((link) => link.href !== '#contact')
  const showNavbarBg = scrolled || isOpen

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ease-out ${
        showNavbarBg
          ? 'py-3 sm:py-3.5 border-b border-gold-500/25 shadow-2xl'
          : 'py-3.5 sm:py-5 border-b border-transparent shadow-none'
      }`}
    >
      {/* Subtle top scrim over hero video when un-scrolled */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-burgundy-950/75 via-burgundy-950/25 to-transparent transition-opacity duration-500 ${
          showNavbarBg ? 'opacity-0' : 'opacity-100'
        }`}
      />

      {/* Fade-in burgundy backdrop once user scrolls past top of page */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 -z-10 bg-burgundy-950/95 backdrop-blur-md transition-opacity duration-700 ease-out ${
          showNavbarBg ? 'opacity-100' : 'opacity-0'
        }`}
      />

      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 flex items-center justify-between gap-3 xl:gap-6">
        {/* Brahma Events Wordmark */}
        <a
          href="#hero"
          onClick={(e) => handleNavClick(e, '#hero')}
          className="flex items-center gap-2.5 xl:gap-3.5 group cursor-pointer shrink-0"
        >
          <div
            className={`w-9 h-9 xl:w-10 xl:h-10 border flex items-center justify-center group-hover:border-gold-400 group-hover:bg-burgundy-800 transition-all duration-700 shrink-0 ${
              showNavbarBg
                ? 'border-gold-500/50 bg-burgundy-900'
                : 'border-gold-400/60 bg-transparent'
            }`}
          >
            <span className="font-royal text-gold-300 text-base xl:text-lg font-bold group-hover:text-gold-100">B</span>
          </div>
          <div className="flex flex-col">
            <span className="font-royal text-gold-200 text-xs sm:text-sm xl:text-base tracking-[0.14em] xl:tracking-royal uppercase font-semibold leading-tight whitespace-nowrap group-hover:text-gold-100 transition-colors">
              Brahma Events
            </span>
            <span className="text-[8px] xl:text-[9px] font-sans text-gold-400/80 uppercase tracking-widest mt-0.5 whitespace-nowrap">
              Rayagada &bull; Odisha
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-2.5 xl:gap-5 2xl:gap-7">
          {primaryNavLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="font-sans text-[10px] xl:text-[11px] uppercase tracking-[0.08em] xl:tracking-[0.18em] 2xl:tracking-royal text-ivory-100/85 hover:text-gold-300 transition-colors relative py-1 group whitespace-nowrap shrink-0"
            >
              {link.label}
              <span className="absolute bottom-0 left-0 w-0 h-px bg-gold-400 transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* Tablet & Desktop Contact */}
        <div className="hidden md:flex items-center ml-auto lg:ml-0 shrink-0 lg:border-l lg:border-gold-500/20 lg:pl-3.5 xl:pl-7">
          <div className="flex items-center gap-3 xl:gap-5 whitespace-nowrap shrink-0">
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className="font-sans text-[10px] xl:text-[11px] uppercase tracking-[0.1em] xl:tracking-royal text-ivory-100/85 hover:text-gold-300 transition-colors relative py-1 group whitespace-nowrap shrink-0"
            >
              Contact
              <span className="absolute bottom-0 left-0 w-0 h-px bg-gold-400 transition-all duration-300 group-hover:w-full" />
            </a>
            <a
              href={`tel:${BRAND_INFO.contact.phone}`}
              className="flex items-center gap-1.5 xl:gap-2 text-xs text-gold-400 hover:text-gold-200 tracking-wider transition-colors whitespace-nowrap shrink-0"
            >
              <Phone className="w-3.5 h-3.5 text-gold-500 shrink-0" />
              <span className="font-sans text-[11px] tracking-normal xl:tracking-wide whitespace-nowrap">
                {BRAND_INFO.contact.phone}
              </span>
            </a>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden p-2 text-gold-300 hover:text-gold-100 focus:outline-none transition-colors shrink-0"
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
            {primaryNavLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="font-royal text-sm uppercase tracking-royal text-ivory-100 hover:text-gold-300 py-1.5 border-b border-gold-500/10 transition-colors"
              >
                {link.label}
              </a>
            ))}

            <div className="md:hidden pt-4 flex items-center justify-between gap-4">
              <div className="w-full flex items-center justify-between gap-4 whitespace-nowrap">
                <a
                  href="#contact"
                  onClick={(e) => handleNavClick(e, '#contact')}
                  className="font-sans text-[11px] uppercase tracking-royal text-ivory-100/85 hover:text-gold-300 transition-colors whitespace-nowrap shrink-0"
                >
                  Contact
                </a>
                <a
                  href={`tel:${BRAND_INFO.contact.phone}`}
                  className="flex items-center gap-2 text-xs text-gold-400 hover:text-gold-200 tracking-wider transition-colors whitespace-nowrap shrink-0"
                >
                  <Phone className="w-4 h-4 text-gold-500 shrink-0" />
                  <span className="whitespace-nowrap">{BRAND_INFO.contact.phone}</span>
                </a>
              </div>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
