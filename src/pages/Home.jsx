import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Crown,
  Sparkles,
  Phone,
  MapPin,
  Clock,
  CheckCircle,
  Eye,
  X,
  Layers,
  Flower2,
  Tent,
  PartyPopper,
} from 'lucide-react'
import Container from '../components/common/Container'
import SectionHeading from '../components/common/SectionHeading'
import Button from '../components/common/Button'
import VideoHero from '../components/home/VideoHero'
import LegacyWall from '../components/home/LegacyWall'
import CelebrationExperiences from '../components/home/CelebrationExperiences'
import AboutShowcase from '../components/about/AboutShowcase'
import BRAND_INFO from '../config/brand'
import IMAGES from '../config/images'

// Custom WhatsApp SVG Icon
function WhatsAppIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm5.79 14.04c-.24.67-1.39 1.29-1.93 1.37-.5.08-1.14.12-3.69-.93-2.18-.89-3.58-3.11-3.69-3.26-.11-.15-.89-1.18-.89-2.25s.56-1.6 1.01-2.06c.15-.15.34-.23.53-.23.13 0 .26 0 .37.01.32.01.48.03.69.53.26.63.89 2.18.97 2.34.08.16.13.35.03.55-.1.2-.15.33-.3.51-.15.18-.32.4-.46.54-.15.15-.31.32-.13.63.18.31.8 1.32 1.72 2.14 1.18 1.05 2.18 1.38 2.49 1.53.31.16.49.13.67-.08.18-.21.77-.9 1.01-1.21.24-.31.48-.26.8-.14.32.12 2.03.96 2.38 1.13.35.17.58.26.67.41.09.15.09.87-.15 1.54z" />
    </svg>
  )
}

