import { useState, useEffect, useRef, useCallback } from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  MapPin,
  X,
} from 'lucide-react'
import Container from '../common/Container'
import BRAND_INFO from '../../config/brand'

import imgKrushiMela from '../../assets/images/experiences/sangeet/sangeet-01.jpg'
import imgBikashMela from '../../assets/images/projects/bikas-mela.jpeg'
import imgCmProgram from '../../assets/images/experiences/sangeet/sangeet-07.jpg'
import imgDistrictMeeting from '../../assets/images/experiences/sangeet/sangeet-02.jpg'
import imgDurgaPuja from '../../assets/images/experiences/engagements/engagement-08.jpg'
import imgBiswakarma from '../../assets/images/experiences/engagements/engagement-05.jpg'
import imgGaneshPuja from '../../assets/images/experiences/08-traditional-religious.jpeg'
import imgWeddingsCorridor from '../../assets/images/experiences/01-royal-weddings.jpeg'
import imgSangeetCorridor from '../../assets/images/experiences/sangeet/sangeet-main.jpg'

gsap.registerPlugin(ScrollTrigger)

const TOP_WORKS = [
  {
    id: 'cm-program',
    issueTag: 'STATE PROTOCOL',
    category: 'public',
    categoryLabel: 'Public & Civic Commissions',
    title: 'CM Program Venue Setup Executed in Rayagada',
    byline: 'Special Dispatch • Rayagada',
    location: 'Rayagada, Odisha',
    dateline: 'RAYAGADA • VIP PROTOCOL',
    summary:
      "Managed event setup and arrangements for a Chief Minister's public program in Rayagada.",
    articleBody:
      'Working under strict civic and security timelines, our production engineering division delivered reinforced ministerial dais construction, acoustic auditorium dispersion, media enclosures, and overnight venue dressing.',
    image: imgCmProgram,
    video: '/video/cm-program.mp4',
    caption: 'Auditorium staging, dais security rails & formal illumination.',
    objectPosition: 'object-center',
    sources: [
      {
        label: 'Instagram (@brahma_events_rayagada)',
        url: 'https://www.instagram.com/brahma_events_rayagada/',
      },
    ],
  },
  {
    id: 'bikash-mela',
    issueTag: 'GOVERNMENT EXHIBITION',
    category: 'public',
    categoryLabel: 'Government Exhibition & Event Management',
    title: 'Bikash Mela – Celebrating Development & Progress',
    byline: 'CHAPTER IV — EXHIBITIONS & PUBLIC EVENTS',
    location: 'To be confirmed',
    dateline: 'TO BE CONFIRMED',
    summary:
      'Bikash Mela represents a celebration of development, public participation and progress. Bringing together government departments, development initiatives, local enterprises and community organisations, the exhibition creates a platform to showcase achievements, promote awareness and connect citizens with opportunities.',
    articleBody:
      'A large-scale exhibition environment bringing together departmental displays, public information, local products and community engagement.',
    image: imgBikashMela,
    video: '/video/bikash-mela.mp4',
    caption:
      'A large-scale exhibition environment bringing together departmental displays, public information, local products and community engagement.',
    objectPosition: 'object-center',
    sources: [
      {
        label: 'Instagram (@brahma_events_rayagada)',
        url: 'https://www.instagram.com/brahma_events_rayagada/',
      },
    ],
  },
  {
    id: 'krushi-mela-2026',
    issueTag: 'REGIONAL FAIR • CIVIC',
    category: 'public',
    categoryLabel: 'Public & Civic Commissions',
    title: 'Krushi Mela 2026 Staged Across Rayagada',
    byline: 'By Brahma Samachar Bureau • Rayagada',
    location: 'Rayagada, Odisha',
    dateline: 'RAYAGADA • 2026',
    summary:
      'Handled event management, setup, and production for the regional agricultural fair in Rayagada.',
    articleBody:
      'Across sprawling exhibition grounds in Rayagada, Brahma Events engineered multi-zone pavilion infrastructure, high-capacity weatherproof tenting, illuminated main-stage production, and seamless visitor logistics for Krushi Mela 2026.',
    image: imgKrushiMela,
    video: '/video/krushi-mela.mp4',
    caption: 'Wide-span truss stage & twilight production arena for Krushi Mela 2026 in Rayagada.',
    objectPosition: 'object-center',
    sources: [
      {
        label: 'Instagram (@brahma_events_rayagada)',
        url: 'https://www.instagram.com/brahma_events_rayagada/',
      },
      {
        label: 'Press Reference',
        url: 'https://www.google.com/search?q=Krushi+Mela+2026',
      },
    ],
  },
  {
    id: 'congress-meeting',
    issueTag: 'DISTRICT BRIEF',
    category: 'public',
    categoryLabel: 'Public & Civic Commissions',
    title: 'Congress Party Meeting — Sept 2026 Assembly',
    byline: 'Rayagada District Desk • Brahma Samachar',
    location: 'Rayagada District',
    dateline: 'SEPTEMBER 2026',
    summary:
      'Executed stage, sound, and venue arrangements for a major district-level political gathering in September 2026, showcased on Brahma Events Rayagada Instagram.',
    articleBody:
      'Designed and deployed wide-span audience seating, towering dais architecture, balanced speech-reinforcement sound arrays, and full hall tenting for attendees at the September 2026 Rayagada District assembly.',
    image: imgDistrictMeeting,
    caption: 'PHOTO ARCHIVE: District gathering stage, audience seating & public address engineering (Sept 2026).',
    objectPosition: 'object-center',
    sources: [
      {
        label: 'Watch Event Reel (Instagram)',
        url: 'https://www.instagram.com/reel/DdsyREBBFlr/?__d=1%3Futm_source%3Dig_embed!',
      },
      {
        label: '@brahma_events_rayagada',
        url: 'https://www.instagram.com/brahma_events_rayagada/',
      },
    ],
  },
  {
    id: 'ambadola-durga-puja',
    issueTag: 'UTSAV SPECIAL',
    category: 'festivals',
    categoryLabel: 'Major Religious & Community Festivals',
    title: 'Ambadola Durga Puja 2026 Grand Lighting & Stage',
    byline: 'Utsav Desk • Ambadola',
    location: 'Ambadola, Rayagada',
    dateline: 'AMBADOLA • 2026',
    summary:
      'Managed grand festival decorations, lighting, and stage setup for the community Durga Puja celebration in Ambadola, Rayagada.',
    articleBody:
      'Crafted a monumental festive sanctum in Ambadola adorned with illuminated floral spires, brass lamp pathways, cultural stage setups, and radiant evening facades uniting the community in Sharadiya celebration.',
    image: imgDurgaPuja,
    caption: 'Illuminated Sharadiya Puja sanctum & botanical stage installations.',
    objectPosition: 'object-center',
    sources: [
      {
        label: 'Ambadola Durga Puja 2026',
        url: 'https://www.google.com/search?q=Ambadola+Durga+Puja+2026',
      },
    ],
  },
  {
    id: 'biswakarma-puja',
    issueTag: 'REGIONAL UTSAV',
    category: 'festivals',
    categoryLabel: 'Major Religious & Community Festivals',
    title: 'Biswakarma Puja Large-Scale Setup in Damanjodi',
    byline: 'Koraput–Damanjodi Correspondent',
    location: 'Damanjodi, Odisha',
    dateline: 'DAMANJODI, ODISHA',
    summary:
      'Executed large-scale festival setup and event management in neighboring Damanjodi.',
    articleBody:
      'Extending our logistical fleet into neighboring Damanjodi, Brahma Traders & Events installed ceremonial pandals, sacred floral backdrops, festive lighting avenues, and large community congregation infrastructure.',
    image: imgBiswakarma,
    caption: 'Ceremonial pandal architecture & golden marigold installations.',
    objectPosition: 'object-center',
    sources: [
      {
        label: 'Biswakarma Puja Damanjodi',
        url: 'https://www.google.com/search?kgmid=%2Fm%2F04ygkxm&q=Biswakarma+Puja+in+Damanjodi',
      },
    ],
  },
  {
    id: 'ganesh-puja-rayagada',
    issueTag: 'TOWN HALLMARK',
    category: 'festivals',
    categoryLabel: 'Major Religious & Community Festivals',
    title: 'Ganesh Puja Celebrations & Themed Pandals',
    byline: 'Sri Sai Decorators Desk • Rayagada',
    location: 'Rayagada, Odisha',
    dateline: 'ANNUAL GANESH UTSAV',
    summary:
      'Regularly organizes themed pandals, lighting, and sound setups for local Ganesh Puja festivities.',
    articleBody:
      'Every Ganesh Chaturthi season, Sri Sai Decorators & Brahma Events unveil iconic themed pandals draped in fresh temple marigolds, brass temple bells, dynamic theatrical lighting, and synchronized civic audio systems across Rayagada.',
    image: imgGaneshPuja,
    caption: 'Sacred emerald velvet & brass temple-bell Ganesh Puja sanctum.',
    objectPosition: 'object-top',
    sources: [
      {
        label: 'Brahma Traders & Events (Facebook)',
        url: 'https://www.facebook.com/brahmatradersandevents/',
      },
    ],
  },
  {
    id: 'destination-weddings-corridor',
    issueTag: 'VIVAH & SANGEET SUPPLEMENT',
    category: 'private',
    categoryLabel: 'Notable Private Celebrations',
    title: 'Destination & Local Weddings / Sangeet Nights',
    byline: 'Royal Society Column • Odisha & Andhra Corridor',
    location: 'Rayagada • Gunupur • Parvatipuram • Vizianagaram • Visakhapatnam',
    dateline: 'REGIONAL CORRIDOR',
    summary:
      'Manages high-profile weddings, Haldi functions, and Sangeet nights across Rayagada, Gunupur, Parvatipuram, Vizianagaram, and Visakhapatnam.',
    articleBody:
      'From valley estates in Rayagada and Gunupur to destination venues across Parvatipuram, Vizianagaram, and the Visakhapatnam coast, our atelier orchestrates multi-day weddings spanning artisanal Haldi pavilions, botanical Sangeet lounges, and crystal-lit royal receptions.',
    image: imgWeddingsCorridor,
    secondaryImage: imgSangeetCorridor,
    caption: 'Grand chandelier wedding aisle & botanical Sangeet production across five cities.',
    objectPosition: 'object-center',
    sources: [
      {
        label: 'Instagram Portfolio (@brahma_events_rayagada)',
        url: 'https://www.instagram.com/brahma_events_rayagada/',
      },
    ],
  },
]

