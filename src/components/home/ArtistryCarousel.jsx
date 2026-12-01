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
  Pause,
  Play,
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
    waveColor: '#43121E',
    bodyGradient: 'linear-gradient(165deg, #4B1523 0%, #2B0912 65%, #1B040A 100%)',
    medallionBg: '#3D101B',
    badgeLabel: 'Atmosphere & Glow',
  },
  {
    key: 'floral',
    eyebrow: 'Botanicals',
    icon: Flower2,
    data: IMAGES.artistry.floral,
    waveColor: '#5B1A2B',
    bodyGradient: 'linear-gradient(165deg, #611E30 0%, #380E19 65%, #23060E 100%)',
    medallionBg: '#4C1423',
    badgeLabel: 'Sacred Floristry',
  },
  {
    key: 'mandap',
    eyebrow: 'Architecture',
    icon: Crown,
    data: IMAGES.artistry.mandap,
    waveColor: '#193524',
    bodyGradient: 'linear-gradient(165deg, #1F402C 0%, #112619 65%, #09170E 100%)',
    medallionBg: '#163020',
    badgeLabel: 'Palace Craftsmanship',
  },
  {
    key: 'stage',
    eyebrow: 'Production',
    icon: Layers,
    data: IMAGES.artistry.stage,
    waveColor: '#2B1B33',
    bodyGradient: 'linear-gradient(165deg, #352140 0%, #1D1024 65%, #110816 100%)',
    medallionBg: '#271730',
    badgeLabel: 'Grand Scenography',
  },
]

const RING_SIZE = 8
const RING_CARDS = Array.from({ length: RING_SIZE }, (_, idx) => {
  const base = ARTISTRY_ITEMS[idx % ARTISTRY_ITEMS.length]
  return { ...base, uid: `${base.key}-${idx}`, ringIdx: idx, origIdx: idx % ARTISTRY_ITEMS.length }
})

const IVORY_SPOTLIGHT_WAVE = '#F9EEDB'
const IVORY_SPOTLIGHT_GRADIENT =
  'linear-gradient(170deg, #FFFDF8 0%, #FBF0DC 58%, #F2DEC0 100%)'

