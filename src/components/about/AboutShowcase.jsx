import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Container from '../common/Container'

gsap.registerPlugin(ScrollTrigger)

import imgFounder from '../../assets/images/founder/founder.jpg'
import imgChaitiMela2025 from '../../assets/images/projects/chaiti-2025.jpeg'
import imgChaitiMela2023 from '../../assets/images/projects/chaiti-2023.jpeg'
import imgKrushiMela from '../../assets/images/projects/krushi-mela.jpeg'
import imgBikasMela from '../../assets/images/projects/bikas-mela.jpeg'

const SELECTED_EVENT_PROJECTS = [
  {
    number: '01',
    title: 'CHAITI MELA 2025',
    description:
      'Full-scale mela event production covering stage setup, decorative lighting, stall tenting, and venue infrastructure.',
    image: imgChaitiMela2025,
    objectPosition: 'object-[50%_20%]',
    alt: 'Chaiti Mela 2025 stage and lighting production by Brahma Events',
  },
  {
    number: '02',
    title: 'CHAITI MELA 2023',
    description:
      'Cultural exhibition and fair setup delivered with performance staging, illumination systems, and coordinated venue amenities.',
    image: imgChaitiMela2023,
    objectPosition: 'object-[50%_24%]',
    alt: 'Chaiti Mela 2023 cultural stage production by Brahma Events',
  },
  {
    number: '03',
    title: 'KRUSHI MELA',
    description:
      'Agricultural fair event management featuring multi-zone pavilion tenting, main-stage production, and ground setup.',
    image: imgKrushiMela,
    objectPosition: 'object-[50%_18%]',
    alt: 'Krushi Mela truss stage and arena setup by Brahma Events',
  },
  {
    number: '04',
    title: 'BIKAS MELA',
    description:
      'Public exhibition setup featuring structural tent infrastructure, auditorium sound systems, and coordinated venue lighting.',
    image: imgBikasMela,
    objectPosition: 'object-[50%_18%]',
    alt: 'Bikas Mela public exhibition lighting and stage production by Brahma Events',
  },
]

const DIVISIONS = ['Sri Sai Decorators', 'Brahma Events & Events', 'Brahma Traders']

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
            { scale: 1.12, yPercent: -2.5 },
            {
              scale: 1.07,
              yPercent: 2.5,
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
            {/* Left Column (Desktop) / Second (Mobile): Narrative & Operating Divisions */}
            <motion.div
              ref={storyLeftRef}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="order-2 lg:order-1 lg:col-span-6 space-y-6 font-sans text-sm sm:text-[15px] text-[#F7F2E9]/85 font-light leading-[1.85]"
            >
              <p>
                Established in <strong className="font-medium text-[#C5A36B]">February 2010</strong> in{' '}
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
                <strong className="font-medium text-[#F7F2E9]">Sri Sai Decorators</strong>,{' '}
                <strong className="font-medium text-[#F7F2E9]">Brahma Events &amp; Events</strong> and{' '}
                <strong className="font-medium text-[#F7F2E9]">Brahma Traders</strong>, our work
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
            </motion.div>

            {/* Right Column (Desktop) / First (Mobile): Founder Portrait */}
            <motion.div
              ref={storyPinRef}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              className="order-1 lg:order-2 lg:col-span-6 space-y-6"
            >
              <div className="group relative overflow-hidden aspect-[1200/1365] max-w-[380px] mx-auto lg:ml-auto lg:mr-0 bg-[#241A19]">
                <div className="w-full h-full transition-transform duration-700 ease-out group-hover:scale-[1.03] will-change-transform">
                  <img
                    data-about-img
                    src={imgFounder}
                    alt="Founder of Brahma Events in Rayagada"
                    loading="lazy"
                    className="w-full h-full object-cover object-top will-change-transform"
                  />
                </div>
                <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-[#C5A36B]/25" />
              </div>
            </motion.div>
          </div>
        </Container>
      </div>

      {/* =========================================================
          PART B: SELECTED EVENT PROJECTS (4-Column Atmospheric Showcase)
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
                Brahma Portfolio
              </span>
              <span className="h-px w-8 sm:w-14 bg-[#C5A36B]/60" />
            </div>

            <h3 className="font-serif text-4xl sm:text-5xl lg:text-[4rem] text-[#2D0F18] font-normal leading-[1.06] tracking-tight mb-4">
              SELECTED EVENT PROJECTS
            </h3>

            <p className="font-sans text-[10px] sm:text-xs uppercase tracking-[0.28em] text-[#5E4943] font-medium">
              Four Major Mela &amp; Exhibition Commissions
            </p>

            {/* Centered Diamond Hairline Divider */}
            <div className="flex items-center justify-center gap-3 mt-6 max-w-xs mx-auto">
              <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#C5A36B]/70" />
              <span className="text-[#C5A36B] text-xs select-none">&#10022;</span>
              <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#C5A36B]/70" />
            </div>
          </motion.div>
        </Container>

        {/* Seamless 4-Column Full-Width Display Showcase */}
        <div className="relative z-10 w-full mt-2 select-none cursor-default">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0 max-w-[1920px] mx-auto border-t border-[#C5A36B]/30">
            {SELECTED_EVENT_PROJECTS.map((project, index) => (
              <motion.article
                key={project.number}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.85,
                  delay: index * 0.12,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group flex flex-col overflow-hidden bg-[#19080C] border-b sm:border-b-0 sm:border-r border-[#C5A36B]/25 last:border-r-0 last:border-b-0"
              >
                {/* Uncropped Portrait/Group Photo Container (all persons visible) */}
                <div className="relative aspect-[5/4] w-full overflow-hidden bg-[#241A19]">
                  <img
                    src={project.image}
                    alt={project.alt}
                    loading="lazy"
                    className={`w-full h-full object-cover ${project.objectPosition} transition-transform duration-[1100ms] ease-out group-hover:scale-[1.03]`}
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#19080C] to-transparent" />
                </div>

                {/* Editorial Content Below Photo */}
                <div className="relative z-10 flex-1 flex flex-col justify-between px-7 sm:px-8 py-7 sm:py-8">
                  <div>
                    <span className="font-serif text-3xl xl:text-[2.4rem] font-light text-[#E2C995]/90 leading-none block mb-2.5 transition-all duration-700 group-hover:text-[#FBF9F4]">
                      {project.number}
                    </span>

                    <h4 className="font-serif text-xl xl:text-[1.45rem] text-[#FBF9F4] font-normal leading-[1.2] tracking-wide mb-2.5">
                      {project.title}
                    </h4>

                    <p className="font-sans text-xs sm:text-[13px] text-[#F7F2E9]/80 font-light leading-[1.65]">
                      {project.description}
                    </p>
                  </div>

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
            <div className="max-w-[1600px] mx-auto flex flex-wrap items-center justify-between gap-3 text-[10px] font-sans uppercase tracking-[0.26em] text-[#421724]/80">
              <span className="flex items-center gap-2.5">
                <span className="h-3 w-px bg-[#C5A36B]/70" />
                <span>Selected Event Projects &bull; Cultural &amp; Public Exhibitions</span>
              </span>
              <span className="flex items-center gap-2 text-[#421724] font-medium">
                <span>Rayagada, Odisha</span>
                <span className="text-[#C5A36B]">&#10022;</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
