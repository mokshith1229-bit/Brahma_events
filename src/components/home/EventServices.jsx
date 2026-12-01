import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  ArrowRight,
  Crown,
  Flower2,
  PartyPopper,
  Tent,
  MessageCircle,
} from 'lucide-react'
import Container from '../common/Container'
import SectionHeading from '../common/SectionHeading'
import BRAND_INFO from '../../config/brand'

import imgFloralDecor from '../../assets/images/experiences/01-royal-weddings.jpeg'
import imgTentRentals from '../../assets/images/experiences/06-anniversaries.jpeg'
import imgPartyPlanning from '../../assets/images/experiences/03-sangeet-evenings.jpeg'
import imgGaneshPuja from '../../assets/images/experiences/08-traditional-religious.jpeg'

gsap.registerPlugin(ScrollTrigger)

const EVENT_SERVICES = [
  {
    id: 'floral-decor',
    number: '01',
    eyebrow: 'Curated',
    title: 'Event & Floral Decor',
    description:
      'Complete spatial transformation featuring custom Mandaps, fresh botanical installations, grand stage scenography, and ambient venue lighting.',
    features: [
      'Fresh flower arches & varmala',
      'Crystal chandeliers & fairy lights',
      'Custom royal sofa & backdrop staging',
    ],
    icon: Flower2,
    image: imgFloralDecor,
    objectPosition: 'object-center',
    tagline: 'Spatial Scenography • Rayagada Atelier',
  },
  {
    id: 'tent-rentals',
    number: '02',
    eyebrow: 'Infrastructure',
    title: 'Tent House & Rentals',
    description:
      'Massive in-house rental repository in Rayagada: German hanger waterproof tents, royal shamianas, banquet furniture, and air cooling units.',
    features: [
      'Heavy-duty German hanger structures',
      'Luxury Chiavari & banquet chairs',
      'Carpet runners, misty fans & generators',
    ],
    icon: Tent,
    image: imgTentRentals,
    objectPosition: 'object-center',
    tagline: 'In-House Inventory • Large-Scale Readiness',
  },
  {
    id: 'party-planning',
    number: '03',
    eyebrow: 'Coordination',
    title: 'Turnkey Party Planning',
    description:
      'End-to-end guest logistics, VIP hospitality, sound & DJ console management, catering layout, and day-of timing choreography.',
    features: [
      'Guest welcome & traditional aarti',
      'Sound systems & live performers',
      'Dedicated day-of production managers',
    ],
    icon: PartyPopper,
    image: imgPartyPlanning,
    objectPosition: 'object-center',
    tagline: 'Choreographed Execution • Seamless Flow',
  },
  {
    id: 'ganesh-puja',
    number: '04',
    eyebrow: 'Heritage Special',
    title: 'Ganesh Puja Packages',
    description:
      "Rayagada's celebrated hallmark: monumental temple-replica pandals, theatrical idol lighting, safety barricades, and public celebration management.",
    features: [
      'Replicas of historic Indian temples',
      'Kinetic lighting & holy sanctum setup',
      'Complete civic sound & tent structure',
    ],
    icon: Crown,
    image: imgGaneshPuja,
    objectPosition: 'object-top',
    tagline: 'Civic & Sacred Pandals • Signature Legacy',
  },
]