const NEWSPAPER_PAGES = [
  { id: 0, pageNo: 'PAGE 01', shortLabel: 'Front Page', desk: 'Pratham Prishtha • Cover Edition' },
  { id: 1, pageNo: 'PAGE 02', shortLabel: 'Civic & Public', desk: 'Nagarik & Rajya Samachar' },
  { id: 2, pageNo: 'PAGE 03', shortLabel: 'Puja & Festivals', desk: 'Utsav & Mandala Viseshank' },
  { id: 3, pageNo: 'PAGE 04', shortLabel: 'Weddings & Notice', desk: 'Vivah Supplement & Press Desk' },
]

const PRESS_WIRE_ITEMS = [
  'SAMACHAR: CM PROGRAM RAYAGADA',
  'CONGRESS PARTY MEETING — SEPT 2026 ASSEMBLY',
  'KRUSHI MELA 2026 RAYAGADA',
  'BIKASH MELA – CELEBRATING DEVELOPMENT & PROGRESS',
  'AMBADOLA DURGA PUJA 2026',
  'BISWAKARMA PUJA DAMANJODI',
  'GANESH PUJA PANDALS RAYAGADA',
  'WEDDINGS & SANGEET: RAYAGADA • GUNUPUR • PARVATIPURAM • VIZIANAGARAM • VISAKHAPATNAM',
]

function DesiPressPhoto({
  src,
  videoSrc,
  videoControls = false,
  alt,
  caption,
  aspectClass = 'aspect-[16/10]',
  objectPosition = 'object-center',
  stampText,
}) {
  return (
    <figure className="group">
      <div className={`relative overflow-hidden border border-[#1D1916] p-1 bg-[#F3EBDA] ${aspectClass}`}>
        <div className="relative w-full h-full overflow-hidden bg-[#241A19]">
          {videoSrc ? (
            <video
              src={videoSrc}
              poster={src}
              autoPlay
              muted
              loop
              playsInline
              controls={videoControls}
              preload="metadata"
              aria-label={alt}
              className={`w-full h-full object-cover ${objectPosition} contrast-[1.07] sepia-[0.14] brightness-[0.98] transition-transform duration-700 ease-out group-hover:scale-[1.035]`}
            />
          ) : (
            <img
              src={src}
              alt={alt}
              loading="lazy"
              className={`w-full h-full object-cover ${objectPosition} contrast-[1.07] sepia-[0.14] brightness-[0.98] transition-transform duration-700 ease-out group-hover:scale-[1.035]`}
            />
          )}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage: 'radial-gradient(#1D1916 0.65px, transparent 0.65px)',
              backgroundSize: '4px 4px',
            }}
          />
          {stampText && (
            <span className="absolute top-2.5 left-2.5 bg-[#8B1E24] text-[#FBF7EE] font-sans text-[9px] uppercase tracking-[0.2em] font-bold px-2 py-0.5 border border-[#FBF7EE]/60 shadow">
              {stampText}
            </span>
          )}
        </div>
      </div>
      {caption && (
        <figcaption className="mt-1.5 font-sans text-[10px] leading-snug text-[#3D332D] border-l-2 border-[#8B1E24] pl-2">
          {caption}
        </figcaption>
      )}
    </figure>
  )
}

const pageTurnVariants = {
  enter: (direction) => ({
    rotateY: direction > 0 ? 55 : -68,
    rotateZ: direction > 0 ? 1.2 : -1.2,
    scale: 0.98,
    opacity: 0,
    x: direction > 0 ? 40 : -40,
  }),
  center: {
    rotateY: 0,
    rotateZ: 0,
    scale: 1,
    opacity: 1,
    x: 0,
  },
  exit: (direction) => ({
    rotateY: direction > 0 ? -72 : 55,
    rotateZ: direction > 0 ? -1.4 : 1.4,
    scale: 0.97,
    opacity: 0,
    x: direction > 0 ? -45 : 45,
  }),
}

