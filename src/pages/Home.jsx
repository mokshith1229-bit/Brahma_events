import { useState, useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  Crown,
  Sparkles,
  Phone,
  MapPin,
  Clock,
  CheckCircle,
} from 'lucide-react'
import Container from '../components/common/Container'
import SectionHeading from '../components/common/SectionHeading'
import Button from '../components/common/Button'
import VideoHero from '../components/home/VideoHero'
import LegacyWall from '../components/home/LegacyWall'
import CelebrationExperiences from '../components/home/CelebrationExperiences'
import ArtistryCarousel from '../components/home/ArtistryCarousel'
import TopWorksChronicle from '../components/home/TopWorksChronicle'
import EventServices from '../components/home/EventServices'
import AboutShowcase from '../components/about/AboutShowcase'
import BRAND_INFO from '../config/brand'

gsap.registerPlugin(ScrollTrigger)

// Custom WhatsApp SVG Icon
function WhatsAppIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm5.79 14.04c-.24.67-1.39 1.29-1.93 1.37-.5.08-1.14.12-3.69-.93-2.18-.89-3.58-3.11-3.69-3.26-.11-.15-.89-1.18-.89-2.25s.56-1.6 1.01-2.06c.15-.15.34-.23.53-.23.13 0 .26 0 .37.01.32.01.48.03.69.53.26.63.89 2.18.97 2.34.08.16.13.35.03.55-.1.2-.15.33-.3.51-.15.18-.32.4-.46.54-.15.15-.31.32-.13.63.18.31.8 1.32 1.72 2.14 1.18 1.05 2.18 1.38 2.49 1.53.31.16.49.13.67-.08.18-.21.77-.9 1.01-1.21.24-.31.48-.26.8-.14.32.12 2.03.96 2.38 1.13.35.17.58.26.67.41.09.15.09.87-.15 1.54z" />
    </svg>
  )
}

