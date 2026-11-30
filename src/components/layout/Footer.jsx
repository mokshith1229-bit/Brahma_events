import { MapPin, Phone, Mail } from 'lucide-react'
import BRAND_INFO from '../../config/brand'
import GoldDivider from '../common/GoldDivider'

function InstagramIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
    </svg>
  )
}

function FacebookIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
    </svg>
  )
}

function WhatsAppIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
    </svg>
  )
}

const CURRENT_YEAR = new Date().getFullYear()

export default function Footer() {
  const handleNavClick = (e, href) => {
    if (href.startsWith('#')) {
      e.preventDefault()
      const targetElement = document.querySelector(href)
      if (targetElement) {
        if (window.__lenis) {
          window.__lenis.scrollTo(targetElement, { offset: -80, duration: 1.2 })
        } else {
          targetElement.scrollIntoView({ behavior: 'smooth' })
        }
      }
    }
  }

  return (
    <footer className="bg-charcoal-950 text-ivory-100 border-t border-gold-500/25 pt-20 pb-12 relative overflow-hidden">
      {/* Decorative top ambient line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-16 pb-16">
          {/* Brand Column */}
          <div className="lg:col-span-5 flex flex-col space-y-5">
            <div className="flex items-center space-x-3.5">
              <div className="w-10 h-10 border border-gold-500/50 flex items-center justify-center bg-burgundy-900">
                <span className="font-royal text-gold-400 text-lg font-bold">B</span>
              </div>
              <div>
                <span className="font-royal text-gold-200 text-lg uppercase tracking-royal font-semibold block leading-tight">
                  Brahma Events &amp; Traders
                </span>
                <span className="text-[10px] font-sans text-gold-400/80 uppercase tracking-widest mt-0.5 block">
                  Rayagada &bull; Odisha
                </span>
              </div>
            </div>

            <p className="font-serif text-ivory-200/80 text-base sm:text-lg italic leading-relaxed font-light max-w-md pt-2">
              &ldquo;Crafting timeless celebrations inspired by palace architecture, sacred traditions, and uncompromised royal Indian hospitality for over two decades.&rdquo;
            </p>

            <div className="flex items-center space-x-3.5 pt-2">
              <a
                href={BRAND_INFO.socials.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 border border-gold-500/30 flex items-center justify-center text-gold-400 hover:text-gold-200 hover:border-gold-400 hover:bg-gold-500/10 transition-all"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a
                href={BRAND_INFO.socials.facebook}
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 border border-gold-500/30 flex items-center justify-center text-gold-400 hover:text-gold-200 hover:border-gold-400 hover:bg-gold-500/10 transition-all"
              >
                <FacebookIcon className="w-4 h-4" />
              </a>
              <a
                href={BRAND_INFO.socials.whatsapp}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                className="w-9 h-9 border border-gold-500/30 flex items-center justify-center text-gold-400 hover:text-gold-200 hover:border-gold-400 hover:bg-gold-500/10 transition-all"
              >
                <WhatsAppIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="lg:col-span-3 flex flex-col space-y-4">
            <h4 className="font-royal text-xs uppercase tracking-royal text-gold-400 font-semibold border-b border-gold-500/20 pb-2">
              Maison Navigation
            </h4>
            <ul className="flex flex-col space-y-2.5 text-xs font-sans tracking-wide text-ivory-200/75">
              {BRAND_INFO.navLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="hover:text-gold-300 transition-colors"
                  >
                    &bull; {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Curated Offerings */}
          <div className="lg:col-span-2 flex flex-col space-y-4">
            <h4 className="font-royal text-xs uppercase tracking-royal text-gold-400 font-semibold border-b border-gold-500/20 pb-2">
              Experiences
            </h4>
            <ul className="flex flex-col space-y-2.5 text-xs font-sans tracking-wide text-ivory-200/75">
              <li className="hover:text-gold-300 transition-colors">&bull; Palace Mandaps</li>
              <li className="hover:text-gold-300 transition-colors">&bull; Sangeet Arenas</li>
              <li className="hover:text-gold-300 transition-colors">&bull; Floral Scenography</li>
              <li className="hover:text-gold-300 transition-colors">&bull; Tent &amp; Shamiana Rentals</li>
              <li className="hover:text-gold-300 transition-colors">&bull; Ganesh Puja Pandals</li>
            </ul>
          </div>

          {/* Contact Coordinates */}
          <div className="lg:col-span-2 flex flex-col space-y-4">
            <h4 className="font-royal text-xs uppercase tracking-royal text-gold-400 font-semibold border-b border-gold-500/20 pb-2">
              Coordinates
            </h4>
            <div className="flex flex-col space-y-3.5 text-xs font-sans tracking-wide text-ivory-200/75">
              <div className="flex items-start space-x-2.5">
                <MapPin className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                <span className="leading-relaxed">Rayagada, Odisha 765001, India</span>
              </div>
              <div className="flex items-center space-x-2.5">
                <Phone className="w-4 h-4 text-gold-400 shrink-0" />
                <a href={`tel:${BRAND_INFO.contact.phone}`} className="hover:text-gold-300 transition-colors">
                  {BRAND_INFO.contact.phone}
                </a>
              </div>
              <div className="flex items-center space-x-2.5">
                <Mail className="w-4 h-4 text-gold-400 shrink-0" />
                <a href={`mailto:${BRAND_INFO.contact.email}`} className="hover:text-gold-300 transition-colors truncate">
                  {BRAND_INFO.contact.email}
                </a>
              </div>
            </div>
          </div>
        </div>

        <GoldDivider withMotif={true} motifText="✦ BRAHMA EVENTS &amp; TRADERS ✦" className="opacity-40" />

        <div className="flex flex-col sm:flex-row items-center justify-between text-[11px] font-sans tracking-widest text-ivory-300/50 uppercase pt-4">
          <p>&copy; {CURRENT_YEAR} Brahma Events &amp; Traders. All Royal Rights Reserved.</p>
          <p className="mt-2 sm:mt-0 text-gold-400/80">Rayagada &bull; Odisha &bull; India</p>
        </div>
      </div>
    </footer>
  )
}