export default function Home() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [selectedImage, setSelectedImage] = useState(null)
  const [inquirySuccess, setInquirySuccess] = useState(false)
  const [inquiryForm, setInquiryForm] = useState({
    name: '',
    phone: '',
    occasion: 'Royal Wedding & Mandap',
    date: '',
    notes: '',
  })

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

  // Filtered gallery items
  const galleryItems =
    activeCategory === 'all'
      ? IMAGES.gallery
      : IMAGES.gallery.filter((item) => item.category === activeCategory)

  return (
    <div className="w-full bg-ivory text-charcoal overflow-x-hidden">
      {/* =========================================================
          SECTION 1: CINEMATIC FULL-SCREEN VIDEO HERO
          ========================================================= */}
      <VideoHero />

      {/* =========================================================
          SECTION 2: THE LEGACY WALL (Interactive Archival Wall)
          ========================================================= */}
      <LegacyWall />

      {/* =========================================================
          SECTION 3: CELEBRATION EXPERIENCES (Royal Weddings & Enterprise)
          ========================================================= */}
      <CelebrationExperiences />

      {/* =========================================================
          SECTION 4: DECORATION ARTISTRY
          ========================================================= */}
      <section id="artistry" className="py-24 sm:py-32 bg-ivory text-charcoal relative">
        <Container>
          <SectionHeading
            eyebrow="Artisanal Mastery"
            title="Decoration Artistry"
            subtitle="The master craftsmanship behind our monumental physical structures, rare botanicals, and atmospheric illumination."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mt-12">
            {/* 1. Floral Artistry */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="border border-gold-500/30 bg-ivory-50 p-6 flex flex-col justify-between group hover:border-gold-500/70 transition-all duration-300"
            >
              <div>
                <div className="aspect-[4/3] overflow-hidden mb-5 border border-gold-500/20">
                  <img
                    src={IMAGES.artistry.floral.src}
                    alt={IMAGES.artistry.floral.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="flex items-center space-x-2 text-gold-600 mb-2">
                  <Flower2 className="w-4 h-4" />
                  <span className="font-royal text-[10px] uppercase tracking-royal font-semibold">Botanicals</span>
                </div>
                <h4 className="font-serif text-xl text-burgundy-900 mb-2 font-medium">
                  {IMAGES.artistry.floral.title}
                </h4>
                <p className="font-sans text-xs text-charcoal-700 leading-relaxed font-light">
                  {IMAGES.artistry.floral.desc}
                </p>
              </div>
              <div className="h-px w-full bg-gold-500/20 mt-6" />
            </motion.div>

            {/* 2. Palace Mandaps */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="border border-gold-500/30 bg-ivory-50 p-6 flex flex-col justify-between group hover:border-gold-500/70 transition-all duration-300"
            >
              <div>
                <div className="aspect-[4/3] overflow-hidden mb-5 border border-gold-500/20">
                  <img
                    src={IMAGES.artistry.mandap.src}
                    alt={IMAGES.artistry.mandap.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="flex items-center space-x-2 text-gold-600 mb-2">
                  <Crown className="w-4 h-4" />
                  <span className="font-royal text-[10px] uppercase tracking-royal font-semibold">Architecture</span>
                </div>
                <h4 className="font-serif text-xl text-burgundy-900 mb-2 font-medium">
                  {IMAGES.artistry.mandap.title}
                </h4>
                <p className="font-sans text-xs text-charcoal-700 leading-relaxed font-light">
                  {IMAGES.artistry.mandap.desc}
                </p>
              </div>
              <div className="h-px w-full bg-gold-500/20 mt-6" />
            </motion.div>

            {/* 3. Stage & Scenography */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="border border-gold-500/30 bg-ivory-50 p-6 flex flex-col justify-between group hover:border-gold-500/70 transition-all duration-300"
            >
              <div>
                <div className="aspect-[4/3] overflow-hidden mb-5 border border-gold-500/20">
                  <img
                    src={IMAGES.artistry.stage.src}
                    alt={IMAGES.artistry.stage.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="flex items-center space-x-2 text-gold-600 mb-2">
                  <Layers className="w-4 h-4" />
                  <span className="font-royal text-[10px] uppercase tracking-royal font-semibold">Production</span>
                </div>
                <h4 className="font-serif text-xl text-burgundy-900 mb-2 font-medium">
                  {IMAGES.artistry.stage.title}
                </h4>
                <p className="font-sans text-xs text-charcoal-700 leading-relaxed font-light">
                  {IMAGES.artistry.stage.desc}
                </p>
              </div>
              <div className="h-px w-full bg-gold-500/20 mt-6" />
            </motion.div>

            {/* 4. Atmospheric Lighting */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="border border-gold-500/30 bg-ivory-50 p-6 flex flex-col justify-between group hover:border-gold-500/70 transition-all duration-300"
            >
              <div>
                <div className="aspect-[4/3] overflow-hidden mb-5 border border-gold-500/20">
                  <img
                    src={IMAGES.artistry.lighting.src}
                    alt={IMAGES.artistry.lighting.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="flex items-center space-x-2 text-gold-600 mb-2">
                  <Sparkles className="w-4 h-4" />
                  <span className="font-royal text-[10px] uppercase tracking-royal font-semibold">Lighting</span>
                </div>
                <h4 className="font-serif text-xl text-burgundy-900 mb-2 font-medium">
                  {IMAGES.artistry.lighting.title}
                </h4>
                <p className="font-sans text-xs text-charcoal-700 leading-relaxed font-light">
                  {IMAGES.artistry.lighting.desc}
                </p>
              </div>
              <div className="h-px w-full bg-gold-500/20 mt-6" />
            </motion.div>
          </div>
        </Container>
      </section>

      {/* =========================================================
          SECTION 5: SELECTED CELEBRATIONS (Gallery & Lightbox)
          ========================================================= */}
      <section id="gallery" className="py-24 sm:py-32 bg-burgundy-950 text-ivory-100 relative">
        <Container>
          <SectionHeading
            light={true}
            eyebrow="The Archives"
            title="Selected Celebrations"
            subtitle="An intimate photographic chronicle of ceremonies orchestrated across Rayagada, Koraput, and southern Odisha."
          />

          {/* Filter Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4 mb-12">
            {[
              { id: 'all', label: 'All Curations' },
              { id: 'weddings', label: 'Royal Weddings' },
              { id: 'sangeet', label: 'Sangeet & Stage' },
              { id: 'decor', label: 'Floral & Decor' },
              { id: 'festivals', label: 'Ganesh Puja Pandals' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveCategory(tab.id)}
                className={`font-sans text-xs uppercase tracking-royal px-5 py-2.5 transition-all duration-300 border ${
                  activeCategory === tab.id
                    ? 'border-gold-400 bg-gold-500/20 text-gold-300 font-medium shadow-sm'
                    : 'border-gold-500/20 text-ivory-200/70 hover:border-gold-500/50 hover:text-ivory-100'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Image Grid with Interactive Hover */}
          <motion.div layout className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <AnimatePresence>
              {galleryItems.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  className={`group relative overflow-hidden border border-gold-500/30 cursor-pointer aspect-[4/3] bg-burgundy-900 ${
                    item.span || ''
                  }`}
                  onClick={() => setSelectedImage(item)}
                >
                  <img
                    src={item.src}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-burgundy-950 via-burgundy-950/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

                  {/* Caption & hover icon */}
                  <div className="absolute inset-0 p-6 flex flex-col justify-between z-10">
                    <div className="self-end opacity-0 group-hover:opacity-100 transition-opacity">
                      <span className="w-8 h-8 rounded-none border border-gold-400 bg-burgundy-950/80 flex items-center justify-center text-gold-300">
                        <Eye className="w-4 h-4" />
                      </span>
                    </div>
                    <div>
                      <span className="font-royal text-[9px] uppercase tracking-royal text-gold-400 block mb-1">
                        {item.subtitle}
                      </span>
                      <h4 className="font-serif text-xl sm:text-2xl text-ivory-50 font-normal">
                        {item.title}
                      </h4>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Note */}
          <div className="text-center mt-12 pt-6 border-t border-gold-500/20">
            <span className="font-royal text-[11px] uppercase tracking-royal text-gold-400/80 block">
              Direct In-House Lookbook &bull; Archival Photography Available on Request
            </span>
          </div>
        </Container>

        {/* Modal / Lightbox */}
        <AnimatePresence>
          {selectedImage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 sm:p-8 backdrop-blur-md"
              onClick={() => setSelectedImage(null)}
            >
              <div
                className="relative max-w-4xl w-full bg-burgundy-950 border border-gold-500/60 p-4 sm:p-6"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  type="button"
                  onClick={() => setSelectedImage(null)}
                  className="absolute top-4 right-4 p-2 text-gold-300 hover:text-white"
                  aria-label="Close image lightbox"
                >
                  <X className="w-6 h-6" />
                </button>
                <div className="aspect-[16/10] overflow-hidden mb-4 border border-gold-500/30">
                  <img
                    src={selectedImage.src}
                    alt={selectedImage.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between">
                  <div>
                    <h3 className="font-serif text-2xl text-ivory-50 mb-1">{selectedImage.title}</h3>
                    <p className="font-sans text-xs text-gold-400 uppercase tracking-widest">{selectedImage.subtitle}</p>
                  </div>
                  <Button
                    href="#contact"
                    onClick={() => {
                      setSelectedImage(null)
                      const el = document.querySelector('#contact')
                      if (el) el.scrollIntoView({ behavior: 'smooth' })
                    }}
                    variant="gold"
                    size="sm"
                    className="mt-4 sm:mt-0"
                  >
                    Inquire Similar Design
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* =========================================================
          SECTION 6: SERVICES & RENTALS
          ========================================================= */}
      <section id="rentals" className="py-24 sm:py-32 bg-ivory text-charcoal relative">
        <Container>
          <SectionHeading
            eyebrow="Turnkey Capabilities"
            title="Comprehensive Event Services"
            subtitle="From individual tent house inventory to monumental Ganesh Puja pandals and complete wedding planning."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
            {/* Service 1 */}
            <div className="border border-gold-500/30 bg-ivory-50 p-8 flex flex-col justify-between hover:border-gold-500/70 transition-all duration-300 shadow-sm">
              <div>
                <div className="w-12 h-12 border border-gold-500/50 bg-burgundy-900 text-gold-300 flex items-center justify-center mb-6">
                  <Flower2 className="w-6 h-6" />
                </div>
                <span className="font-serif text-gold-700 italic text-sm mb-1 block">01 / Curated</span>
                <h4 className="font-serif text-2xl text-burgundy-900 mb-3 font-normal">
                  Event &amp; Floral Decor
                </h4>
                <p className="font-sans text-xs text-charcoal-700 leading-relaxed font-light mb-6">
                  Complete spatial transformation featuring custom Mandaps, fresh botanical installations, grand stage scenography, and ambient venue lighting.
                </p>
              </div>
              <ul className="text-[11px] font-sans text-charcoal-600 space-y-1.5 border-t border-gold-500/20 pt-4">
                <li>&bull; Fresh flower arches &amp; varmala</li>
                <li>&bull; Crystal chandeliers &amp; fairy lights</li>
                <li>&bull; Custom royal sofa &amp; backdrop staging</li>
              </ul>
            </div>

            {/* Service 2 */}
            <div className="border border-gold-500/30 bg-ivory-50 p-8 flex flex-col justify-between hover:border-gold-500/70 transition-all duration-300 shadow-sm">
              <div>
                <div className="w-12 h-12 border border-gold-500/50 bg-burgundy-900 text-gold-300 flex items-center justify-center mb-6">
                  <Tent className="w-6 h-6" />
                </div>
                <span className="font-serif text-gold-700 italic text-sm mb-1 block">02 / Infrastructure</span>
                <h4 className="font-serif text-2xl text-burgundy-900 mb-3 font-normal">
                  Tent House &amp; Rentals
                </h4>
                <p className="font-sans text-xs text-charcoal-700 leading-relaxed font-light mb-6">
                  Massive in-house rental repository in Rayagada: German hanger waterproof tents, royal shamianas, banquet furniture, and air cooling units.
                </p>
              </div>
              <ul className="text-[11px] font-sans text-charcoal-600 space-y-1.5 border-t border-gold-500/20 pt-4">
                <li>&bull; Heavy-duty German hanger structures</li>
                <li>&bull; Luxury Chiavari &amp; banquet chairs</li>
                <li>&bull; Carpet runners, misty fans &amp; generators</li>
              </ul>
            </div>

            {/* Service 3 */}
            <div className="border border-gold-500/30 bg-ivory-50 p-8 flex flex-col justify-between hover:border-gold-500/70 transition-all duration-300 shadow-sm">
              <div>
                <div className="w-12 h-12 border border-gold-500/50 bg-burgundy-900 text-gold-300 flex items-center justify-center mb-6">
                  <PartyPopper className="w-6 h-6" />
                </div>
                <span className="font-serif text-gold-700 italic text-sm mb-1 block">03 / Coordination</span>
                <h4 className="font-serif text-2xl text-burgundy-900 mb-3 font-normal">
                  Turnkey Party Planning
                </h4>
                <p className="font-sans text-xs text-charcoal-700 leading-relaxed font-light mb-6">
                  End-to-end guest logistics, VIP hospitality, sound &amp; DJ console management, catering layout, and day-of timing choreography.
                </p>
              </div>
              <ul className="text-[11px] font-sans text-charcoal-600 space-y-1.5 border-t border-gold-500/20 pt-4">
                <li>&bull; Guest welcome &amp; traditional aarti</li>
                <li>&bull; Sound systems &amp; live performers</li>
                <li>&bull; Dedicated day-of production managers</li>
              </ul>
            </div>

            {/* Service 4 */}
            <div className="border border-gold-500/30 bg-ivory-50 p-8 flex flex-col justify-between hover:border-gold-500/70 transition-all duration-300 shadow-sm">
              <div>
                <div className="w-12 h-12 border border-gold-500/50 bg-burgundy-900 text-gold-300 flex items-center justify-center mb-6">
                  <Crown className="w-6 h-6" />
                </div>
                <span className="font-serif text-gold-700 italic text-sm mb-1 block">04 / Heritage Special</span>
                <h4 className="font-serif text-2xl text-burgundy-900 mb-3 font-normal">
                  Ganesh Puja Packages
                </h4>
                <p className="font-sans text-xs text-charcoal-700 leading-relaxed font-light mb-6">
                  Rayagada&apos;s celebrated hallmark: monumental temple-replica pandals, theatrical idol lighting, safety barricades, and public celebration management.
                </p>
              </div>
              <ul className="text-[11px] font-sans text-charcoal-600 space-y-1.5 border-t border-gold-500/20 pt-4">
                <li>&bull; Replicas of historic Indian temples</li>
                <li>&bull; Kinetic lighting &amp; holy sanctum setup</li>
                <li>&bull; Complete civic sound &amp; tent structure</li>
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* =========================================================
          SECTION 6.5: ABOUT BRAHMA EVENTS (Story, Pillars & Heritage)
          ========================================================= */}
      <AboutShowcase />

      {/* =========================================================
          SECTION 7: FINAL ENQUIRY (Burgundy Background & WhatsApp)
          ========================================================= */}
      <section id="contact" className="py-24 sm:py-32 bg-burgundy-900 text-ivory-100 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gold-500/5 blur-3xl pointer-events-none rounded-full" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-burgundy-950 blur-2xl pointer-events-none" />

        <Container className="relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Column: Direct Coordinates & WhatsApp CTA */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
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
            <div className="lg:col-span-7 bg-burgundy-950/90 border border-gold-500/40 p-8 sm:p-12 shadow-2xl relative">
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
