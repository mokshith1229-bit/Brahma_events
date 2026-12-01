import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import Container from '../common/Container'
import BRAND_INFO from '../../config/brand'

gsap.registerPlugin(ScrollTrigger)

import imgStoryMain from '../../assets/images/legacy/exhibit-01-royal-stage.jpg'
import imgStoryAccent from '../../assets/images/legacy/exhibit-05-pichwai-mandap.jpg'
import imgPillar01 from '../../assets/images/experiences/01-royal-weddings.jpeg'
import imgPillar02 from '../../assets/images/experiences/02-engagements.jpeg'
import imgPillar03 from '../../assets/images/experiences/03-sangeet-evenings.jpeg'
import imgPillar04 from '../../assets/images/legacy/exhibit-02-marigold-sanctum.jpg'

const WHAT_WE_BRING = [
  {
    number: '01',
    title: 'Event Management',
    description:
      'Planning and coordinating weddings, engagements, birthdays, anniversaries, social celebrations and corporate events.',
    image: imgPillar01,
    alt: 'Event management by Brahma Events',
  },
  {
    number: '02',
    title: 'Creative Decoration & Floral Artistry',
    description:
      'Designing wedding stages, floral arrangements, themed backdrops, mandaps and distinctive event environments.',
    image: imgPillar02,
    alt: 'Creative floral backdrop and decoration by Brahma Events',
  },
  {
    number: '03',
    title: 'Tent House & Equipment Rentals',
    description:
      'Providing tents, lighting equipment and event decoration essentials for functions of different scales.',
    image: imgPillar03,
    alt: 'Event lighting and structural setup by Brahma Traders & Events',
  },
  {
    number: '04',
    title: 'Religious & Community Celebrations',
    description:
      'Supporting traditional ceremonies, religious festivals, public gatherings and community events.',
    image: imgPillar04,
    alt: 'Religious and traditional sanctum decoration by Sri Sai Decorators',
  },
]

const DIVISIONS = ['Brahma Events', 'Brahma Traders & Events', 'Sri Sai Decorators']