export default function ArtistryCarousel() {
  const [isPaused, setIsPaused] = useState(false)
  const [activeSlot, setActiveSlot] = useState(1) // Starts with Botanicals centered between Lighting & Mandap
  const [hoveredSlot, setHoveredSlot] = useState(-1)
  const [inspectItem, setInspectItem] = useState(null)

  const sectionStageRef = useRef(null)
  const cardRefs = useRef([])

  const isPausedRef = useRef(false)
  const hoveredSlotRef = useRef(-1)
  const activeSlotRef = useRef(1)
  const inspectItemRef = useRef(null)
  const reducedMotionRef = useRef(false)
  const introGatherRef = useRef(0.75)
  const introTweenRef = useRef(null)

  const coverflowRef = useRef({
    phase: 1,
    phaseVel: 0,
    nudge: 0,
    speed: 0.58,
    stageWidth: 1200,
    isDragging: false,
    dragLastX: 0,
    dragMomentum: 0,
  })

  useEffect(() => {
    isPausedRef.current = isPaused
  }, [isPaused])

  useEffect(() => {
    hoveredSlotRef.current = hoveredSlot
  }, [hoveredSlot])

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
    if (w > 0) coverflowRef.current.stageWidth = w
  }, [])

  const playOpenCloseIntro = useCallback((startVal = 0.75) => {
    if (reducedMotionRef.current) {
      introGatherRef.current = 0
      return
    }
    introTweenRef.current?.kill()
    const proxy = { val: startVal }
    introGatherRef.current = startVal

    const tl = gsap.timeline({
      onUpdate: () => {
        introGatherRef.current = proxy.val
      },
    })
    tl.to(proxy, { val: -0.15, duration: 0.9, ease: 'power3.inOut' })
      .to(proxy, { val: 0.16, duration: 0.7, ease: 'sine.inOut' })
      .to(proxy, { val: 0, duration: 0.75, ease: 'power2.out' })

    introTweenRef.current = tl
  }, [])

  // GSAP ScrollTrigger Open-Close Entrance + ResizeObserver
  useEffect(() => {
    const el = sectionStageRef.current
    if (!el) return undefined

    const mq =
      typeof window !== 'undefined' && window.matchMedia
        ? window.matchMedia('(prefers-reduced-motion: reduce)')
        : null
    reducedMotionRef.current = Boolean(mq?.matches)
    if (reducedMotionRef.current) introGatherRef.current = 0
    const onReducedChange = (e) => {
      reducedMotionRef.current = e.matches
      if (e.matches) introGatherRef.current = 0
    }
    mq?.addEventListener('change', onReducedChange)

    measureStage()
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(() => measureStage()) : null
    ro?.observe(el)
    window.addEventListener('resize', measureStage)

    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          el,
          { opacity: 0 },
          {
            opacity: 1,
            duration: 0.6,
            ease: 'power2.out',
            clearProps: 'opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true,
              refreshPriority: 2,
              onEnter: () => playOpenCloseIntro(0.75),
            },
          }
        )
      }, sectionStageRef)

      return () => ctx.revert()
    })

    return () => {
      mq?.removeEventListener('change', onReducedChange)
      ro?.disconnect()
      window.removeEventListener('resize', measureStage)
      introTweenRef.current?.kill()
      mm.revert()
    }
  }, [measureStage, playOpenCloseIntro])

  // 60fps Continuous 3D Coverflow + Floating Spring Loop
  useEffect(() => {
    let rafId = null
    const startTime = performance.now()
    let prevTime = startTime

    const tick = (now) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - prevTime) / 1000))
      prevTime = now
      const elapsed = (now - startTime) / 1000

      const cf = coverflowRef.current
      const w = cf.stageWidth || 1200

      // Responsive 3D fan geometry matching the layered coverflow reference
      const isMobile = w < 640
      const isTablet = w >= 640 && w < 1024
      const spread1 = isMobile ? w * 0.42 : isTablet ? 225 : 295
      const outerStep = isMobile ? 36 : isTablet ? 58 : 74

      if (!reducedMotionRef.current) {
        const shouldHold =
          isPausedRef.current ||
          hoveredSlotRef.current >= 0 ||
          cf.isDragging ||
          Boolean(inspectItemRef.current)
        const targetCruise = shouldHold ? 0 : 0.58 // brisk continuous rotation (~1.7s per card)
        cf.speed += (targetCruise - cf.speed) * (1 - Math.exp(-7.5 * dt))

        // Silky manual step/dot nudge + drag momentum integration
        const nudgeAlpha = 1 - Math.exp(-11 * dt)
        const nudgeStep = cf.nudge * nudgeAlpha
        cf.nudge -= nudgeStep
        cf.dragMomentum *= Math.exp(-5.5 * dt)

        if (!cf.isDragging) {
          cf.phase += cf.speed * dt + nudgeStep + cf.dragMomentum * dt
        }
      }

      const wrappedPhase = ((cf.phase % RING_SIZE) + RING_SIZE) % RING_SIZE
      const nearestSlot = Math.round(wrappedPhase) % RING_SIZE
      if (nearestSlot !== activeSlotRef.current) {
        activeSlotRef.current = nearestSlot
        setActiveSlot(nearestSlot)
      }

      const gather = introGatherRef.current

      for (let i = 0; i < RING_SIZE; i += 1) {
        const el = cardRefs.current[i]
        if (!el) continue

        let rel = i - wrappedPhase
        if (rel > RING_SIZE / 2) rel -= RING_SIZE
        if (rel < -RING_SIZE / 2) rel += RING_SIZE

        const absRel = Math.abs(rel)
        const sign = rel >= 0 ? 1 : -1

        // Piecewise horizontal fan curve: spread1 for primary +/-1 cards, tight fan for +/-2 and +/-3
        const xSpread =
          absRel <= 1
            ? rel * spread1
            : sign * (spread1 + (absRel - 1) * outerStep)

        const xGatherPull = 1 - gather * 0.72
        const xPos = xSpread * xGatherPull

        // Gentle vertical arc + subtle organic floating motion + open/close lift
        const floatY = reducedMotionRef.current
          ? 0
          : Math.sin(elapsed * 1.45 + i * 1.35) * (absRel < 0.5 ? 3.5 : 5.5)
        const arcY = absRel <= 1 ? absRel * 16 : 16 + (absRel - 1) * 9
        const yPos = arcY + floatY - gather * 10

        // Hero center scale (1.04) stepping smoothly down to outer fanned wings (0.76, 0.66)
        const baseScale =
          absRel <= 1
            ? 1.04 - absRel * 0.16
            : Math.max(0.62, 0.88 - (absRel - 1) * 0.11)
        const scale = Math.max(0.58, baseScale - gather * 0.12)

        // Perspective turn facing inward + delicate micro tilt
        const rotY = clamp(-rel * 11, -30, 30)
        const rotZ = reducedMotionRef.current
          ? 0
          : Math.sin(elapsed * 1.05 + i * 1.1) * 0.55 + gather * rel * 1.4

        // Smooth visibility & back-edge opacity fade so cards wrapping behind never pop
        let opacity = 1
        if (absRel > 1.2 && absRel <= 2.2) {
          opacity = 0.96 - (absRel - 1.2) * 0.34
        } else if (absRel > 2.2 && absRel <= 3.35) {
          opacity = Math.max(0, 0.62 - (absRel - 2.2) * 0.54)
        } else if (absRel > 3.35) {
          opacity = 0
        }

        const zIndex = Math.round(50 - absRel * 11)
        el.style.transform = `translate3d(${xPos.toFixed(2)}px, ${yPos.toFixed(
          2
        )}px, 0) scale(${scale.toFixed(4)}) rotateY(${rotY.toFixed(2)}deg) rotateZ(${rotZ.toFixed(2)}deg)`
        el.style.zIndex = String(zIndex)
        el.style.opacity = opacity.toFixed(3)
        el.style.pointerEvents = absRel <= 2.3 && opacity > 0.2 ? 'auto' : 'none'
      }

      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)
    return () => {
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [])

  const stepBy = (dir) => {
    coverflowRef.current.nudge += dir
  }

  const jumpToDot = (origIdx) => {
    const wrapped = ((coverflowRef.current.phase % RING_SIZE) + RING_SIZE) % RING_SIZE
    let bestDiff = 999
    for (const candidate of [origIdx, origIdx + 4]) {
      let diff = candidate - wrapped
      if (diff > RING_SIZE / 2) diff -= RING_SIZE
      if (diff < -RING_SIZE / 2) diff += RING_SIZE
      if (Math.abs(diff) < Math.abs(bestDiff)) bestDiff = diff
    }
    coverflowRef.current.nudge += bestDiff
  }

  const handlePointerDown = (e) => {
    if (e.target.closest('button')) return
    coverflowRef.current.isDragging = true
    coverflowRef.current.dragLastX = e.clientX
    coverflowRef.current.dragMomentum = 0
  }

  const handlePointerMove = (e) => {
    const cf = coverflowRef.current
    if (!cf.isDragging) return
    const dx = e.clientX - cf.dragLastX
    cf.dragLastX = e.clientX
    const deltaPhase = -dx / 260
    cf.phase += deltaPhase
    cf.dragMomentum = clamp(deltaPhase * 18, -6, 6)
  }

  const handlePointerUp = () => {
    coverflowRef.current.isDragging = false
  }

  const activeCategoryIdx = activeSlot % ARTISTRY_ITEMS.length

  return (
    <div className="relative mt-2 sm:mt-4">
      {/* 3D Layered Perspective Stage */}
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
        style={{ perspective: '1400px' }}
        className="relative w-full h-[435px] sm:h-[470px] lg:h-[505px] flex items-center justify-center overflow-hidden select-none cursor-grab active:cursor-grabbing"
      >
        {/* Subtle Gold Architectural Floor Horizon Arc */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 60"
          preserveAspectRatio="none"
          className="pointer-events-none absolute bottom-1 inset-x-0 w-full h-10 opacity-80"
        >
          <defs>
            <linearGradient id="artistryFloorGold" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(197,163,107,0)" />
              <stop offset="25%" stopColor="rgba(197,163,107,0.55)" />
              <stop offset="50%" stopColor="rgba(218,186,125,0.9)" />
              <stop offset="75%" stopColor="rgba(197,163,107,0.55)" />
              <stop offset="100%" stopColor="rgba(197,163,107,0)" />
            </linearGradient>
          </defs>
          <path
            d="M 20 8 Q 600 58 1180 8"
            fill="none"
            stroke="url(#artistryFloorGold)"
            strokeWidth="2"
          />
        </svg>

        {/* Left Navigation Circle Arrow */}
        <button
          type="button"
          onClick={() => stepBy(-1)}
          aria-label="Previous artistry craft"
          className="hidden sm:flex items-center justify-center absolute left-2 lg:left-4 z-50 w-10 h-10 rounded-full border border-[#D4B57C]/70 bg-ivory-50/95 text-burgundy-900 shadow-[0_6px_18px_rgba(66,23,36,0.12)] hover:border-burgundy-800 hover:scale-105 transition-all cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        {/* Right Navigation Circle Arrow */}
        <button
          type="button"
          onClick={() => stepBy(1)}
          aria-label="Next artistry craft"
          className="hidden sm:flex items-center justify-center absolute right-2 lg:right-4 z-50 w-10 h-10 rounded-full border border-[#D4B57C]/70 bg-ivory-50/95 text-burgundy-900 shadow-[0_6px_18px_rgba(66,23,36,0.12)] hover:border-burgundy-800 hover:scale-105 transition-all cursor-pointer"
        >
          <ChevronRight className="w-4 h-4" />
        </button>

        {/* 8 Fanned 3D Cards Centered Around Active Spotlight */}
        {RING_CARDS.map((card) => {
          const isCenter = card.ringIdx === activeSlot
          const Icon = card.icon
          const waveFill = isCenter ? IVORY_SPOTLIGHT_WAVE : card.waveColor
          const panelGradient = isCenter ? IVORY_SPOTLIGHT_GRADIENT : card.bodyGradient
          const medallionBg = isCenter ? '#F8EBCD' : card.medallionBg

          return (
            <div
              key={card.uid}
              ref={(el) => {
                cardRefs.current[card.ringIdx] = el
              }}
              onMouseEnter={() => setHoveredSlot(card.ringIdx)}
              onMouseLeave={() => setHoveredSlot(-1)}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[250px] sm:w-[295px] lg:w-[325px] h-[365px] sm:h-[395px] lg:h-[420px] will-change-transform [backface-visibility:hidden] [transform-style:preserve-3d]"
            >
              <article
                onClick={() => {
                  if (isCenter) {
                    setInspectItem(card)
                  } else {
                    let diff = card.ringIdx - (((coverflowRef.current.phase % RING_SIZE) + RING_SIZE) % RING_SIZE)
                    if (diff > RING_SIZE / 2) diff -= RING_SIZE
                    if (diff < -RING_SIZE / 2) diff += RING_SIZE
                    coverflowRef.current.nudge += diff
                  }
                }}
                className={`relative w-full h-full rounded-2xl overflow-hidden flex flex-col cursor-pointer transition-[border-color,box-shadow] duration-300 ${
                  isCenter
                    ? 'border-2 border-[#D9B97D] shadow-[0_28px_60px_rgba(66,23,36,0.22),0_0_24px_rgba(197,163,107,0.22)]'
                    : 'border border-[#D5B372]/60 shadow-[0_20px_44px_rgba(24,8,12,0.28)]'
                }`}
              >
                {/* Top Full-Bleed Artistry Photo */}
                <div className="relative h-[47%] w-full overflow-hidden bg-charcoal-950">
                  <img
                    src={card.data.src}
                    alt={card.data.title}
                    draggable={false}
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/25" />
                </div>

                {/* Curved Gold S-Wave Divider + Overlapping Medallion Badge */}
                <div className="relative -mt-8 z-10 pointer-events-none">
                  <svg
                    viewBox="0 0 400 44"
                    preserveAspectRatio="none"
                    className="w-full h-9 block"
                  >
                    <path
                      d="M0 16 Q100 32 200 10 Q300 32 400 16 L400 44 L0 44 Z"
                      fill={waveFill}
                    />
                    <path
                      d="M0 16 Q100 32 200 10 Q300 32 400 16"
                      fill="none"
                      stroke="#D5B372"
                      strokeWidth="2.4"
                    />
                  </svg>

                  {/* Circular Gold Medallion Emblem */}
                  <div
                    style={{ backgroundColor: medallionBg }}
                    className="absolute left-1/2 -top-2 -translate-x-1/2 w-11 h-11 rounded-full border-2 border-[#D5B372] shadow-[0_6px_16px_rgba(0,0,0,0.22)] flex items-center justify-center transition-colors duration-300"
                  >
                    <Icon className={`w-4 h-4 ${isCenter ? 'text-burgundy-800' : 'text-gold-300'}`} />
                  </div>
                </div>

                {/* Card Content Body with Theme Transition */}
                <div
                  style={{ backgroundImage: panelGradient }}
                  className="relative flex-1 px-5 sm:px-6 pt-3 pb-5 flex flex-col items-center justify-between text-center transition-all duration-300"
                >
                  <div>
                    <div className="flex items-center justify-center gap-2.5 mb-2">
                      <span
                        className={`w-5 h-px ${
                          isCenter ? 'bg-gold-600/60' : 'bg-gold-400/50'
                        }`}
                      />
                      <span
                        className={`font-royal text-[10px] uppercase tracking-[0.22em] font-semibold ${
                          isCenter ? 'text-gold-700' : 'text-gold-300/90'
                        }`}
                      >
                        {card.eyebrow}
                      </span>
                      <span
                        className={`w-5 h-px ${
                          isCenter ? 'bg-gold-600/60' : 'bg-gold-400/50'
                        }`}
                      />
                    </div>

                    <h4
                      className={`font-serif text-xl sm:text-[22px] leading-snug mb-2 font-medium ${
                        isCenter ? 'text-burgundy-950' : 'text-ivory-50'
                      }`}
                    >
                      {card.data.title}
                    </h4>

                    <p
                      className={`font-sans text-[11px] sm:text-xs leading-relaxed line-clamp-3 font-light ${
                        isCenter ? 'text-charcoal-700' : 'text-ivory-200/80'
                      }`}
                    >
                      {card.data.desc}
                    </p>
                  </div>

                  {/* Centerpiece Pill CTA vs Compact Circular Arrow */}
                  {isCenter ? (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation()
                        setInspectItem(card)
                      }}
                      className="mt-2 inline-flex items-center gap-2 px-5 py-2 rounded-full bg-gradient-to-r from-[#4A1120] via-[#60182C] to-[#3A0C18] text-ivory-50 font-sans text-xs font-medium tracking-wide border border-gold-400/40 shadow-[0_8px_18px_rgba(66,23,36,0.28)] hover:scale-[1.03] transition-transform cursor-pointer"
                    >
                      <span>Explore Artistry</span>
                      <ArrowRight className="w-3.5 h-3.5 text-gold-300" />
                    </button>
                  ) : (
                    <div className="w-full flex justify-end mt-1">
                      <span className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-gold-400/45 text-gold-200/90 bg-black/15">
                        <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  )}
                </div>
              </article>
            </div>
          )
        })}
      </div>

      {/* Bottom Dots + Subtle Mobile Arrows / Play-Pause Controls */}
      <div className="mt-2 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => stepBy(-1)}
          aria-label="Previous artistry craft mobile"
          className="sm:hidden p-2 rounded-full border border-gold-500/40 bg-ivory-50 text-burgundy-900"
        >
          <ChevronLeft className="w-3.5 h-3.5" />
        </button>

        <div className="flex items-center gap-2.5">
          {ARTISTRY_ITEMS.map((item, idx) => (
            <button
              key={item.key}
              type="button"
              onClick={() => jumpToDot(idx)}
              aria-label={`Focus ${item.data.title}`}
              className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                activeCategoryIdx === idx
                  ? 'w-2.5 bg-burgundy-900 ring-2 ring-gold-500/40 scale-110'
                  : 'w-2.5 bg-gold-500/35 hover:bg-gold-500/70'
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => setIsPaused((prev) => !prev)}
          aria-label={isPaused ? 'Resume coverflow carousel' : 'Pause coverflow carousel'}
          className="p-1.5 rounded-full border border-gold-500/40 bg-ivory-50 text-burgundy-900 hover:border-burgundy-800 transition-colors cursor-pointer"
          title={isPaused ? 'Resume motion' : 'Pause motion'}
        >
          {isPaused ? <Play className="w-3 h-3" /> : <Pause className="w-3 h-3" />}
        </button>

        <button
          type="button"
          onClick={() => stepBy(1)}
          aria-label="Next artistry craft mobile"
          className="sm:hidden p-2 rounded-full border border-gold-500/40 bg-ivory-50 text-burgundy-900"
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
