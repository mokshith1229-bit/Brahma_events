import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Container from '../common/Container'

gsap.registerPlugin(ScrollTrigger)

import imgStoryMain from '../../assets/images/legacy/exhibit-01-royal-stage.jpg'
import imgStoryAccent from '../../assets/images/legacy/exhibit-05-pichwai-mandap.jpg'
import imgPillar01 from '../../assets/images/experiences/01-royal-weddings.jpeg'
import imgPillar02 from '../../assets/images/experiences/02-engagements.jpeg'
import imgPillar03 from '../../assets/images/experiences/03-sangeet-evenings.jpeg'
import imgPillar04 from '../../assets/images/legacy/exhibit-02-marigold-sanctum.jpg'

const WHAT_WE_BRING = [
  {
    number: '',
    title: 'Event Management',
    description:
      'Planning and coordinating weddings, engagements, birthdays, anniversaries, social celebrations and corporate events.',
    image: imgPillar01,
    alt: 'Event management by Brahma Events',
  },
  {
    number: '',
    title: 'Creative Decoration & Floral Artistry',
    description:
      'Designing wedding stages, floral arrangements, themed backdrops, mandaps and distinctive event environments.',
    image: imgPillar02,
    alt: 'Creative floral backdrop and decoration by Brahma Events',
  },
  {
    number: '',
    title: 'Tent House & Equipment Rentals',
    description:
      'Providing tents, lighting equipment and event decoration essentials for functions of different scales.',
    image: imgPillar03,
    alt: 'Event lighting and structural setup by Brahma Traders & Events',
  },
  {
    number: '',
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
        className={`bg-[#35151F] text-[#F7F2E9] ${standalone ? 'pt-36 sm:pt-40 pb-24 sm:pb-32' : 'py-24 sm:py-32'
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
          PART B: WHAT WE BRING TOGETHER (Display-Only Atmospheric Showcase)
          ========================================================= */}
      <div
        className="relative text-[#241A19] pt-20 sm:pt-28 overflow-hidden border-t border-[#C5A36B]/25"
        style={{
          backgroundImage:
            'radial-gradient(ellipse 80% 50% at 50% 6%, #FCF8F2 0%, #F5ECE0 52%, #EADCCB 100%)',
        }}
      >
        {/* Subtle Architectural Halo Ring Behind Header */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-4 left-1/2 -translate-x-1/2 w-[540px] h-[540px] sm:w-[760px] sm:h-[760px] rounded-full border border-[#C5A36B]/25 z-0"
        />

        {/* Centered Editorial Title */}
        <Container className="relative z-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="text-center max-w-3xl mx-auto pb-8 sm:pb-12"
          >
            <div className="flex items-center justify-center gap-4 mb-4">
              <span className="h-px w-8 sm:w-14 bg-[#C5A36B]/60" />
              <span className="font-sans text-[10px] sm:text-[11px] uppercase tracking-[0.3em] text-[#8C6F3D] font-semibold">
                Brahma Experience
              </span>
              <span className="h-px w-8 sm:w-14 bg-[#C5A36B]/60" />
            </div>

            <h3 className="font-serif text-4xl sm:text-5xl lg:text-[4rem] text-[#2D0F18] font-normal leading-[1.06] tracking-tight mb-4">
              What We Bring Together
            </h3>

            <p className="font-sans text-[10px] sm:text-xs uppercase tracking-[0.28em] text-[#5E4943] font-medium">
              Four Disciplines. One Extraordinary Experience.
            </p>

            {/* Centered Diamond Hairline Divider */}
            <div className="flex items-center justify-center gap-3 mt-6 max-w-xs mx-auto">
              <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#C5A36B]/70" />
              <span className="text-[#C5A36B] text-xs select-none">&#10022;</span>
              <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#C5A36B]/70" />
            </div>
          </motion.div>
        </Container>

        {/* Seamless 4-Column Full-Width Display Showcase (Non-Interactive Display Only) */}
        <div className="relative z-10 w-full -mt-6 sm:-mt-10 select-none cursor-default">
          {/* Top Atmospheric Ivory Mist Blending Header into Photography */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 inset-x-0 h-28 sm:h-40 bg-gradient-to-b from-[#F5ECE0] via-[#F5ECE0]/75 to-transparent z-20"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0 max-w-[1920px] mx-auto">
            {WHAT_WE_BRING.map((pillar, index) => (
              <motion.article
                key={pillar.number}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.85,
                  delay: index * 0.12,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group relative h-[460px] sm:h-[520px] lg:h-[600px] xl:h-[640px] overflow-hidden bg-[#241A19] border-b sm:border-b-0 sm:border-r border-[#F7F2E9]/25 last:border-r-0 last:border-b-0"
              >
                {/* Slow Atmospheric Zoom Image Wrapper (separated from GSAP data-about-img transform) */}
                <div className="absolute inset-0 transition-transform duration-[1100ms] ease-out group-hover:scale-[1.045] will-change-transform">
                  <img
                    data-about-img
                    src={pillar.image}
                    alt={pillar.alt}
                    loading="lazy"
                    className="w-full h-full object-cover object-center brightness-[0.94] contrast-[1.04] transition-all duration-700 group-hover:brightness-100"
                  />
                </div>

                {/* Warm Ivory Edge Sheen & Rich Espresso Bottom Readability Scrim */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#F5ECE0]/20 via-transparent to-[#18070B]/92" />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-[#19080C]/95 via-[#2A1015]/60 to-transparent transition-opacity duration-700 group-hover:opacity-90" />

                {/* Bottom Overlay Display Typography */}
                <div className="relative z-10 h-full flex flex-col justify-end px-7 sm:px-8 pb-10 sm:pb-12 pt-24">
                  <span className="font-serif text-5xl xl:text-[3.5rem] font-light text-[#F7F2E9]/85 leading-none mb-3 transition-all duration-700 group-hover:text-[#E2C995] group-hover:-translate-y-1">
                    {pillar.number}
                  </span>

                  <h4 className="font-serif text-2xl xl:text-[1.7rem] text-[#FBF9F4] font-normal leading-[1.18] mb-3 transition-transform duration-700 group-hover:-translate-y-0.5">
                    {pillar.title}
                  </h4>

                  <p className="font-sans text-xs sm:text-[13px] text-[#F7F2E9]/85 font-light leading-[1.7] max-w-[30ch]">
                    {pillar.description}
                  </p>

                  {/* Non-Interactive Gold Accent Line */}
                  <div className="mt-5 flex items-center gap-3">
                    <span className="h-px w-10 bg-[#C5A36B]/70 transition-all duration-700 group-hover:w-20 group-hover:bg-[#E2C995]" />
                    <span className="text-[10px] text-[#C5A36B]/80 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                      &#10022;
                    </span>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Bottom Atmospheric Footnote Strip */}
          <div className="bg-[#F7F2E9] border-y border-[#C5A36B]/30 py-4 px-6 sm:px-12">
            <div className="max-w-[1600px] mx-auto flex items-center justify-between text-[10px] font-sans uppercase tracking-[0.26em] text-[#421724]/80">
              <span className="flex items-center gap-2.5">
                <span className="h-3 w-px bg-[#C5A36B]/70" />
                <span> &bull; </span>
              </span>
              <span className="flex items-center gap-2 text-[#421724] font-medium">
                <span></span>
                <span className="text-[#C5A36B]">&#10022;</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