export default function Home() {
  const pageRef = useRef(null)
  const [inquirySuccess, setInquirySuccess] = useState(false)
  const [inquiryForm, setInquiryForm] = useState({
    name: '',
    phone: '',
    occasion: 'Royal Wedding & Mandap',
    date: '',
    notes: '',
  })

  // GSAP + ScrollTrigger staggered section animations
  useEffect(() => {
    const pageEl = pageRef.current
    if (!pageEl) return undefined

    const mm = gsap.matchMedia()

    // All viewports (reduced-motion safe): contact section reveal
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        const contactCols = gsap.utils.toArray('[data-contact-reveal]', pageEl)
        if (contactCols.length) {
          gsap.from(contactCols, {
            y: 28,
            opacity: 0,
            duration: 0.8,
            stagger: 0.14,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: '#contact',
              start: 'top 78%',
              once: true,
              refreshPriority: 0,
            },
          })
        }
      }, pageRef)

      return () => ctx.revert()
    })

    return () => mm.revert()
  }, [])

  const handleInquirySubmit = (e) => {
    e.preventDefault()
    setInquirySuccess(true)
    setTimeout(() => {
      setInquirySuccess(false)
      setInquiryForm({
        name: '',
        phone: '',
        occasion: 'Royal Wedding & Mandap',
        date: '',
        notes: '',
      })
    }, 6000)
  }

  return (
    <div ref={pageRef} className="w-full bg-ivory text-charcoal overflow-x-clip">
      {/* =========================================================
          SECTION 1: CINEMATIC FULL-SCREEN VIDEO HERO
          ========================================================= */}
      <VideoHero />

      {/* =========================================================
          SECTION 2: ABOUT BRAHMA EVENTS (Story, Pillars & Heritage)
          ========================================================= */}
      <AboutShowcase />

      {/* =========================================================
          SECTION 3: CELEBRATION EXPERIENCES (Royal Weddings & Enterprise)
          ========================================================= */}
      <CelebrationExperiences />

      {/* =========================================================
          SECTION 4: DECORATION ARTISTRY
          ========================================================= */}
      <section
        id="artistry"
        className="py-20 sm:py-24 lg:py-28 bg-ivory text-charcoal relative overflow-hidden"
        style={{
          backgroundImage:
            'radial-gradient(ellipse 90% 60% at 50% 45%, rgba(255, 250, 240, 0.95) 0%, rgba(247, 242, 233, 1) 70%, rgba(241, 231, 214, 1) 100%)',
        }}
      >
        <Container size="wide">
          <SectionHeading
            eyebrow="Decoration"
            title="Decoration Artistry"
            subtitle="Immersive décor experiences that transform spaces into timeless celebrations."
            className="mb-6 lg:mb-8"
          />

          <ArtistryCarousel />
        </Container>
      </section>

      {/* =========================================================
          SECTION 5: THE BRAHMA CHRONICLE (Top Works Magazine Spread)
          ========================================================= */}
      <TopWorksChronicle />

      {/* =========================================================
          SECTION 6: SERVICES & RENTALS
          ========================================================= */}
      <EventServices />

      {/* =========================================================
          SECTION 7: THE LEGACY WALL (Interactive Archival Wall)
          ========================================================= */}
      <LegacyWall />

      {/* =========================================================
          SECTION 8: FINAL ENQUIRY & RESERVATION FORM
          ========================================================= */}
      <section id="contact" className="py-24 sm:py-32 bg-burgundy-900 text-ivory-100 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gold-500/5 blur-3xl pointer-events-none rounded-full" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-burgundy-950 blur-2xl pointer-events-none" />

        <Container className="relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Column: Direct Coordinates & WhatsApp CTA */}
            <div data-contact-reveal className="lg:col-span-5 flex flex-col justify-between space-y-8">
              <div>
                <div className="inline-flex items-center space-x-2 px-3 py-1 border border-gold-500/40 bg-burgundy-950/80 mb-6">
                  <Sparkles className="w-3.5 h-3.5 text-gold-400" />
                  <span className="font-royal text-[10px] uppercase tracking-royal text-gold-300">
                    Direct Concierge &bull; Rayagada
                  </span>
                </div>

                <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal leading-tight text-ivory-50 mb-6">
                  Begin Curating Your <br />
                  <span className="italic text-gold-400 font-light">Sacred Milestone</span>
                </h2>

                <p className="font-sans text-sm text-ivory-200/80 leading-relaxed font-light mb-8">
                  Due to our dedication to bespoke detail, we accept a selective number of weddings and galas each season.
                  Contact our master planners directly for preliminary dates and venue feasibility.
                </p>

                {/* Primary WhatsApp CTA */}
                <a
                  href={BRAND_INFO.socials.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center space-x-3 w-full sm:w-auto px-8 py-4 bg-emerald-700 hover:bg-emerald-800 text-white font-sans text-xs sm:text-sm font-semibold uppercase tracking-royal transition-all duration-300 border border-emerald-500/40 shadow-lg active:translate-y-px"
                >
                  <WhatsAppIcon className="w-5 h-5 fill-white" />
                  <span>Instant WhatsApp Enquiry</span>
                </a>
              </div>

              {/* Coordinates Box */}
              <div className="border border-gold-500/30 bg-burgundy-950/80 p-6 space-y-4">
                <h4 className="font-royal text-xs uppercase tracking-royal text-gold-400 font-semibold border-b border-gold-500/20 pb-2">
                  Headquarters &amp; Depot
                </h4>
                <div className="space-y-3 text-xs font-sans text-ivory-200/80">
                  <div className="flex items-start space-x-3">
                    <MapPin className="w-4 h-4 text-gold-500 shrink-0 mt-0.5" />
                    <span>{BRAND_INFO.location.address}</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Phone className="w-4 h-4 text-gold-500 shrink-0" />
                    <a href={`tel:${BRAND_INFO.contact.phone}`} className="hover:text-gold-300">
                      {BRAND_INFO.contact.phone}
                    </a>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Clock className="w-4 h-4 text-gold-500 shrink-0" />
                    <span>{BRAND_INFO.contact.hours}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Reservation Inquiry Form */}
            <div data-contact-reveal className="lg:col-span-7 bg-burgundy-950/90 border border-gold-500/40 p-8 sm:p-12 shadow-2xl relative">
              <div className="flex items-center justify-between mb-8 pb-4 border-b border-gold-500/20">
                <div>
                  <h3 className="font-serif text-2xl sm:text-3xl text-ivory-50">
                    Reservation Form
                  </h3>
                  <p className="font-sans text-xs text-gold-400/80 uppercase tracking-widest mt-1">
                    Direct Inquiry &bull; Priority Response Within 24 Hours
                  </p>
                </div>
                <Crown className="w-6 h-6 text-gold-500/60" />
              </div>

              {inquirySuccess ? (
                <div className="p-8 border border-gold-500/50 bg-burgundy-900/60 text-center">
                  <CheckCircle className="w-10 h-10 text-gold-400 mx-auto mb-3" />
                  <h4 className="font-serif text-2xl text-ivory-50 mb-2">Inquiry Transmitted</h4>
                  <p className="font-sans text-xs text-ivory-200/80 max-w-sm mx-auto leading-relaxed">
                    Thank you. The Brahma Events concierge in Rayagada has received your celebration brief and will contact you directly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleInquirySubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-[11px] font-royal uppercase tracking-royal text-gold-300 mb-2 font-semibold">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={inquiryForm.name}
                        onChange={(e) => setInquiryForm({ ...inquiryForm, name: e.target.value })}
                        placeholder="e.g. Sri / Smt"
                        className="w-full bg-burgundy-900/80 border border-gold-500/30 px-4 py-3 text-sm text-ivory-100 placeholder-ivory-300/40 focus:outline-none focus:border-gold-400"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-royal uppercase tracking-royal text-gold-300 mb-2 font-semibold">
                        Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        value={inquiryForm.phone}
                        onChange={(e) => setInquiryForm({ ...inquiryForm, phone: e.target.value })}
                        placeholder="+91"
                        className="w-full bg-burgundy-900/80 border border-gold-500/30 px-4 py-3 text-sm text-ivory-100 placeholder-ivory-300/40 focus:outline-none focus:border-gold-400"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-[11px] font-royal uppercase tracking-royal text-gold-300 mb-2 font-semibold">
                        Occasion Type
                      </label>
                      <select
                        value={inquiryForm.occasion}
                        onChange={(e) => setInquiryForm({ ...inquiryForm, occasion: e.target.value })}
                        className="w-full bg-burgundy-900/80 border border-gold-500/30 px-4 py-3 text-sm text-ivory-100 focus:outline-none focus:border-gold-400"
                      >
                        <option value="Royal Wedding & Mandap">Royal Wedding &amp; Mandap</option>
                        <option value="Engagement & Sangeet">Engagement &amp; Sangeet</option>
                        <option value="Milestone Anniversary / Birthday">Milestone Anniversary / Birthday</option>
                        <option value="Tent House & German Hanger Rental">Tent House &amp; German Hanger Rental</option>
                        <option value="Ganesh Puja Pandal Package">Ganesh Puja Pandal Package</option>
                        <option value="Other Thematic Celebration">Other Thematic Celebration</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[11px] font-royal uppercase tracking-royal text-gold-300 mb-2 font-semibold">
                        Expected Celebration Date
                      </label>
                      <input
                        type="date"
                        value={inquiryForm.date}
                        onChange={(e) => setInquiryForm({ ...inquiryForm, date: e.target.value })}
                        className="w-full bg-burgundy-900/80 border border-gold-500/30 px-4 py-3 text-sm text-ivory-100 focus:outline-none focus:border-gold-400"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-royal uppercase tracking-royal text-gold-300 mb-2 font-semibold">
                      Celebration Vision &amp; Estimated Gathering Size
                    </label>
                    <textarea
                      rows="4"
                      value={inquiryForm.notes}
                      onChange={(e) => setInquiryForm({ ...inquiryForm, notes: e.target.value })}
                      placeholder="Share your preferred venue in Rayagada/Odisha, estimated guest count, and design preferences..."
                      className="w-full bg-burgundy-900/80 border border-gold-500/30 px-4 py-3 text-sm text-ivory-100 placeholder-ivory-300/40 focus:outline-none focus:border-gold-400"
                    ></textarea>
                  </div>

                  <Button
                    type="submit"
                    variant="gold"
                    size="lg"
                    className="w-full text-center justify-center font-semibold"
                  >
                    Transmit Consultation Brief
                  </Button>
                </form>
              )}
            </div>
          </div>
        </Container>
      </section>
    </div>
  )
}