const mobileSlideVariants = {
  enter: (direction) => ({
    x: direction > 0 ? '26%' : '-26%',
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction) => ({
    x: direction > 0 ? '-26%' : '26%',
    opacity: 0,
  }),
}

export default function TopWorksChronicle() {
  const [[currentPage, pageDirection], setPageState] = useState([0, 1])
  const [selectedWork, setSelectedWork] = useState(null)
  const [isMobileView, setIsMobileView] = useState(
    () => typeof window !== 'undefined' && window.innerWidth < 640
  )

  const sectionRef = useRef(null)
  const dragSheetRef = useRef(null)
  const touchSwipeRef = useRef({
    active: false,
    startX: 0,
    startY: 0,
    startTime: 0,
    axis: null,
    dx: 0,
  })
  const bgStripOneRef = useRef(null)
  const bgStripTwoRef = useRef(null)
  const bgStripThreeRef = useRef(null)
  const topWireRef = useRef(null)
  const bottomWireRef = useRef(null)

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined
    const mq = window.matchMedia('(max-width: 639px)')
    const onChange = (e) => setIsMobileView(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const turnToPage = useCallback((nextIdx) => {
    setPageState(([prev]) => {
      const clamped = ((nextIdx % NEWSPAPER_PAGES.length) + NEWSPAPER_PAGES.length) % NEWSPAPER_PAGES.length
      if (clamped === prev) return [prev, 1]
      const dir = nextIdx > prev || (prev === NEWSPAPER_PAGES.length - 1 && nextIdx === 0) ? 1 : -1
      return [clamped, dir]
    })
  }, [])

  const handleTouchStart = (e) => {
    if (selectedWork || e.touches.length !== 1) return
    const t = e.touches[0]
    touchSwipeRef.current = {
      active: true,
      startX: t.clientX,
      startY: t.clientY,
      startTime: performance.now(),
      axis: null,
      dx: 0,
    }
    if (dragSheetRef.current) {
      dragSheetRef.current.style.transition = 'none'
    }
  }

  const handleTouchMove = (e) => {
    const state = touchSwipeRef.current
    if (!state.active || e.touches.length !== 1) return
    const t = e.touches[0]
    const dx = t.clientX - state.startX
    const dy = t.clientY - state.startY

    if (!state.axis) {
      if (Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy) * 1.15) {
        state.axis = 'x'
      } else if (Math.abs(dy) > 10) {
        state.axis = 'y'
      }
    }

    if (state.axis === 'x') {
      state.dx = dx
      if (dragSheetRef.current) {
        const clampedOffset = Math.max(-96, Math.min(96, dx * 0.42))
        dragSheetRef.current.style.transform = `translate3d(${clampedOffset.toFixed(1)}px, 0, 0)`
      }
    }
  }

  const handleTouchEnd = () => {
    const state = touchSwipeRef.current
    if (!state.active) return
    state.active = false

    const sheetEl = dragSheetRef.current
    if (sheetEl) {
      sheetEl.style.transition = 'transform 180ms ease-out'
      sheetEl.style.transform = ''
    }

    if (state.axis === 'x') {
      const elapsed = performance.now() - state.startTime
      const isSwipe = Math.abs(state.dx) > 46 || (Math.abs(state.dx) > 24 && elapsed < 260)
      if (isSwipe) {
        turnToPage(state.dx < 0 ? currentPage + 1 : currentPage - 1)
      }
    }
  }

  const handleKeyDown = useCallback(
    (e) => {
      if (!selectedWork) return
      const idx = TOP_WORKS.findIndex((item) => item.id === selectedWork.id)
      if (e.key === 'Escape') {
        setSelectedWork(null)
      } else if (e.key === 'ArrowRight') {
        setSelectedWork(TOP_WORKS[(idx + 1) % TOP_WORKS.length])
      } else if (e.key === 'ArrowLeft') {
        setSelectedWork(TOP_WORKS[(idx - 1 + TOP_WORKS.length) % TOP_WORKS.length])
      }
    },
    [selectedWork]
  )

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [handleKeyDown])

  useEffect(() => {
    if (selectedWork) {
      document.body.style.overflow = 'hidden'
      window.__lenis?.stop()
    } else {
      document.body.style.overflow = 'unset'
      window.__lenis?.start()
    }
    return () => {
      document.body.style.overflow = 'unset'
      window.__lenis?.start()
    }
  }, [selectedWork])

  // GSAP Continuous Printing Press Background Scroll + Velocity Sync
  useEffect(() => {
    const el = sectionRef.current
    if (!el) return undefined

    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        const topWire = topWireRef.current
        const bottomWire = bottomWireRef.current
        const bgOne = bgStripOneRef.current
        const bgTwo = bgStripTwoRef.current
        const bgThree = bgStripThreeRef.current

        const wireTweens = []
        if (topWire) {
          wireTweens.push(
            gsap.to(topWire, { xPercent: -50, duration: 32, ease: 'none', repeat: -1 })
          )
        }
        if (bottomWire) {
          wireTweens.push(
            gsap.fromTo(
              bottomWire,
              { xPercent: -50 },
              { xPercent: 0, duration: 35, ease: 'none', repeat: -1 }
            )
          )
        }

        if (bgOne) {
          gsap.fromTo(
            bgOne,
            { xPercent: -4 },
            {
              xPercent: -32,
              ease: 'none',
              scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 1 },
            }
          )
        }
        if (bgTwo) {
          gsap.fromTo(
            bgTwo,
            { xPercent: -34 },
            {
              xPercent: -6,
              ease: 'none',
              scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 1 },
            }
          )
        }
        if (bgThree) {
          gsap.fromTo(
            bgThree,
            { xPercent: -8 },
            {
              xPercent: -36,
              ease: 'none',
              scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 1 },
            }
          )
        }

        ScrollTrigger.create({
          trigger: el,
          start: 'top bottom',
          end: 'bottom top',
          onUpdate: (self) => {
            const vel = Math.min(3.5, Math.abs(self.getVelocity()) / 420)
            wireTweens.forEach((tw) => {
              gsap.to(tw, { timeScale: 1 + vel, duration: 0.3, overwrite: 'auto' })
            })
          },
        })
      }, sectionRef)

      return () => ctx.revert()
    })

    return () => mm.revert()
  }, [])

  const stepWork = (dir) => {
    if (!selectedWork) return
    const idx = TOP_WORKS.findIndex((item) => item.id === selectedWork.id)
    const nextIdx =
      dir === 'next' ? (idx + 1) % TOP_WORKS.length : (idx - 1 + TOP_WORKS.length) % TOP_WORKS.length
    setSelectedWork(TOP_WORKS[nextIdx])
  }

  const leadStory = TOP_WORKS[0]
  const publicDispatches = TOP_WORKS.slice(1, 4)
  const festivalStories = TOP_WORKS.slice(4, 7)
  const privateStory = TOP_WORKS[7]
  const activePageMeta = NEWSPAPER_PAGES[currentPage]

  return (
    <section
      ref={sectionRef}
      id="gallery"
      className="relative bg-[#1B060C] text-[#1D1916] py-16 sm:py-24 overflow-x-clip border-y border-[#C5A36B]/30"
    >
      {/* ROTARY PRINTING PRESS SCROLLING BACKGROUND WATERMARKS */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 overflow-hidden flex flex-col justify-between py-12 opacity-[0.07]"
      >
        <div ref={bgStripOneRef} className="whitespace-nowrap font-serif font-bold uppercase text-7xl sm:text-8xl text-[#EEDFBE] tracking-wider">
          {Array(3)
            .fill('THE BRAHMA SAMACHAR • CM PROGRAM RAYAGADA • RAYAGADA SPECIAL • CONGRESS PARTY MEETING SEPT 2026 • ')
            .join('')}
        </div>
        <div ref={bgStripTwoRef} className="whitespace-nowrap font-serif italic text-6xl sm:text-8xl text-[#C5A36B] tracking-wide">
          {Array(3)
            .fill('AMBADOLA DURGA PUJA • BISWAKARMA PUJA DAMANJODI • GANESH UTSAV • ')
            .join('')}
        </div>
        <div ref={bgStripThreeRef} className="whitespace-nowrap font-serif font-bold uppercase text-7xl sm:text-8xl text-[#EEDFBE] tracking-wider">
          {Array(3)
            .fill('BIKASH MELA • DESTINATION WEDDINGS • GUNUPUR • VISAKHAPATNAM • ')
            .join('')}
        </div>
      </div>

      {/* Top Running Samachar Ticker Ribbon */}
      <div className="relative z-10 border-y border-[#1D1916] bg-[#EFE5D1] py-2 mb-10 sm:mb-12 overflow-hidden shadow-md">
        <div ref={topWireRef} className="flex w-max whitespace-nowrap items-center">
          {[...PRESS_WIRE_ITEMS, ...PRESS_WIRE_ITEMS].map((item, idx) => (
            <span
              key={`top-wire-${idx}`}
              className="inline-flex items-center gap-3 px-4 font-sans text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[#1D1916] font-bold"
            >
              <span className="inline-block px-1.5 py-0.5 bg-[#8B1E24] text-[#FBF7EE] text-[9px] tracking-widest">
                NEWS
              </span>
              <span>{item}</span>
            </span>
          ))}
        </div>
      </div>

      {/* =========================================================
          MULTI-PAGE STACKED BROADSHEET WITH 3D PAGE-TURN PHYSICS
          ========================================================= */}
      <Container size="wide" className="relative z-10">
        {/* Stacked Sheet Shadow & Paper Layers Underneath */}
        <div
          ref={dragSheetRef}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          onTouchCancel={handleTouchEnd}
          className="relative touch-pan-y"
          style={
            isMobileView
              ? undefined
              : { perspective: '2400px', perspectiveOrigin: '50% 45%' }
          }
        >
          {/* Underlying folded sheet edges giving real physical stack depth */}
          <div
            aria-hidden="true"
            className="hidden sm:block pointer-events-none absolute inset-0 translate-x-2.5 translate-y-2.5 bg-[#DFD3BA] border border-[#1D1916]/60 shadow-lg"
          />
          <div
            aria-hidden="true"
            className="hidden sm:block pointer-events-none absolute inset-0 translate-x-1.5 translate-y-1.5 bg-[#E7DCC4] border border-[#1D1916]/75 shadow-md"
          />

          {/* 3D Animated Turning Newspaper Sheet (Desktop) / Horizontal Slide (Mobile) */}
          <AnimatePresence mode="wait" custom={pageDirection}>
            <motion.div
              key={currentPage}
              custom={pageDirection}
              variants={isMobileView ? mobileSlideVariants : pageTurnVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={
                isMobileView
                  ? { duration: 0.34, ease: [0.22, 1, 0.36, 1] }
                  : { duration: 0.55, ease: [0.22, 1, 0.36, 1] }
              }
              style={{
                ...(isMobileView
                  ? {}
                  : { transformOrigin: 'left center', transformStyle: 'preserve-3d' }),
                backgroundImage:
                  'radial-gradient(rgba(29,25,22,0.035) 1px, transparent 0), linear-gradient(90deg, rgba(29,25,22,0.045) 0%, transparent 4%, transparent 49.4%, rgba(29,25,22,0.075) 50%, transparent 50.6%, transparent 96%, rgba(29,25,22,0.045) 100%)',
                backgroundSize: '18px 18px, 100% 100%',
              }}
              className="relative bg-[#F1E8D6] text-[#1D1916] border-[3px] border-[#1D1916] p-1.5 sm:p-2.5 shadow-[0_32px_90px_rgba(0,0,0,0.88)] will-change-transform"
            >
              {/* Curled Bottom-Right Page Corner Button (Turn Next Page) */}
              <button
                type="button"
                onClick={() => turnToPage(currentPage + 1)}
                title="Turn to next newspaper page"
                aria-label="Turn to next newspaper page"
                className="group/curl hidden md:flex items-end justify-end absolute bottom-0 right-0 z-30 w-16 h-16 cursor-pointer overflow-hidden focus:outline-none"
              >
                <span
                  className="block w-16 h-16 transition-transform duration-300 group-hover/curl:scale-110 origin-bottom-right"
                  style={{
                    background:
                      'linear-gradient(135deg, transparent 48%, rgba(29,25,22,0.22) 50%, #DFD3BA 53%, #EFE5D1 100%)',
                    boxShadow: '-3px -3px 10px rgba(0,0,0,0.18)',
                  }}
                />
                <span className="absolute bottom-1.5 right-1.5 font-sans text-[8px] font-bold uppercase tracking-wider text-[#8B1E24] pointer-events-none">
                  Next
                </span>
              </button>

              <div className="border border-[#1D1916]/85 px-4 sm:px-8 lg:px-11 py-6 sm:py-9 relative">
                {/* Press Stamp Seal on Cover Page */}
                {currentPage === 0 && (
                  <div
                    aria-hidden="true"
                    className="hidden sm:flex pointer-events-none absolute top-5 right-7 w-20 h-20 rounded-full border-2 border-dashed border-[#8B1E24]/45 items-center justify-center text-center -rotate-12 opacity-75"
                  >
                    <div className="font-sans text-[8px] uppercase font-bold tracking-widest text-[#8B1E24] leading-tight px-1">
                      BRAHMA PRESS
                      <br />
                      &bull; RGD &bull;
                      <br />
                      EST. 2012
                    </div>
                  </div>
                )}

                {/* =================================================
                    HEADER: FULL FRONT-PAGE MASTHEAD OR INNER RUNNING HEADER
                    ================================================= */}
                {currentPage === 0 ? (
                  <header>
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center pb-5 border-b-[3px] border-[#1D1916]">
                      <div className="hidden lg:block lg:col-span-3 border border-[#1D1916] p-2.5 bg-[#E7DCC4]/65 text-left">
                        <p className="font-sans text-[9px] font-bold uppercase tracking-[0.18em] text-[#8B1E24]">
                          Rayagada Daily Chronicle
                        </p>
                        <p className="font-serif text-sm font-semibold text-[#1D1916] mt-0.5 leading-snug">
                          Odisha&apos;s Premier Event, Mandap &amp; Civic Production House
                        </p>
                        <p className="font-sans text-[9px] uppercase tracking-wider text-[#3D332D] mt-1">
                          4-Page Edition &bull; Archive Print
                        </p>
                      </div>

                      <div className="lg:col-span-6 text-center px-2">
                        <span className="font-sans text-[10px] uppercase tracking-[0.28em] font-bold text-[#8B1E24] block mb-1">
                          &#9733; Brahma Events &bull; Brahma Traders &bull; Sri Sai Decorators &#9733;
                        </span>
                        <h2 className="font-serif font-bold text-4xl sm:text-5xl lg:text-[3.75rem] text-[#1D1916] tracking-tight leading-none uppercase">
                          The Brahma Samachar
                        </h2>
                        <p className="font-serif italic text-xs sm:text-sm text-[#3D332D] mt-1.5">
                          Voice of Grand Celebrations, Public Melas &amp; Sacred Festivals Across Odisha
                        </p>
                      </div>

                      <div className="hidden lg:block lg:col-span-3 border border-[#1D1916] p-2.5 bg-[#E7DCC4]/65 text-right">
                        <p className="font-sans text-[9px] font-bold uppercase tracking-[0.18em] text-[#8B1E24]">
                          Edition Corridor
                        </p>
                        <p className="font-serif text-sm font-semibold text-[#1D1916] mt-0.5 leading-snug">
                          Rayagada &bull; Damanjodi &bull; Visakhapatnam
                        </p>
                        <p className="font-sans text-[9px] uppercase tracking-wider text-[#3D332D] mt-1">
                          Regd. Rayagada &bull; Est. Feb 2012
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 py-2 border-b border-[#1D1916] font-sans text-[10px] uppercase tracking-[0.18em] font-semibold text-[#1D1916]">
                      <span>{activePageMeta.pageNo} &bull; RAYAGADA, ODISHA</span>
                      <span className="text-[#8B1E24]">
                        HEADLINES: CM PROGRAM &bull; CONGRESS MEETING SEPT 2026 &bull; KRUSHI MELA &bull; DURGA PUJA
                      </span>
                      <span className="hidden sm:inline">TURN PAGES BELOW &rarr;</span>
                      <span className="sm:hidden text-[#8B1E24]">SWIPE TO SLIDE PAGES &harr;</span>
                    </div>
                  </header>
                ) : (
                  <header className="pb-4 border-b-[3px] border-[#1D1916]">
                    <div className="flex flex-wrap items-center justify-between gap-2 font-sans text-[10px] uppercase tracking-[0.2em] font-bold text-[#1D1916] pb-2 border-b border-[#1D1916]/35">
                      <span className="bg-[#8B1E24] text-[#FBF7EE] px-2.5 py-0.5">
                        {activePageMeta.pageNo}
                      </span>
                      <span className="font-serif text-lg sm:text-xl tracking-normal normal-case font-bold text-[#1D1916]">
                        The Brahma Samachar &mdash; {activePageMeta.shortLabel}
                      </span>
                      <span className="text-[#3D332D]">Rayagada Edition</span>
                    </div>
                    <p className="font-sans text-[10px] uppercase tracking-[0.24em] text-[#8B1E24] font-bold mt-2 text-center">
                      {activePageMeta.desk}
                    </p>
                  </header>
                )}

                {/* NEWSPAPER PAGE NAVIGATION & TURN CONTROLS */}
                <div className="py-2.5 border-b-2 border-[#1D1916] flex items-center justify-between gap-2 sm:gap-3 bg-[#E9DEC7]/75 px-2.5 sm:px-3 mt-0">
                  <button
                    type="button"
                    onClick={() => turnToPage(currentPage - 1)}
                    aria-label="Previous page"
                    className="hidden sm:inline-flex items-center gap-1.5 font-sans text-[10px] uppercase tracking-[0.18em] font-bold px-3 py-1.5 border border-[#1D1916] hover:bg-[#1D1916] hover:text-[#F1E8D6] transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                    <span>Prev Page</span>
                  </button>

                  <span className="sm:hidden font-sans text-[9px] uppercase tracking-[0.16em] font-bold text-[#8B1E24]">
                    &larr; Swipe Page &rarr;
                  </span>

                  <div className="flex items-center justify-center gap-1.5 sm:gap-2">
                    {NEWSPAPER_PAGES.map((pg, idx) => {
                      const isCurr = idx === currentPage
                      return (
                        <button
                          key={pg.pageNo}
                          type="button"
                          onClick={() => turnToPage(idx)}
                          className={`font-sans text-[10px] uppercase tracking-[0.14em] sm:tracking-[0.16em] px-2.5 sm:px-3 py-1 border transition-colors cursor-pointer ${
                            isCurr
                              ? 'bg-[#8B1E24] text-[#FBF7EE] border-[#8B1E24] font-bold'
                              : 'border-[#1D1916]/35 text-[#1D1916] hover:bg-[#1D1916] hover:text-[#F1E8D6] font-semibold'
                          }`}
                        >
                          <span className="sm:hidden font-bold">{String(idx + 1).padStart(2, '0')}</span>
                          <span className="hidden sm:inline font-bold">{pg.pageNo}:</span>{' '}
                          <span className="hidden md:inline">{pg.shortLabel}</span>
                        </button>
                      )
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={() => turnToPage(currentPage + 1)}
                    aria-label="Turn page"
                    className="hidden sm:inline-flex items-center gap-1.5 font-sans text-[10px] uppercase tracking-[0.18em] font-bold px-3 py-1.5 bg-[#1D1916] text-[#F1E8D6] hover:bg-[#8B1E24] transition-colors cursor-pointer"
                  >
                    <span>Turn Page</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* =================================================
                    PAGE CONTENT BY CURRENTLY OPEN NEWSPAPER SHEET
                    ================================================= */}
                <div className="mt-6 sm:mt-8">
                  {/* PAGE 01: COVER STORY + INDEX TEASERS */}
                  {currentPage === 0 && (
                    <div className="space-y-8">
                      <div className="border-b-2 border-[#1D1916] pb-6">
                        <div className="inline-block bg-[#8B1E24] text-[#FBF7EE] font-sans text-[10px] uppercase tracking-[0.24em] font-bold px-3 py-1 mb-3">
                          Front Page Lead &bull; {leadStory.issueTag}
                        </div>

                        <h3
                          onClick={() => setSelectedWork(leadStory)}
                          className="font-serif font-bold text-3xl sm:text-5xl lg:text-[3.3rem] text-[#1D1916] leading-[1.05] tracking-tight mb-5 cursor-pointer hover:text-[#8B1E24] transition-colors"
                        >
                          {leadStory.title}
                        </h3>

                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
                          <div
                            onClick={() => setSelectedWork(leadStory)}
                            className="lg:col-span-7 cursor-pointer"
                          >
                            <DesiPressPhoto
                              src={leadStory.image}
                              videoSrc={leadStory.video}
                              alt={leadStory.title}
                              caption={leadStory.caption}
                              aspectClass="aspect-[16/9]"
                              stampText={leadStory.dateline}
                            />
                          </div>

                          <div className="lg:col-span-5 flex flex-col justify-between">
                            <div>
                              <p className="font-sans text-[10px] uppercase tracking-[0.2em] font-bold text-[#8B1E24] pb-2 mb-3 border-b border-[#1D1916]/30">
                                {leadStory.byline}
                              </p>

                              <p className="font-serif text-base sm:text-lg text-[#1D1916] leading-relaxed mb-3 font-medium first-letter:font-serif first-letter:font-bold first-letter:text-5xl first-letter:float-left first-letter:mr-2.5 first-letter:leading-none first-letter:text-[#8B1E24]">
                                {leadStory.summary}
                              </p>

                              <p className="font-sans text-xs sm:text-[13px] text-[#2B2420] leading-[1.8] mb-4">
                                {leadStory.articleBody}
                              </p>
                            </div>

                            <div className="pt-3 border-t border-[#1D1916]/30 flex flex-wrap items-center justify-between gap-3">
                              <button
                                type="button"
                                onClick={() => setSelectedWork(leadStory)}
                                className="inline-flex items-center gap-1.5 font-sans text-[10px] uppercase tracking-[0.2em] font-bold text-[#8B1E24] hover:text-[#1D1916] cursor-pointer"
                              >
                                <span>Full Clipping</span>
                                <ArrowRight className="w-3.5 h-3.5" />
                              </button>

                              <a
                                href={leadStory.sources[0].url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 font-sans text-[10px] uppercase tracking-wider font-bold text-[#1D1916] hover:text-[#8B1E24]"
                              >
                                <span>{leadStory.sources[0].label}</span>
                                <ExternalLink className="w-3 h-3" />
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Inside This Issue Quick Page-Turn Index Boxes */}
                      <div>
                        <span className="font-sans text-[10px] uppercase tracking-[0.24em] font-bold text-[#8B1E24] block mb-3">
                          Inside This Issue &mdash; Click Any Desk to Turn Page
                        </span>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <button
                            type="button"
                            onClick={() => turnToPage(1)}
                            className="text-left border border-[#1D1916] bg-[#EAE0CA]/75 hover:bg-[#1D1916] hover:text-[#F1E8D6] p-4 transition-colors cursor-pointer group"
                          >
                            <span className="font-sans text-[9px] uppercase tracking-[0.2em] font-bold text-[#8B1E24] group-hover:text-[#EEDFBE] block">
                              Turn to Page 02 &rarr;
                            </span>
                            <h4 className="font-serif font-bold text-xl mt-1">
                              Bikash Mela, Krushi Mela 2026 &amp; Congress Meeting
                            </h4>
                            <p className="font-sans text-[11px] opacity-80 mt-1">
                              Government exhibition, agricultural fair &amp; Sept 2026 district assembly.
                            </p>
                          </button>

                          <button
                            type="button"
                            onClick={() => turnToPage(2)}
                            className="text-left border border-[#1D1916] bg-[#EAE0CA]/75 hover:bg-[#1D1916] hover:text-[#F1E8D6] p-4 transition-colors cursor-pointer group"
                          >
                            <span className="font-sans text-[9px] uppercase tracking-[0.2em] font-bold text-[#8B1E24] group-hover:text-[#EEDFBE] block">
                              Turn to Page 03 &rarr;
                            </span>
                            <h4 className="font-serif font-bold text-xl mt-1">
                              Durga Puja, Biswakarma &amp; Ganesh Pandals
                            </h4>
                            <p className="font-sans text-[11px] opacity-80 mt-1">
                              Major festival illuminations in Ambadola, Damanjodi &amp; Rayagada.
                            </p>
                          </button>

                          <button
                            type="button"
                            onClick={() => turnToPage(3)}
                            className="text-left border border-[#1D1916] bg-[#EAE0CA]/75 hover:bg-[#1D1916] hover:text-[#F1E8D6] p-4 transition-colors cursor-pointer group"
                          >
                            <span className="font-sans text-[9px] uppercase tracking-[0.2em] font-bold text-[#8B1E24] group-hover:text-[#EEDFBE] block">
                              Turn to Page 04 &rarr;
                            </span>
                            <h4 className="font-serif font-bold text-xl mt-1">
                              Destination Weddings &amp; Sangeet Supplement
                            </h4>
                            <p className="font-sans text-[11px] opacity-80 mt-1">
                              Across Rayagada, Gunupur, Vizianagaram &amp; Visakhapatnam.
                            </p>
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* PAGE 02: PUBLIC & CIVIC COMMISSIONS */}
                  {currentPage === 1 && (
                    <div className="space-y-6">
                      <div className="bg-[#1D1916] text-[#F1E8D6] px-4 py-2 flex flex-wrap items-center justify-between gap-2">
                        <h3 className="font-serif font-bold text-xl sm:text-2xl uppercase tracking-[0.12em]">
                          Public &amp; Civic Commissions
                        </h3>
                        <span className="font-sans text-[10px] uppercase tracking-[0.22em] text-[#EEDFBE]">
                          Rayagada District Desk
                        </span>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-7 md:gap-0 md:divide-x md:divide-[#1D1916]/40">
                        {publicDispatches.map((item, idx) => (
                          <article
                            key={item.id}
                            onClick={() => setSelectedWork(item)}
                            className={`group cursor-pointer flex flex-col justify-between ${
                              idx === 0 ? 'md:pr-6' : idx === 1 ? 'md:px-6' : 'md:pl-6'
                            }`}
                          >
                            <div>
                              <div className="flex items-center justify-between gap-2 mb-2">
                                <span className="font-sans text-[9px] uppercase tracking-[0.2em] font-bold bg-[#8B1E24] text-[#FBF7EE] px-2 py-0.5">
                                  {item.issueTag}
                                </span>
                                <span className="font-sans text-[9px] uppercase font-bold text-[#3D332D]">
                                  {item.dateline}
                                </span>
                              </div>

                              <h4 className="font-serif font-bold text-2xl text-[#1D1916] leading-snug mb-2 group-hover:text-[#8B1E24] transition-colors">
                                {item.title}
                              </h4>

                              <p className="font-sans text-[10px] italic text-[#4D3D3B] mb-3">
                                {item.byline}
                              </p>

                              <DesiPressPhoto
                                src={item.image}
                                videoSrc={item.video}
                                alt={item.title}
                                caption={item.caption}
                                aspectClass="aspect-[16/10]"
                                objectPosition={item.objectPosition}
                              />

                              <p className="font-serif text-sm sm:text-base text-[#1D1916] leading-relaxed mt-3 mb-2 font-medium first-letter:font-bold first-letter:text-3xl first-letter:float-left first-letter:mr-2 first-letter:leading-none first-letter:text-[#8B1E24]">
                                {item.summary}
                              </p>

                              <p className="font-sans text-xs text-[#2B2420] leading-[1.75] mb-4">
                                {item.articleBody}
                              </p>
                            </div>

                            <div className="pt-2.5 border-t border-[#1D1916]/25 flex items-center justify-between">
                              <span className="inline-flex items-center gap-1 font-sans text-[10px] uppercase tracking-[0.18em] font-bold text-[#8B1E24]">
                                <span>Full Clipping</span>
                                <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-1" />
                              </span>
                              <span className="font-sans text-[9px] uppercase font-semibold text-[#3D332D]">
                                {item.location}
                              </span>
                            </div>
                          </article>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* PAGE 03: MAJOR RELIGIOUS & COMMUNITY FESTIVALS */}
                  {currentPage === 2 && (
                    <div className="space-y-6">
                      <div className="bg-[#8B1E24] text-[#FBF7EE] px-4 py-2 flex flex-wrap items-center justify-between gap-2">
                        <h3 className="font-serif font-bold text-xl sm:text-2xl uppercase tracking-[0.12em]">
                          Major Religious &amp; Community Festivals
                        </h3>
                        <span className="font-sans text-[10px] uppercase tracking-[0.22em]">
                          Ambadola &bull; Damanjodi &bull; Rayagada
                        </span>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-7 md:gap-0 md:divide-x md:divide-[#1D1916]/40">
                        {festivalStories.map((fest, idx) => (
                          <article
                            key={fest.id}
                            onClick={() => setSelectedWork(fest)}
                            className={`group cursor-pointer flex flex-col justify-between ${
                              idx === 0 ? 'md:pr-6' : idx === 1 ? 'md:px-6' : 'md:pl-6'
                            }`}
                          >
                            <div>
                              <span className="font-sans text-[9px] uppercase tracking-[0.22em] font-bold text-[#8B1E24] block mb-1">
                                {fest.issueTag} &bull; {fest.location}
                              </span>

                              <h4 className="font-serif font-bold text-2xl text-[#1D1916] leading-snug mb-2 group-hover:text-[#8B1E24] transition-colors">
                                {fest.title}
                              </h4>

                              <p className="font-sans text-[10px] italic text-[#4D3D3B] mb-3">
                                {fest.byline}
                              </p>

                              <DesiPressPhoto
                                src={fest.image}
                                alt={fest.title}
                                caption={fest.caption}
                                aspectClass="aspect-[16/10]"
                                objectPosition={fest.objectPosition}
                              />

                              <p className="font-serif text-sm sm:text-base text-[#1D1916] leading-relaxed mt-3 mb-2 font-medium first-letter:font-bold first-letter:text-3xl first-letter:float-left first-letter:mr-2 first-letter:leading-none first-letter:text-[#8B1E24]">
                                {fest.summary}
                              </p>

                              <p className="font-sans text-xs text-[#2B2420] leading-[1.75] mb-4">
                                {fest.articleBody}
                              </p>
                            </div>

                            <div className="pt-2.5 border-t border-[#1D1916]/25 flex items-center justify-between">
                              <span className="inline-flex items-center gap-1 font-sans text-[10px] uppercase tracking-[0.18em] font-bold text-[#1D1916] group-hover:text-[#8B1E24]">
                                <span>Open Festival Report</span>
                                <ArrowRight className="w-3 h-3" />
                              </span>
                              <span className="font-sans text-[9px] uppercase font-bold text-[#8B1E24]">
                                {fest.dateline}
                              </span>
                            </div>
                          </article>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* PAGE 04: NOTABLE PRIVATE CELEBRATIONS & PRESS NOTICE */}
                  {currentPage === 3 && (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
                      <article
                        onClick={() => setSelectedWork(privateStory)}
                        className="lg:col-span-9 border border-[#1D1916] bg-[#EAE0CA]/65 p-5 sm:p-7 grid grid-cols-1 sm:grid-cols-12 gap-6 items-center cursor-pointer group"
                      >
                        <div className="sm:col-span-6 space-y-4">
                          <span className="inline-block bg-[#8B1E24] text-[#FBF7EE] font-sans text-[9px] uppercase tracking-[0.2em] font-bold px-2.5 py-0.5">
                            Notable Private Celebrations
                          </span>

                          <h3 className="font-serif font-bold text-3xl sm:text-4xl text-[#1D1916] leading-tight group-hover:text-[#8B1E24] transition-colors">
                            {privateStory.title}
                          </h3>

                          <p className="font-serif text-base text-[#1D1916] leading-relaxed font-medium first-letter:font-bold first-letter:text-4xl first-letter:float-left first-letter:mr-2 first-letter:leading-none first-letter:text-[#8B1E24]">
                            {privateStory.summary}
                          </p>

                          <p className="font-sans text-xs sm:text-[13px] text-[#2B2420] leading-[1.8]">
                            {privateStory.articleBody}
                          </p>

                          <div className="flex items-start gap-1.5 font-sans text-[10px] font-bold uppercase tracking-wider text-[#1D1916]">
                            <MapPin className="w-3.5 h-3.5 text-[#8B1E24] shrink-0 mt-0.5" />
                            <span>{privateStory.location}</span>
                          </div>

                          <span className="inline-flex items-center gap-1.5 font-sans text-[10px] uppercase tracking-[0.2em] font-bold text-[#8B1E24]">
                            <span>Read Full Supplement</span>
                            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                          </span>
                        </div>

                        <div className="sm:col-span-6 grid grid-cols-1 gap-4">
                          <DesiPressPhoto
                            src={privateStory.image}
                            alt="Destination Weddings"
                            caption="Crystal-lit bridal aisle & floral mandap architecture"
                            aspectClass="aspect-[16/10]"
                          />
                          <DesiPressPhoto
                            src={privateStory.secondaryImage}
                            alt="Sangeet & Haldi Nights"
                            caption="Lush botanical Sangeet lounges & evening choreography"
                            aspectClass="aspect-[16/10]"
                          />
                        </div>
                      </article>

                      {/* Classic Desi Classified / Press Notice Box ("Suchana Box") */}
                      <aside className="lg:col-span-3 border-2 border-double border-[#1D1916] p-5 bg-[#E6DAC0] flex flex-col justify-between text-center">
                        <div>
                          <span className="font-sans text-[9px] uppercase tracking-[0.25em] font-bold text-[#8B1E24] border-b border-[#1D1916]/40 pb-1.5 block">
                            Public &amp; Press Notice
                          </span>
                          <h4 className="font-serif font-bold text-xl text-[#1D1916] mt-3 leading-tight">
                            Brahma Events &amp; Traders
                          </h4>
                          <p className="font-sans text-xs text-[#2B2420] leading-relaxed mt-2">
                            Managing Weddings, Haldi, Sangeet, Civic Assemblies &amp; Temple Festival Pandals since Feb 2012.
                          </p>
                          <div className="mt-4 pt-3 border-t border-[#1D1916]/25 font-sans text-[10px] uppercase tracking-wider text-[#3D332D] space-y-1">
                            <p className="font-bold text-[#1D1916]">Operating Units</p>
                            <p>Brahma Events</p>
                            <p>Brahma Traders &amp; Events</p>
                            <p>Sri Sai Decorators</p>
                          </div>
                        </div>

                        <div className="mt-5 pt-4 border-t border-dashed border-[#1D1916]/50 space-y-2">
                          <a
                            href="https://www.instagram.com/brahma_events_rayagada/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-1.5 w-full py-2.5 bg-[#1D1916] text-[#F1E8D6] hover:bg-[#8B1E24] font-sans text-[10px] uppercase tracking-[0.18em] font-bold transition-colors"
                          >
                            <span>Instagram Press</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                          <a
                            href="https://www.facebook.com/brahmatradersandevents/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-1.5 w-full py-2.5 border border-[#1D1916] text-[#1D1916] hover:bg-[#1D1916] hover:text-[#F1E8D6] font-sans text-[10px] uppercase tracking-[0.18em] font-bold transition-colors"
                          >
                            <span>Facebook Archive</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        </div>
                      </aside>
                    </div>
                  )}
                </div>

                {/* Newspaper Page Footer */}
                <footer className="mt-8 pt-3 border-t-[3px] border-double border-[#1D1916] flex flex-wrap items-center justify-between gap-3 font-sans text-[10px] uppercase tracking-[0.2em] font-bold text-[#3D332D]">
                  <span>
                    {activePageMeta.pageNo} OF 04 &bull; Brahma Events, Brahma Traders &amp; Sri Sai Decorators
                  </span>
                  <span className="sm:hidden text-[#8B1E24] font-bold">
                    &larr; Swipe to slide pages &rarr;
                  </span>
                  <button
                    type="button"
                    onClick={() => turnToPage(currentPage + 1)}
                    className="hidden sm:inline-flex items-center gap-1.5 text-[#8B1E24] hover:text-[#1D1916] font-bold cursor-pointer"
                  >
                    <span>Turn to Next Page</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </footer>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </Container>

      {/* Bottom Reverse Press-Wire Ticker */}
      <div className="relative z-10 border-y border-[#1D1916] bg-[#EFE5D1] py-2 mt-10 sm:mt-12 overflow-hidden shadow-md">
        <div ref={bottomWireRef} className="flex w-max whitespace-nowrap items-center">
          {[...PRESS_WIRE_ITEMS, ...PRESS_WIRE_ITEMS].map((item, idx) => (
            <span
              key={`bottom-wire-${idx}`}
              className="inline-flex items-center gap-3 px-4 font-sans text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[#1D1916] font-bold"
            >
              <span className="text-[#8B1E24]">&#9670;</span>
              <span>{item}</span>
            </span>
          ))}
        </div>
      </div>

      {/* NEWSPAPER ARTICLE CLIPPING READER MODAL */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {selectedWork && (
              <div className="fixed inset-0 z-[999] flex items-center justify-center p-4 sm:p-6 lg:p-10">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setSelectedWork(null)}
                  className="absolute inset-0 bg-[#140408]/90 backdrop-blur-sm"
                />

                <motion.div
                  data-lenis-prevent
                  initial={{ opacity: 0, y: 20, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 20, scale: 0.97 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className="relative z-10 w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-[#F1E8D6] text-[#1D1916] border-[3px] border-[#1D1916] p-1.5 shadow-2xl no-scrollbar"
                >
                  <div className="border border-[#1D1916]">
                    <div className="sticky top-0 z-20 flex items-center justify-between px-5 sm:px-8 py-3 bg-[#E9DEC7] border-b-2 border-[#1D1916]">
                      <span className="font-sans text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-[#8B1E24] font-bold">
                        The Brahma Samachar &bull; {selectedWork.categoryLabel}
                      </span>

                      <div className="flex items-center gap-2">
                        <div className="flex items-center border border-[#1D1916]">
                          <button
                            type="button"
                            onClick={() => stepWork('prev')}
                            aria-label="Previous report"
                            className="p-1.5 text-[#1D1916] hover:bg-[#1D1916] hover:text-[#F1E8D6] transition-colors cursor-pointer"
                          >
                            <ChevronLeft className="w-4 h-4" />
                          </button>
                          <span className="px-2.5 font-sans text-[10px] font-bold uppercase tracking-wider text-[#1D1916] border-x border-[#1D1916]">
                            {TOP_WORKS.findIndex((x) => x.id === selectedWork.id) + 1} /{' '}
                            {TOP_WORKS.length}
                          </span>
                          <button
                            type="button"
                            onClick={() => stepWork('next')}
                            aria-label="Next report"
                            className="p-1.5 text-[#1D1916] hover:bg-[#1D1916] hover:text-[#F1E8D6] transition-colors cursor-pointer"
                          >
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => setSelectedWork(null)}
                          aria-label="Close chronicle article"
                          className="p-1.5 text-[#1D1916] hover:text-[#8B1E24] transition-colors cursor-pointer"
                        >
                          <X className="w-5 h-5" />
                        </button>
                      </div>
                    </div>

                    <div className="p-5 sm:p-8 space-y-5">
                      <DesiPressPhoto
                        src={selectedWork.image}
                        videoSrc={selectedWork.video}
                        videoControls
                        alt={selectedWork.title}
                        caption={selectedWork.caption}
                        aspectClass="aspect-[16/9]"
                        objectPosition={selectedWork.objectPosition}
                      />

                      <div className="flex flex-wrap items-center justify-between gap-2 border-y border-[#1D1916]/35 py-2">
                        <span className="font-sans text-[10px] uppercase tracking-[0.2em] text-[#8B1E24] font-bold">
                          {selectedWork.issueTag} &bull; {selectedWork.location}
                        </span>
                        <span className="font-sans text-[10px] font-bold uppercase tracking-wider text-[#3D332D]">
                          {selectedWork.dateline}
                        </span>
                      </div>

                      <h3 className="font-serif font-bold text-3xl sm:text-4xl text-[#1D1916] leading-tight">
                        {selectedWork.title}
                      </h3>

                      <p className="font-sans text-[11px] italic text-[#4D3D3B]">
                        {selectedWork.byline}
                      </p>

                      <p className="font-serif text-base sm:text-lg text-[#1D1916] leading-relaxed font-medium">
                        {selectedWork.summary}
                      </p>

                      <p className="font-sans text-sm text-[#2B2420] leading-[1.85]">
                        {selectedWork.articleBody}
                      </p>

                      {selectedWork.sources?.length > 0 && (
                        <div className="pt-4 border-t border-[#1D1916]/25">
                          <span className="font-sans text-[10px] uppercase tracking-[0.2em] font-bold text-[#3D332D] block mb-2.5">
                            Press &amp; Social Archives
                          </span>
                          <div className="flex flex-wrap gap-3">
                            {selectedWork.sources.map((src) => (
                              <a
                                key={src.url}
                                href={src.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 border border-[#1D1916] hover:bg-[#1D1916] hover:text-[#F1E8D6] text-xs font-sans font-semibold text-[#1D1916] transition-colors"
                              >
                                <span>{src.label}</span>
                                <ExternalLink className="w-3 h-3" />
                              </a>
                            ))}
                          </div>
                        </div>
                      )}

                      <div className="pt-4 flex flex-wrap items-center justify-between gap-3 border-t-2 border-[#1D1916]">
                        <a
                          href={`https://wa.me/${BRAND_INFO.contact.whatsapp}?text=${encodeURIComponent(
                            `Namaste Brahma Events, I saw your Samachar feature on "${selectedWork.title}" (${selectedWork.location}) and would like to enquire for an upcoming event.`
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2.5 px-6 py-3 bg-[#8B1E24] hover:bg-[#1D1916] text-[#FBF7EE] font-sans text-xs uppercase tracking-[0.2em] font-bold transition-colors"
                        >
                          <span>Book Similar Event Setup</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </a>

                        <button
                          type="button"
                          onClick={() => setSelectedWork(null)}
                          className="px-4 py-2 font-sans text-xs uppercase tracking-wider font-bold text-[#1D1916] hover:text-[#8B1E24] cursor-pointer"
                        >
                          Close Edition
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  )
}
