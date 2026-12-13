import { useState, useEffect, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Crown,
  Flower2,
  Layers,
  Sparkles,
  X,
} from 'lucide-react'
import IMAGES from '../../config/images'
import { clamp } from '../../utils/legacyMotionSolver'

gsap.registerPlugin(ScrollTrigger)

const ARTISTRY_ITEMS = [
  {
    key: 'lighting',
    eyebrow: 'Lighting',
    icon: Sparkles,
    data: IMAGES.artistry.lighting,
    badgeLabel: 'Atmosphere & Glow',
  },
  {
    key: 'floral',
    eyebrow: 'Botanicals',
    icon: Flower2,
    data: IMAGES.artistry.floral,
    badgeLabel: 'Sacred Floristry',
  },
  {
    key: 'mandap',
    eyebrow: 'Architecture',
    icon: Crown,
    data: IMAGES.artistry.mandap,
    badgeLabel: 'Palace Craftsmanship',
  },
  {
    key: 'stage',
    eyebrow: 'Production',
    icon: Layers,
    data: IMAGES.artistry.stage,
    badgeLabel: 'Grand Scenography',
  },
]

const RING_SIZE = 8
const THETA_STEP = (Math.PI * 2) / RING_SIZE
const RING_CARDS = Array.from({ length: RING_SIZE }, (_, idx) => {
  const base = ARTISTRY_ITEMS[idx % ARTISTRY_ITEMS.length]
  return {
    ...base,
    uid: `${base.key}-${idx}`,
    ringIdx: idx,
    origIdx: idx % ARTISTRY_ITEMS.length,
  }
})

// Consistent Royal Burgundy card theme across every slot (never changes colors when centered)
const CARD_WAVE_FILL = '#2D0A15'
const CARD_BODY_GRADIENT =
  'linear-gradient(170deg, #320C18 0%, #240710 62%, #170309 100%)'
const CARD_MEDALLION_BG = '#3A101E'