export default function EventServices() {
  const [activeIndex, setActiveIndex] = useState(0)

  const sectionRef = useRef(null)
  const gridRef = useRef(null)
  const listRef = useRef(null)
  const visualPinRef = useRef(null)
  const progressBarRef = useRef(null)

  useEffect(() => {
    const sectionEl = sectionRef.current
    if (!sectionEl) return undefined

    const mm = gsap.matchMedia()

    // Desktop: pin the visual frame alongside the scrolling service chapters + track active index
    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        const gridEl = gridRef.current
        const listEl = listRef.current
        const pinEl = visualPinRef.current

        if (gridEl && listEl && pinEl) {
          ScrollTrigger.create({
            trigger: gridEl,
            start: 'top 115px',
            end: () => `+=${Math.max(0, listEl.offsetHeight - pinEl.offsetHeight)}`,
            pin: pinEl,
            pinSpacing: false,
            anticipatePin: 1,
            refreshPriority: 1,
            invalidateOnRefresh: true,
          })
        }

        if (progressBarRef.current && listEl) {
          gsap.fromTo(
            progressBarRef.current,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: listEl,
                start: 'top 45%',
                end: 'bottom 65%',
                scrub: 0.4,
                refreshPriority: 1,
                invalidateOnRefresh: true,
              },
            }
          )
        }

        const chapters = gsap.utils.toArray('[data-service-chapter]', sectionEl)
        chapters.forEach((chapter, idx) => {
          ScrollTrigger.create({
            trigger: chapter,
            start: 'top 52%',
            end: 'bottom 48%',
            refreshPriority: 1,
            onEnter: () => setActiveIndex(idx),
            onEnterBack: () => setActiveIndex(idx),
          })
        })
      }, sectionRef)

      return () => ctx.revert()
    })

    // All screens: smooth staggered reveal + scrubbed image parallax
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        const chapters = gsap.utils.toArray('[data-service-chapter]', sectionEl)
        chapters.forEach((chapter, idx) => {
          gsap.from(chapter, {
            y: 36,
            opacity: 0,
            duration: 0.8,
            delay: idx * 0.06,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: chapter,
              start: 'top 84%',
              once: true,
              refreshPriority: 1,
            },
          })

          const lineEl = chapter.querySelector('[data-service-rule]')
          if (lineEl) {
            gsap.fromTo(
              lineEl,
              { scaleX: 0 },
              {
                scaleX: 1,
                duration: 0.85,
                ease: 'power2.out',
                transformOrigin: 'left center',
                scrollTrigger: {
                  trigger: chapter,
                  start: 'top 82%',
                  once: true,
                  refreshPriority: 1,
                },
              }
            )
          }
        })

        const parallaxImgs = gsap.utils.toArray('[data-service-parallax]', sectionEl)
        parallaxImgs.forEach((img) => {
          gsap.fromTo(
            img,
            { yPercent: -4, scale: 1.08 },
            {
              yPercent: 4,
              scale: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: img,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.85,
                refreshPriority: 1,
                invalidateOnRefresh: true,
              },
            }
          )
        })
      }, sectionRef)

      return () => ctx.revert()
    })

    return () => mm.revert()
  }, [])

  const activeService = EVENT_SERVICES[activeIndex] || EVENT_SERVICES[0]
  const ActiveIcon = activeService.icon

  return (
    <section
      ref={sectionRef}
      id="rentals"
      className="py-16 sm:py-24 bg-[#F7F2E9] text-[#241A19] relative overflow-x-clip border-t border-[#C5A36B]/25"
      style={{
        backgroundImage:
          'radial-gradient(ellipse 85% 55% at 50% 0%, #FCF8F1 0%, #F7F2E9 65%, #EFE4D2 100%)',
      }}
    >
      <Container>
        <SectionHeading
          eyebrow="Turnkey Capabilities"
          title="Comprehensive Event Services"
          subtitle="From individual tent house inventory to monumental Ganesh Puja pandals and complete wedding planning."
          className="!mb-8 lg:!mb-10"
        />

        {/* 12-Column Interactive Pinned Split Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
        >
          {/* Left Sticky Architectural Visual Showcase (Desktop) */}
          <div ref={visualPinRef} className="hidden lg:block lg:col-span-5">
            <div className="relative p-3 bg-[#FCF9F2] border border-[#C5A36B]/45 shadow-[0_28px_68px_rgba(36,26,25,0.14)]">
              <div className="relative aspect-[4/4.7] overflow-hidden bg-[#241A19]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeService.id}
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-0"
                  >
                    <img
                      src={activeService.image}
                      alt={activeService.title}
                      className={`w-full h-full object-cover ${activeService.objectPosition}`}
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1A080D]/85 via-transparent to-black/15" />
                  </motion.div>
                </AnimatePresence>

                {/* Subtle Floating Index Pill */}
                <div className="absolute top-5 left-5 z-10 inline-flex items-center gap-2.5 px-3.5 py-1.5 bg-[#1A080D]/80 backdrop-blur-md border border-[#C5A36B]/45 text-[#F7F2E9]">
                  <ActiveIcon className="w-3.5 h-3.5 text-[#C5A36B]" />
                  <span className="font-sans text-[10px] uppercase tracking-[0.22em]">
                    {activeService.number} &bull; {activeService.eyebrow}
                  </span>
                </div>

                {/* Bottom Atmospheric Caption */}
                <div className="absolute bottom-6 inset-x-6 z-10 text-[#F7F2E9]">
                  <p className="font-sans text-[10px] uppercase tracking-[0.24em] text-[#C5A36B] mb-1.5">
                    {activeService.tagline}
                  </p>
                  <h4 className="font-serif text-3xl text-[#FBF9F4] font-normal leading-tight">
                    {activeService.title}
                  </h4>
                </div>
              </div>

              {/* Frame Footer Plate */}
              <div className="pt-3 px-2 flex items-center justify-between text-[10px] font-sans uppercase tracking-[0.24em] text-[#421724]/80">
                <span>Brahma Capabilities</span>
                <span className="text-[#8C6F3D] font-semibold">
                  {activeService.number} / 0{EVENT_SERVICES.length}
                </span>
              </div>
            </div>
          </div>

          {/* Right Scrolling Service Chapters with Vertical Gold Progress Spine */}
          <div ref={listRef} className="lg:col-span-7 relative lg:pl-10">
            {/* Desktop Continuous Track + GSAP Animated Gold Fill */}
            <div
              aria-hidden="true"
              className="hidden lg:block absolute left-0 top-3 bottom-3 w-px bg-[#C5A36B]/25"
            >
              <div
                ref={progressBarRef}
                className="w-full h-full bg-gradient-to-b from-[#C5A36B] via-[#35151F] to-[#C5A36B] origin-top"
              />
            </div>

            <div className="space-y-6 sm:space-y-7 lg:space-y-8">
              {EVENT_SERVICES.map((service, index) => {
                const Icon = service.icon
                const isActive = index === activeIndex

                return (
                  <article
                    key={service.id}
                    data-service-chapter
                    data-service-id={service.id}
                    onMouseEnter={() => setActiveIndex(index)}
                    onClick={() => setActiveIndex(index)}
                    className={`group relative transition-all duration-500 border p-6 sm:p-8 lg:p-9 cursor-pointer ${
                      isActive
                        ? 'bg-[#FCF9F2] border-[#C5A36B]/70 shadow-[0_22px_50px_rgba(53,21,31,0.09)]'
                        : 'bg-[#FAF6ED]/65 border-[#C5A36B]/25 hover:bg-[#FCF9F2] hover:border-[#C5A36B]/55'
                    }`}
                  >
                    {/* Desktop Active Spine Dot */}
                    <span
                      aria-hidden="true"
                      className={`hidden lg:block absolute -left-[45px] top-11 w-2.5 h-2.5 rotate-45 border transition-all duration-300 ${
                        isActive
                          ? 'bg-[#35151F] border-[#C5A36B] scale-125 shadow-[0_0_10px_rgba(197,163,107,0.7)]'
                          : 'bg-[#F7F2E9] border-[#C5A36B]/60'
                      }`}
                    />

                    {/* Mobile / Tablet Inline Visual Image */}
                    <div className="lg:hidden relative aspect-[16/10] overflow-hidden mb-6 bg-[#241A19] border border-[#C5A36B]/25">
                      <img
                        data-service-parallax
                        src={service.image}
                        alt={service.title}
                        loading="lazy"
                        className={`w-full h-full object-cover ${service.objectPosition}`}
                      />
                    </div>

                    {/* Header Row: Medallion Icon + Number/Eyebrow + Title */}
                    <div className="flex items-start justify-between gap-4 mb-5">
                      <div className="flex items-center gap-4">
                        <div
                          className={`w-12 h-12 flex items-center justify-center border transition-all duration-300 shrink-0 ${
                            isActive
                              ? 'bg-[#35151F] border-[#C5A36B] text-[#E2C995]'
                              : 'bg-[#F4ECDE] border-[#C5A36B]/45 text-[#35151F] group-hover:bg-[#35151F] group-hover:text-[#E2C995]'
                          }`}
                        >
                          <Icon className="w-5 h-5" />
                        </div>

                        <div>
                          <span className="font-sans text-[11px] uppercase tracking-[0.22em] text-[#8C6F3D] font-semibold block mb-1">
                            {service.number} / {service.eyebrow}
                          </span>
                          <h3 className="font-serif text-2xl sm:text-3xl text-[#35151F] font-normal leading-tight">
                            {service.title}
                          </h3>
                        </div>
                      </div>

                      <span className="hidden sm:inline font-serif text-4xl text-[#C5A36B]/45 font-light leading-none select-none">
                        {service.number}
                      </span>
                    </div>

                    {/* Animated Thin Gold Rule */}
                    <div
                      data-service-rule
                      className="h-px w-full bg-gradient-to-r from-[#C5A36B]/60 via-[#C5A36B]/25 to-transparent mb-5"
                    />

                    {/* Description */}
                    <p className="font-sans text-xs sm:text-sm text-[#241A19]/80 leading-[1.8] font-light mb-6">
                      {service.description}
                    </p>

                    {/* Deliverables Strip */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
                      {service.features.map((feat) => (
                        <div
                          key={feat}
                          className="flex items-start gap-2 font-sans text-[11px] text-[#362928]/85 leading-snug"
                        >
                          <span className="text-[#C5A36B] mt-0.5 shrink-0">&#10022;</span>
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>

                    {/* Footer Action Links */}
                    <div className="pt-4 border-t border-[#C5A36B]/20 flex flex-wrap items-center justify-between gap-3">
                      <a
                        href={`https://wa.me/${BRAND_INFO.contact.whatsapp}?text=${encodeURIComponent(
                          `Namaste Brahma Events, I would like to enquire about your "${service.title}" service.`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-2 font-sans text-[11px] uppercase tracking-[0.2em] text-[#35151F] hover:text-[#8C6F3D] font-semibold transition-colors"
                      >
                        <MessageCircle className="w-3.5 h-3.5 text-[#C5A36B]" />
                        <span>Enquire on WhatsApp</span>
                      </a>

                      <a
                        href="#contact"
                        onClick={(e) => {
                          e.stopPropagation()
                          e.preventDefault()
                          const el = document.querySelector('#contact')
                          if (el) {
                            if (window.__lenis) {
                              window.__lenis.scrollTo(el, { offset: -80, duration: 1.1 })
                            } else {
                              el.scrollIntoView({ behavior: 'smooth' })
                            }
                          }
                        }}
                        className="inline-flex items-center gap-2 font-sans text-[11px] uppercase tracking-[0.2em] text-[#421724] hover:text-[#35151F] font-medium group/link"
                      >
                        <span>Book Service</span>
                        <ArrowRight className="w-3.5 h-3.5 text-[#C5A36B] transition-transform duration-300 group-hover/link:translate-x-1" />
                      </a>
                    </div>
                  </article>
                )
              })}
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