export default function AboutShowcase({ standalone = false }) {
  const aboutRef = useRef(null)
  const storyGridRef = useRef(null)
  const storyLeftRef = useRef(null)
  const storyPinRef = useRef(null)

  useEffect(() => {
    const aboutEl = aboutRef.current
    if (!aboutEl) return undefined

    const mm = gsap.matchMedia()

    // Desktop: Pinned photography composition alongside scrolling editorial story
    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        const gridEl = storyGridRef.current
        const leftEl = storyLeftRef.current
        const pinEl = storyPinRef.current

        if (gridEl && leftEl && pinEl) {
          ScrollTrigger.create({
            trigger: gridEl,
            start: 'top 110px',
            end: () => `+=${Math.max(0, leftEl.offsetHeight - pinEl.offsetHeight)}`,
            pin: pinEl,
            pinSpacing: false,
            anticipatePin: 1,
            refreshPriority: 1,
            invalidateOnRefresh: true,
          })
        }
      }, aboutRef)

      return () => ctx.revert()
    })

    // All screens: scrubbed image scaling + staggered pillar reveals
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        const aboutImgs = gsap.utils.toArray('[data-about-img]', aboutEl)
        aboutImgs.forEach((img) => {
          gsap.fromTo(
            img,
            { scale: 1.09, yPercent: -3 },
            {
              scale: 1,
              yPercent: 3,
              ease: 'none',
              scrollTrigger: {
                trigger: img,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.75,
                refreshPriority: 1,
                invalidateOnRefresh: true,
              },
            }
          )
        })
      }, aboutRef)

      return () => ctx.revert()
    })

    return () => mm.revert()
  }, [])

  return (
    <section
      ref={aboutRef}
      id="about"
      className="overflow-x-clip relative"
    >
      {/* =========================================================
          PART A: EDITORIAL STORY & PHILOSOPHY (Royal Burgundy)
          ========================================================= */}
      <div
        className={`bg-[#35151F] text-[#F7F2E9] ${
          standalone ? 'pt-36 sm:pt-40 pb-24 sm:pb-32' : 'py-24 sm:py-32'
        } relative border-t border-[#C5A36B]/25`}
      >
        <Container>
          {/* Editorial Intro Header */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl mb-16 sm:mb-24"
          >
            <span className="font-sans text-[11px] uppercase tracking-[0.28em] text-[#C5A36B] font-semibold block mb-4">
              Crafting Celebrations. Creating Memories.
            </span>

            <h2 className="font-serif text-4xl sm:text-5xl lg:text-[3.75rem] font-normal text-[#F7F2E9] leading-[1.08] tracking-tight">
              Every Celebration Has a Story. We Bring It to Life.
            </h2>

            <div className="h-px w-24 bg-[#C5A36B] mt-7" />
          </motion.div>

          {/* 12-Column Asymmetric Story Spread */}
          <div ref={storyGridRef} className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Column: Narrative & Operating Divisions */}
            <motion.div
              ref={storyLeftRef}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 space-y-6 font-sans text-sm sm:text-[15px] text-[#F7F2E9]/85 font-light leading-[1.85]"
            >
              <p>
                Established in <strong className="font-medium text-[#C5A36B]">February 2012</strong> in{' '}
                <strong className="font-medium text-[#F7F2E9]">Rayagada, Odisha</strong>, Brahma Events is a
                full-service event management, decoration and tent-house company dedicated to making
                every occasion special.
              </p>

              <p>
                From beautiful wedding celebrations and elegant floral arrangements to large-scale
                public gatherings, religious festivities and corporate events, we bring creativity,
                craftsmanship and thoughtful execution together under one roof.
              </p>

              <p>
                Operating through{' '}
                <strong className="font-medium text-[#F7F2E9]">Brahma Events</strong>,{' '}
                <strong className="font-medium text-[#F7F2E9]">Brahma Traders &amp; Events</strong> and{' '}
                <strong className="font-medium text-[#F7F2E9]">Sri Sai Decorators</strong>, our work
                brings together event planning, decorative artistry, tent infrastructure, lighting and
                event equipment to create complete celebration experiences.
              </p>

              {/* Sister Entities Strip */}
              <div className="pt-6 mt-8 border-t border-[#C5A36B]/25">
                <span className="font-sans text-[10px] uppercase tracking-[0.24em] text-[#C5A36B] block mb-4">
                  One House, Three Crafts
                </span>
                <div className="flex flex-wrap gap-x-8 gap-y-3">
                  {DIVISIONS.map((division) => (
                    <span
                      key={division}
                      className="font-serif text-lg sm:text-xl text-[#F7F2E9] tracking-wide"
                    >
                      {division}
                    </span>
                  ))}
                </div>
              </div>

              {/* Philosophy Subsection */}
              <div className="pt-8 mt-4 border-t border-[#C5A36B]/25">
                <h3 className="font-serif text-2xl sm:text-3xl text-[#C5A36B] font-normal leading-snug mb-4">
                  More Than Decoration. A Complete Celebration Experience.
                </h3>
                <p className="mb-4">
                  We believe every event deserves attention to detail, thoughtful planning and an
                  atmosphere that reflects the occasion.
                </p>
                <p>
                  Whether it is an intimate family celebration, a grand wedding, a traditional
                  festival or a corporate gathering, our aim is to bring every element together
                  seamlessly.
                </p>
              </div>
            </motion.div>

            {/* Right Column: Layered Local Photography Composition */}
            <motion.div
              ref={storyPinRef}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 space-y-6"
            >
              <div className="relative overflow-hidden aspect-[4/3] bg-[#241A19]">
                <img
                  data-about-img
                  src={imgStoryMain}
                  alt="Brahma Events night floral arch stage in Rayagada"
                  loading="lazy"
                  className="w-full h-full object-cover object-center will-change-transform transition-transform duration-700 ease-out hover:scale-[1.03]"
                />
                <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-[#C5A36B]/25" />
              </div>

              <div className="grid grid-cols-12 gap-6 items-center">
                <div className="col-span-5 sm:col-span-5 overflow-hidden aspect-square bg-[#241A19]">
                  <img
                    data-about-img
                    src={imgStoryAccent}
                    alt="Sacred Pichwai mandap craftsmanship by Brahma Events"
                    loading="lazy"
                    className="w-full h-full object-cover object-center will-change-transform transition-transform duration-700 ease-out hover:scale-[1.04]"
                  />
                </div>
                <div className="col-span-7 sm:col-span-7 bg-[#421724] p-6 sm:p-8 border border-[#C5A36B]/25 flex flex-col justify-center">
                  <span className="font-sans text-[10px] uppercase tracking-[0.24em] text-[#C5A36B] mb-2">
                    Established
                  </span>
                  <p className="font-serif text-3xl sm:text-4xl text-[#F7F2E9] mb-2">
                    February 2012
                  </p>
                  <p className="font-sans text-xs text-[#F7F2E9]/75 font-light leading-relaxed">
                    Serving celebrations across Rayagada and neighbouring districts of Odisha.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </Container>
      </div>

      {/* =========================================================
          PART B: WHAT WE BRING TOGETHER + ROOTED IN RAYAGADA (Ivory)
          ========================================================= */}
      <div className="bg-[#F7F2E9] text-[#241A19] py-24 sm:py-32 relative border-t border-[#C5A36B]/25">
        <Container>
          {/* Section Title */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7 }}
            className="max-w-2xl mb-16 sm:mb-20"
          >
            <span className="font-sans text-[11px] uppercase tracking-[0.26em] text-[#C5A36B] font-semibold block mb-3">
              Integrated Execution
            </span>
            <h3 className="font-serif text-3xl sm:text-5xl text-[#35151F] font-normal leading-[1.1]">
              What We Bring Together
            </h3>
            <div className="h-px w-20 bg-[#C5A36B] mt-6" />
          </motion.div>

          {/* 01 - 04 Asymmetric Editorial Pillars */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 lg:gap-x-16 gap-y-16 lg:gap-y-20 pb-24 border-b border-[#C5A36B]/35">
            {WHAT_WE_BRING.map((pillar, index) => (
              <motion.article
                key={pillar.number}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, delay: index * 0.08 }}
                className="group grid grid-cols-1 sm:grid-cols-12 gap-6 items-center"
              >
                <div className="sm:col-span-5 overflow-hidden aspect-[4/3] sm:aspect-square bg-[#EBE2D3]">
                  <img
                    data-about-img
                    src={pillar.image}
                    alt={pillar.alt}
                    loading="lazy"
                    className="w-full h-full object-cover object-center will-change-transform transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </div>
                <div className="sm:col-span-7 flex flex-col">
                  <span className="font-sans text-xs tracking-[0.24em] uppercase text-[#C5A36B] font-semibold mb-2">
                    {pillar.number}
                  </span>
                  <h4 className="font-serif text-2xl sm:text-3xl text-[#35151F] font-normal leading-snug mb-3">
                    {pillar.title}
                  </h4>
                  <p className="font-sans text-sm text-[#241A19]/80 font-light leading-[1.75]">
                    {pillar.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Rooted in Rayagada & Closing Signature */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75 }}
            className="pt-20 sm:pt-24 max-w-3xl mx-auto text-center"
          >
            <div className="inline-flex items-center gap-2 font-sans text-[11px] uppercase tracking-[0.26em] text-[#C5A36B] font-semibold mb-4">
              <MapPin className="w-3.5 h-3.5" />
              <span>Rayagada, Odisha</span>
            </div>

            <h3 className="font-serif text-3xl sm:text-5xl text-[#35151F] font-normal leading-[1.12] mb-6">
              Rooted in Rayagada. Ready for Every Celebration.
            </h3>

            <p className="font-sans text-sm sm:text-base text-[#241A19]/80 font-light leading-relaxed mb-4 max-w-xl mx-auto">
              Based in Rayagada, Odisha, Brahma Events serves customers across Rayagada and
              neighbouring districts.
            </p>

            <p className="font-sans text-sm sm:text-base text-[#241A19]/80 font-light leading-relaxed mb-10 max-w-xl mx-auto">
              Every celebration is an opportunity to create something meaningful, beautiful and
              memorable.
            </p>

            <div className="h-px w-20 bg-[#C5A36B] mx-auto mb-8" />

            <p className="font-sans text-xs uppercase tracking-[0.3em] text-[#421724] font-semibold mb-2">
              Brahma Events
            </p>
            <p className="font-serif italic text-xl sm:text-2xl text-[#35151F] mb-10">
              Your Occasion. Our Commitment. A Celebration to Remember.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              {standalone ? (
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-3 px-8 py-4 bg-[#35151F] hover:bg-[#421724] text-[#F7F2E9] font-sans text-xs uppercase tracking-[0.22em] font-medium transition-colors"
                >
                  <span>Plan Your Celebration</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#C5A36B]" />
                </Link>
              ) : (
                <a
                  href="#contact"
                  className="inline-flex items-center gap-3 px-8 py-4 bg-[#35151F] hover:bg-[#421724] text-[#F7F2E9] font-sans text-xs uppercase tracking-[0.22em] font-medium transition-colors"
                >
                  <span>Plan Your Celebration</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#C5A36B]" />
                </a>
              )}

              <a
                href={`https://wa.me/${BRAND_INFO.contact.whatsapp}?text=${encodeURIComponent(
                  'Namaste Brahma Events, I would like to enquire about event management, decoration, or tent-house arrangements.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 border border-[#35151F]/35 hover:border-[#35151F] text-[#35151F] font-sans text-xs uppercase tracking-[0.22em] font-medium transition-colors"
              >
                <span>Enquire on WhatsApp</span>
              </a>
            </div>
          </motion.div>
        </Container>
      </div>
    </section>
  )
}