export default function ArtistryCarousel() {
  const [activeSlot, setActiveSlot] = useState(1)
  const [hoveredSlot, setHoveredSlot] = useState(-1)
  const [inspectItem, setInspectItem] = useState(null)
  const [isMobileView, setIsMobileView] = useState(
    () => typeof window !== 'undefined' && window.innerWidth < 640
  )

  const sectionStageRef = useRef(null)
  const cylinderTrackRef = useRef(null)
  const cardRefs = useRef([])

  const hoveredSlotRef = useRef(-1)
  const activeSlotRef = useRef(1)
  const inspectItemRef = useRef(null)
  const reducedMotionRef = useRef(false)

  const cylinderRef = useRef({
    phase: 1,
    scrollPhaseOffset: 0,
    cruiseFactor: 1,
    baseSpeed: 0.28, // Gentle, stately cylindrical rotation
    stageWidth: 1200,
    isDragging: false,
    dragAxis: null,
    dragStartX: 0,
    dragStartY: 0,
    dragLastX: 0,
    dragVelocity: 0,
  })

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined
    const mq = window.matchMedia('(max-width: 639px)')
    const onChange = (e) => setIsMobileView(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const manualTweenRef = useRef(null)
  const cruiseTweenRef = useRef(null)

  useEffect(() => {
    hoveredSlotRef.current = hoveredSlot
    const targetCruise = hoveredSlot >= 0 || inspectItem ? 0 : 1
    cruiseTweenRef.current?.kill()
    cruiseTweenRef.current = gsap.to(cylinderRef.current, {
      cruiseFactor: targetCruise,
      duration: 0.65,
      ease: 'power2.out',
    })
  }, [hoveredSlot, inspectItem])

  useEffect(() => {
    inspectItemRef.current = inspectItem
  }, [inspectItem])

  // Escape & Lenis lock for Craft Detail Modal
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setInspectItem(null)
    }
    if (inspectItem) {
      document.body.style.overflow = 'hidden'
      window.__lenis?.stop()
      window.addEventListener('keydown', onKeyDown)
    } else {
      document.body.style.overflow = 'unset'
      window.__lenis?.start()
    }
    return () => {
      document.body.style.overflow = 'unset'
      window.__lenis?.start()
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [inspectItem])

  const measureStage = useCallback(() => {
    const el = sectionStageRef.current
    if (!el) return
    const w = el.clientWidth
    if (w > 0) cylinderRef.current.stageWidth = w
  }, [])

  // GSAP ScrollTrigger: smooth entrance + scrubbed cylindrical scroll rotation + ResizeObserver
  useEffect(() => {
    const el = sectionStageRef.current
    const track = cylinderTrackRef.current
    if (!el || !track) return undefined

    const mq =
      typeof window !== 'undefined' && window.matchMedia
        ? window.matchMedia('(prefers-reduced-motion: reduce)')
        : null
    reducedMotionRef.current = Boolean(mq?.matches)
    const onReducedChange = (e) => {
      reducedMotionRef.current = e.matches
    }
    mq?.addEventListener('change', onReducedChange)

    measureStage()
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(() => measureStage()) : null
    ro?.observe(el)
    window.addEventListener('resize', measureStage)

    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        // Silky stage entry
        gsap.fromTo(
          track,
          { opacity: 0, y: 36, scale: 0.96 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 1.0,
            ease: 'power3.out',
            clearProps: 'opacity,transform',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true,
              refreshPriority: 2,
            },
          }
        )

        // Smooth GSAP scrubbed cylindrical turn synchronized with page scroll
        const scrollProxy = { offset: 0 }
        gsap.to(scrollProxy, {
          offset: 1.35,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.25,
            invalidateOnRefresh: true,
            refreshPriority: 1,
            onUpdate: () => {
              cylinderRef.current.scrollPhaseOffset = scrollProxy.offset
            },
          },
        })
      }, sectionStageRef)

      return () => ctx.revert()
    })

    return () => {
      mq?.removeEventListener('change', onReducedChange)
      ro?.disconnect()
      window.removeEventListener('resize', measureStage)
      mm.revert()
    }
  }, [measureStage])

  // Pure GSAP Ticker 3D Cylindrical Carousel Loop
  useEffect(() => {
    const updateCylinder = (_time, deltaMs) => {
      const dt = Math.min(0.05, Math.max(0.001, (deltaMs || 16.67) / 1000))
      const cyl = cylinderRef.current
      const w = cyl.stageWidth || 1200

      const isMobile = w < 640
      const isTablet = w >= 640 && w < 1024

      // Cylinder radius & depth tuned per viewport; mobile uses wide non-overlapping 2.5D arc
      const radiusX = isMobile ? Math.max(305, w * 0.92) : isTablet ? 410 : 510
      const radiusZ = isMobile ? 0 : isTablet ? 300 : 370

      if (!reducedMotionRef.current && !cyl.isDragging) {
        cyl.phase += cyl.baseSpeed * cyl.cruiseFactor * dt + cyl.dragVelocity * dt
        cyl.dragVelocity *= Math.exp(-5.2 * dt)
      }

      const combinedPhase = cyl.phase + (reducedMotionRef.current ? 0 : cyl.scrollPhaseOffset)
      const wrappedPhase = ((combinedPhase % RING_SIZE) + RING_SIZE) % RING_SIZE
      const nearestSlot = Math.round(wrappedPhase) % RING_SIZE

      if (nearestSlot !== activeSlotRef.current) {
        activeSlotRef.current = nearestSlot
        setActiveSlot(nearestSlot)
      }

      for (let i = 0; i < RING_SIZE; i += 1) {
        const el = cardRefs.current[i]
        if (!el) continue

        let rel = i - wrappedPhase
        if (rel > RING_SIZE / 2) rel -= RING_SIZE
        if (rel < -RING_SIZE / 2) rel += RING_SIZE

        const angleRad = rel * THETA_STEP
        const angleDeg = (angleRad * 180) / Math.PI
        const cosA = Math.cos(angleRad)
        const sinA = Math.sin(angleRad)

        // True circular cylindrical positions on desktop/tablet; non-overlapping arc on mobile
        const xPos = sinA * radiusX
        const zPos = isMobile ? 0 : (cosA - 1) * radiusZ
        const yPos = (1 - Math.max(0, cosA)) * (isMobile ? 16 : 14)

        // Uniform perspective scale so center stays crisp and wings curve softly back
        const scale = isMobile
          ? clamp(0.76 + 0.24 * Math.max(0, cosA), 0.76, 1.0)
          : clamp(0.68 + 0.34 * ((cosA + 1) * 0.5), 0.68, 1.02)

        // Subtle rotation on mobile (no Z-plane intersection), full cylindrical Y turn on larger screens
        const rotY = isMobile ? angleDeg * 0.35 : angleDeg * 0.82

        // On mobile, fade out back/far-side cards cleanly before they can wrap behind center
        let opacity = 1
        if (isMobile) {
          opacity = cosA < 0.72 ? clamp((cosA - 0.18) / 0.54, 0, 1) : 1
        } else if (cosA < 0.38) {
          opacity = clamp((cosA + 0.38) / 0.76, 0, 1)
        }

        const zIndex = Math.round(60 + cosA * 40)

        el.style.transform = isMobile
          ? `translate3d(${xPos.toFixed(2)}px, ${yPos.toFixed(2)}px, 0px) rotateY(${rotY.toFixed(
              2
            )}deg) scale(${scale.toFixed(4)})`
          : `translate3d(${xPos.toFixed(2)}px, ${yPos.toFixed(2)}px, ${zPos.toFixed(
              2
            )}px) rotateY(${rotY.toFixed(2)}deg) scale(${scale.toFixed(4)})`
        el.style.zIndex = String(zIndex)
        el.style.opacity = opacity.toFixed(3)
        el.style.visibility = opacity <= 0.01 ? 'hidden' : 'visible'
        el.style.pointerEvents =
          (isMobile ? cosA > 0.55 : cosA > 0.2) && opacity > 0.25 ? 'auto' : 'none'
      }
    }

    gsap.ticker.add(updateCylinder)
    return () => {
      gsap.ticker.remove(updateCylinder)
      manualTweenRef.current?.kill()
      cruiseTweenRef.current?.kill()
    }
  }, [])

  const animatePhaseDelta = (delta) => {
    const cyl = cylinderRef.current
    manualTweenRef.current?.kill()
    const targetPhase = Math.round(cyl.phase + delta)
    manualTweenRef.current = gsap.to(cyl, {
      phase: targetPhase,
      duration: 1.05,
      ease: 'power3.out',
    })
  }

  const jumpToDot = (origIdx) => {
    const cyl = cylinderRef.current
    const totalNow = cyl.phase + cyl.scrollPhaseOffset
    const wrapped = ((totalNow % RING_SIZE) + RING_SIZE) % RING_SIZE
    let bestDiff = 999
    for (const candidate of [origIdx, origIdx + 4]) {
      let diff = candidate - wrapped
      if (diff > RING_SIZE / 2) diff -= RING_SIZE
      if (diff < -RING_SIZE / 2) diff += RING_SIZE
      if (Math.abs(diff) < Math.abs(bestDiff)) bestDiff = diff
    }
    manualTweenRef.current?.kill()
    manualTweenRef.current = gsap.to(cyl, {
      phase: cyl.phase + bestDiff,
      duration: 1.1,
      ease: 'power3.out',
    })
  }

  const handleCardAction = (card, isCenter) => {
    if (isCenter) {
      setInspectItem(card)
      return
    }
    const cyl = cylinderRef.current
    const totalNow = cyl.phase + cyl.scrollPhaseOffset
    const wrapped = ((totalNow % RING_SIZE) + RING_SIZE) % RING_SIZE
    let diff = card.ringIdx - wrapped
    if (diff > RING_SIZE / 2) diff -= RING_SIZE
    if (diff < -RING_SIZE / 2) diff += RING_SIZE
    animatePhaseDelta(diff)
  }

  const handlePointerDown = (e) => {
    if (e.target.closest('button')) return
    manualTweenRef.current?.kill()
    const cyl = cylinderRef.current
    cyl.isDragging = true
    cyl.dragAxis = e.pointerType === 'mouse' ? 'x' : null
    cyl.dragStartX = e.clientX
    cyl.dragStartY = e.clientY
    cyl.dragLastX = e.clientX
    cyl.dragVelocity = 0
  }

  const handlePointerMove = (e) => {
    const cyl = cylinderRef.current
    if (!cyl.isDragging) return
    if (!cyl.dragAxis) {
      const totalDx = Math.abs(e.clientX - cyl.dragStartX)
      const totalDy = Math.abs(e.clientY - cyl.dragStartY)
      if (totalDx > 8 && totalDx > totalDy * 1.15) {
        cyl.dragAxis = 'x'
        cyl.dragLastX = e.clientX
      } else if (totalDy > 8) {
        cyl.dragAxis = 'y'
        cyl.isDragging = false
        return
      } else {
        return
      }
    }
    if (cyl.dragAxis !== 'x') return

    const dx = e.clientX - cyl.dragLastX
    cyl.dragLastX = e.clientX
    const deltaPhase = -dx / (isMobileView ? 190 : 250)
    cyl.phase += deltaPhase
    cyl.dragVelocity = clamp(deltaPhase * 16, -5, 5)
  }

  const handlePointerUp = () => {
    cylinderRef.current.isDragging = false
    cylinderRef.current.dragAxis = null
  }

  const activeCategoryIdx = activeSlot % ARTISTRY_ITEMS.length

  return (
    <div className="relative mt-2 sm:mt-4">
      {/* 3D Cylindrical Perspective Stage */}
      <div
        ref={sectionStageRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onPointerLeave={() => {
          handlePointerUp()
          setHoveredSlot(-1)
        }}
        style={{ perspective: isMobileView ? '1200px' : '1650px' }}
        className="relative w-full h-[420px] sm:h-[490px] lg:h-[525px] flex items-center justify-center overflow-hidden select-none touch-pan-y cursor-grab active:cursor-grabbing"
      >
        {/* Soft Luxury Stage Shadow & Architectural Gold Horizon Arc */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-10 left-1/2 -translate-x-1/2 w-[320px] sm:w-[540px] h-12 rounded-full bg-[#35151F]/15 blur-2xl"
        />
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 60"
          preserveAspectRatio="none"
          className="pointer-events-none absolute bottom-1 inset-x-0 w-full h-10 opacity-85"
        >
          <defs>
            <linearGradient id="artistryFloorGold" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(197,163,107,0)" />
              <stop offset="25%" stopColor="rgba(197,163,107,0.5)" />
              <stop offset="50%" stopColor="rgba(218,186,125,0.9)" />
              <stop offset="75%" stopColor="rgba(197,163,107,0.5)" />
              <stop offset="100%" stopColor="rgba(197,163,107,0)" />
            </linearGradient>
          </defs>
          <path
            d="M 20 8 Q 600 58 1180 8"
            fill="none"
            stroke="url(#artistryFloorGold)"
            strokeWidth="1.75"
          />
        </svg>

        {/* Left Arrow Control */}
        <button
          type="button"
          onClick={() => animatePhaseDelta(-1)}
          aria-label="Previous artistry craft"
          className="hidden sm:flex items-center justify-center absolute left-3 lg:left-6 z-50 w-11 h-11 rounded-full border border-[#C5A36B]/70 bg-[#FAF5EC]/90 backdrop-blur-md text-[#35151F] shadow-[0_8px_24px_rgba(53,21,31,0.12)] hover:bg-[#35151F] hover:text-[#F7F2E9] hover:border-[#35151F] transition-all duration-300 cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        {/* Right Arrow Control */}
        <button
          type="button"
          onClick={() => animatePhaseDelta(1)}
          aria-label="Next artistry craft"
          className="hidden sm:flex items-center justify-center absolute right-3 lg:right-6 z-50 w-11 h-11 rounded-full border border-[#C5A36B]/70 bg-[#FAF5EC]/90 backdrop-blur-md text-[#35151F] shadow-[0_8px_24px_rgba(53,21,31,0.12)] hover:bg-[#35151F] hover:text-[#F7F2E9] hover:border-[#35151F] transition-all duration-300 cursor-pointer"
        >
          <ChevronRight className="w-4 h-4" />
        </button>

        {/* 3D Cylindrical Track Wrapper */}
        <div
          ref={cylinderTrackRef}
          style={isMobileView ? undefined : { transformStyle: 'preserve-3d' }}
          className="relative w-full h-full flex items-center justify-center"
        >
          {RING_CARDS.map((card) => {
            const isCenter = card.ringIdx === activeSlot
            const Icon = card.icon

            return (
              <div
                key={card.uid}
                ref={(el) => {
                  cardRefs.current[card.ringIdx] = el
                }}
                onMouseEnter={() => setHoveredSlot(card.ringIdx)}
                onMouseLeave={() => setHoveredSlot(-1)}
                className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[236px] sm:w-[295px] lg:w-[320px] h-[355px] sm:h-[405px] lg:h-[430px] will-change-transform [backface-visibility:hidden] ${
                  isMobileView ? '' : '[transform-style:preserve-3d]'
                }`}
              >
                <article
                  onClick={() => handleCardAction(card, isCenter)}
                  className={`relative w-full h-full rounded-2xl overflow-hidden flex flex-col cursor-pointer transition-shadow duration-500 ${
                    isCenter
                      ? 'border border-[#D9B97D]/90 shadow-[0_32px_68px_rgba(36,10,18,0.34),0_0_28px_rgba(197,163,107,0.2)]'
                      : 'border border-[#C5A36B]/55 shadow-[0_20px_44px_rgba(24,8,12,0.28)]'
                  }`}
                >
                  {/* Top Full-Bleed Artistry Photo */}
                  <div className="relative h-[44%] sm:h-[48%] w-full overflow-hidden bg-charcoal-950">
                    <img
                      src={card.data.src}
                      alt={card.data.title}
                      draggable={false}
                      className="w-full h-full object-cover object-center transition-transform duration-700 ease-out hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/5 via-transparent to-black/25" />
                  </div>

                  {/* Consistent Champagne-Gold S-Wave Divider + Medallion (No color swaps) */}
                  <div className="relative -mt-8 z-10 pointer-events-none">
                    <svg
                      viewBox="0 0 400 44"
                      preserveAspectRatio="none"
                      className="w-full h-9 block"
                    >
                      <path
                        d="M0 16 Q100 32 200 10 Q300 32 400 16 L400 44 L0 44 Z"
                        fill={CARD_WAVE_FILL}
                      />
                      <path
                        d="M0 16 Q100 32 200 10 Q300 32 400 16"
                        fill="none"
                        stroke="#D4B57C"
                        strokeWidth="2.2"
                      />
                    </svg>

                    <div
                      style={{ backgroundColor: CARD_MEDALLION_BG }}
                      className="absolute left-1/2 -top-2 -translate-x-1/2 w-11 h-11 rounded-full border border-[#D4B57C] shadow-[0_6px_16px_rgba(0,0,0,0.3)] flex items-center justify-center"
                    >
                      <Icon className="w-4 h-4 text-[#EEDFBE]" />
                    </div>
                  </div>

                  {/* Consistent Royal Burgundy Content Panel Across All Positions */}
                  <div
                    style={{ backgroundImage: CARD_BODY_GRADIENT }}
                    className="relative flex-1 px-4 sm:px-6 pt-2.5 sm:pt-3 pb-4 sm:pb-5 flex flex-col items-center justify-between text-center"
                  >
                    <div>
                      <div className="flex items-center justify-center gap-2.5 mb-1.5 sm:mb-2">
                        <span className="w-5 h-px bg-[#C5A36B]/55" />
                        <span className="font-royal text-[10px] uppercase tracking-[0.22em] font-semibold text-[#D4B57C]">
                          {card.eyebrow}
                        </span>
                        <span className="w-5 h-px bg-[#C5A36B]/55" />
                      </div>

                      <h4 className="font-serif text-lg sm:text-[22px] leading-snug mb-1.5 sm:mb-2 font-normal text-[#F7F2E9]">
                        {card.data.title}
                      </h4>

                      <p className="font-sans text-[11px] sm:text-xs leading-relaxed line-clamp-3 font-light text-[#F7F2E9]/80">
                        {card.data.desc}
                      </p>
                    </div>

                    {/* Consistent Champagne Gold Accent Action */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation()
                        handleCardAction(card, isCenter)
                      }}
                      className={`mt-2 inline-flex items-center gap-2 px-5 py-2 rounded-full font-sans text-[11px] uppercase tracking-[0.18em] transition-all duration-300 cursor-pointer border ${
                        isCenter
                          ? 'bg-[#C5A36B]/18 border-[#D4B57C]/85 text-[#F7F2E9] hover:bg-[#C5A36B] hover:text-[#241A19]'
                          : 'bg-black/20 border-[#C5A36B]/35 text-[#EEDFBE]/85 hover:border-[#D4B57C]'
                      }`}
                    >
                      <span>Explore Craft</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </article>
              </div>
            )
          })}
        </div>
      </div>

      {/* Minimal Architectural Cylindrical Indicators (No Pause/Play clutter) */}
      <div className="mt-3 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => animatePhaseDelta(-1)}
          aria-label="Previous artistry craft mobile"
          className="sm:hidden p-2 rounded-full border border-[#C5A36B]/50 bg-[#FAF5EC] text-[#35151F]"
        >
          <ChevronLeft className="w-3.5 h-3.5" />
        </button>

        <div className="flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-[#C5A36B]/25 bg-[#FAF5EC]/75 backdrop-blur-sm">
          {ARTISTRY_ITEMS.map((item, idx) => {
            const isActive = activeCategoryIdx === idx
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => jumpToDot(idx)}
                aria-label={`Focus ${item.data.title}`}
                className={`h-1.5 rounded-full transition-all duration-500 cursor-pointer ${
                  isActive
                    ? 'w-7 bg-[#35151F]'
                    : 'w-2 bg-[#C5A36B]/45 hover:bg-[#C5A36B]'
                }`}
              />
            )
          })}
        </div>

        <button
          type="button"
          onClick={() => animatePhaseDelta(1)}
          aria-label="Next artistry craft mobile"
          className="sm:hidden p-2 rounded-full border border-[#C5A36B]/50 bg-[#FAF5EC] text-[#35151F]"
        >
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Craft Spotlight Inspection Modal */}
      <AnimatePresence>
        {inspectItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setInspectItem(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />

            <motion.div
              data-lenis-prevent
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 18 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="relative w-full max-w-2xl bg-ivory-50 border-2 border-gold-400/70 rounded-2xl overflow-hidden shadow-[0_30px_80px_rgba(0,0,0,0.65)] z-10"
            >
              <button
                type="button"
                onClick={() => setInspectItem(null)}
                aria-label="Close artistry details"
                className="absolute top-3.5 right-3.5 z-20 p-2 rounded-full bg-burgundy-950/85 text-gold-200 hover:text-white border border-gold-500/40 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="aspect-[16/10] w-full overflow-hidden bg-charcoal-950">
                <img
                  src={inspectItem.data.src}
                  alt={inspectItem.data.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-6 sm:p-8 text-left">
                <span className="font-royal text-[11px] uppercase tracking-royal text-gold-700 font-semibold block mb-1.5">
                  {inspectItem.eyebrow} &bull; {inspectItem.badgeLabel}
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl text-burgundy-950 mb-3">
                  {inspectItem.data.title}
                </h3>
                <p className="font-sans text-sm text-charcoal-700 leading-relaxed mb-6">
                  {inspectItem.data.desc}
                </p>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-gold-500/25">
                  <a
                    href="#contact"
                    onClick={() => setInspectItem(null)}
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-burgundy-900 text-ivory-50 font-sans text-xs uppercase tracking-royal hover:bg-burgundy-800 transition-colors"
                  >
                    <span>Plan This Experience</span>
                    <ArrowRight className="w-3.5 h-3.5 text-gold-300" />
                  </a>

                  <button
                    type="button"
                    onClick={() => setInspectItem(null)}
                    className="px-4 py-2 text-xs font-sans uppercase tracking-wider text-charcoal-700 hover:text-burgundy-900 cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}
