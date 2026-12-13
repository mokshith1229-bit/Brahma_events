import { useState, useEffect, useCallback, useRef, useMemo } from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  X,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Sparkles,
  MessageCircle,
  Eye,
  Layers,
  Wind,
  Waves,
  Maximize2,
  Compass,
} from 'lucide-react'
import Container from '../common/Container'
import { BRAND_INFO } from '../../config/brand'
import { SALON_EXHIBITS } from '../../data/legacyArchive'
import {
  clamp,
  buildExhibitMotionProfile,
  stepSmoothSpring,
  solveLegacyTileFrame,
} from '../../utils/legacyMotionSolver'

gsap.registerPlugin(ScrollTrigger)

let activeLegacyRafLoops = 0

/**
 * 31 asymmetrical, staggered spatial slots inset inside safe perimeter margins
 * (left >= 7.5%, right <= 90.5%, top 6.5%..75%) so 20–60px dynamic fluid travel
 * moves perimeter tiles freely without hitting container walls.
 */
const IRREGULAR_FIELD_SLOTS = [
  { left: '7.5%', top: '8%', width: '9.8%', aspect: 'aspect-[4/5]', z: 'z-20', depth: 0.72 },
  { left: '18.5%', top: '6.5%', width: '11.4%', aspect: 'aspect-[5/4]', z: 'z-10', depth: 0.54 },
  { left: '30.5%', top: '12%', width: '9.6%', aspect: 'aspect-square', z: 'z-30', depth: 0.94 },
  { left: '41%', top: '6.5%', width: '12%', aspect: 'aspect-[4/3]', z: 'z-20', depth: 0.78 },
  { left: '53.5%', top: '10.5%', width: '9.8%', aspect: 'aspect-[4/5]', z: 'z-30', depth: 0.96 },
  { left: '62.5%', top: '6.5%', width: '11%', aspect: 'aspect-square', z: 'z-10', depth: 0.5 },
  { left: '76%', top: '11%', width: '10.4%', aspect: 'aspect-[4/5]', z: 'z-20', depth: 0.76 },

  { left: '7.5%', top: '26.5%', width: '10.8%', aspect: 'aspect-[5/4]', z: 'z-10', depth: 0.56 },
  { left: '19%', top: '22%', width: '9.8%', aspect: 'aspect-[4/5]', z: 'z-30', depth: 0.98 },
  { left: '29.5%', top: '28.5%', width: '9.6%', aspect: 'aspect-square', z: 'z-20', depth: 0.74 },
  { left: '39.5%', top: '22.5%', width: '12.2%', aspect: 'aspect-[4/3]', z: 'z-30', depth: 1.04 },
  { left: '52%', top: '27.5%', width: '10%', aspect: 'aspect-[4/5]', z: 'z-10', depth: 0.52 },
  { left: '61.5%', top: '21.5%', width: '11.4%', aspect: 'aspect-[5/4]', z: 'z-20', depth: 0.82 },
  { left: '74.5%', top: '27%', width: '11.2%', aspect: 'aspect-[4/3]', z: 'z-30', depth: 0.95 },

  { left: '8%', top: '44%', width: '9.8%', aspect: 'aspect-[4/5]', z: 'z-30', depth: 0.9 },
  { left: '19%', top: '39.5%', width: '11.4%', aspect: 'aspect-[4/3]', z: 'z-20', depth: 0.68 },
  { left: '31.5%', top: '46%', width: '9.6%', aspect: 'aspect-[4/5]', z: 'z-10', depth: 0.48 },
  { left: '42%', top: '41%', width: '11.2%', aspect: 'aspect-square', z: 'z-20', depth: 0.78 },
  { left: '53.5%', top: '45%', width: '12%', aspect: 'aspect-[4/3]', z: 'z-30', depth: 1.02 },
  { left: '64.5%', top: '39.5%', width: '10.2%', aspect: 'aspect-[4/5]', z: 'z-10', depth: 0.54 },
  { left: '77%', top: '44.5%', width: '10.8%', aspect: 'aspect-[5/4]', z: 'z-20', depth: 0.75 },

  { left: '7.5%', top: '61.5%', width: '11%', aspect: 'aspect-[5/4]', z: 'z-20', depth: 0.72 },
  { left: '19.5%', top: '57.5%', width: '9.8%', aspect: 'aspect-square', z: 'z-30', depth: 0.92 },
  { left: '30.5%', top: '63.5%', width: '11.6%', aspect: 'aspect-[4/3]', z: 'z-10', depth: 0.55 },
  { left: '43.5%', top: '58.5%', width: '10%', aspect: 'aspect-[4/5]', z: 'z-20', depth: 0.76 },
  { left: '54%', top: '62%', width: '11.2%', aspect: 'aspect-[5/4]', z: 'z-30', depth: 0.96 },
  { left: '64%', top: '57%', width: '10.6%', aspect: 'aspect-square', z: 'z-20', depth: 0.66 },
  { left: '77%', top: '61.5%', width: '10.2%', aspect: 'aspect-[4/5]', z: 'z-10', depth: 0.5 },

  { left: '14%', top: '74.5%', width: '11.2%', aspect: 'aspect-[4/3]', z: 'z-20', depth: 0.68 },
  { left: '44.5%', top: '74%', width: '11%', aspect: 'aspect-[5/4]', z: 'z-30', depth: 0.88 },
  { left: '66.5%', top: '73%', width: '11.2%', aspect: 'aspect-[4/3]', z: 'z-20', depth: 0.74 },
]

const MOTION_MODES = [
  { id: 'field', label: 'Motion Field', icon: Compass },
  { id: 'ripple', label: 'Ripple', icon: Waves },
  { id: 'swell', label: 'Swell', icon: Maximize2 },
  { id: 'breathe', label: 'Breathe', icon: Wind },
  { id: 'float', label: 'Float', icon: Layers },
]

export default function LegacyWall() {
  const [selectedExhibit, setSelectedExhibit] = useState(null)
  const [hoveredState, setHoveredState] = useState(null) // { exhibit, index, nearBottom, cardHorizontalClass }
  const [textureTheme, setTextureTheme] = useState('velvet')
  const [motionMode, setMotionMode] = useState('field')
  const [isMobileLayout, setIsMobileLayout] = useState(
    () => typeof window !== 'undefined' && window.innerWidth < 640
  )

  const sectionRef = useRef(null)
  const fieldRef = useRef(null)
  const stageRef = useRef(null)
  const hudCoordsRef = useRef(null)

  const slotRefs = useRef([])
  const motionRefs = useRef([])

  const metricsRef = useRef({
    stageWidth: 0,
    stageHeight: 0,
    centerX: 0,
    centerY: 0,
    isMobile: false,
    items: [],
  })

  const motionModeRef = useRef(motionMode)
  const hoveredIndexRef = useRef(-1)
  const scrollProgressRef = useRef(0.5)
  const lastAutoRippleStepRef = useRef(-1)
  const pointerRef = useRef({
    active: false,
    x: 0,
    y: 0,
    targetX: 0,
    targetY: 0,
    lastSpawnX: null,
    lastSpawnY: null,
    lastSpawnTime: 0,
  })
  const impulsesRef = useRef([])
  const introGatherRef = useRef(0.76)
  const introTweenRef = useRef(null)
  const reducedMotionRef = useRef(false)
  const reducedResetDoneRef = useRef(false)

  const playOpenCloseSequence = useCallback((startGather = 0.76) => {
    if (reducedMotionRef.current) {
      introGatherRef.current = 0
      return
    }
    introTweenRef.current?.kill()
    const proxy = { val: startGather }
    introGatherRef.current = startGather

    // Choreography: Closed Deck -> Blooming Open Outward -> Soft Inward Close -> Smooth Continuous Field
    const tl = gsap.timeline({
      onUpdate: () => {
        introGatherRef.current = proxy.val
      },
    })
    tl.to(proxy, { val: -0.14, duration: 1.05, ease: 'power3.inOut' })
      .to(proxy, { val: 0.24, duration: 0.85, ease: 'sine.inOut' })
      .to(proxy, { val: 0, duration: 0.85, ease: 'power2.out' })

    introTweenRef.current = tl
  }, [])

  useEffect(() => {
    motionModeRef.current = motionMode
  }, [motionMode])

  useEffect(() => {
    hoveredIndexRef.current = hoveredState ? hoveredState.index : -1
  }, [hoveredState])

  // Responsive breakpoint sync so only 31 photograph nodes mount at any viewport size
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined
    const mobileQuery = window.matchMedia('(max-width: 639px)')
    const handleViewportChange = (e) => {
      setIsMobileLayout(e.matches)
      setHoveredState(null)
    }
    mobileQuery.addEventListener('change', handleViewportChange)
    return () => mobileQuery.removeEventListener('change', handleViewportChange)
  }, [])

  const fieldTiles = useMemo(
    () =>
      SALON_EXHIBITS.map((exhibit, idx) => ({
        exhibit,
        slot: IRREGULAR_FIELD_SLOTS[idx % IRREGULAR_FIELD_SLOTS.length],
        ...buildExhibitMotionProfile(idx),
      })),
    []
  )

  // Preload all 31 exhibit images cleanly
  useEffect(() => {
    SALON_EXHIBITS.forEach((exhibit) => {
      if (!exhibit?.image) return
      const img = new window.Image()
      img.src = exhibit.image
    })
  }, [])

  // Preload adjacent exhibit photos when dossier modal is open
  useEffect(() => {
    if (!selectedExhibit) return
    const idx = SALON_EXHIBITS.findIndex((item) => item.id === selectedExhibit.id)
    if (idx === -1) return
    const prevExhibit = SALON_EXHIBITS[(idx - 1 + SALON_EXHIBITS.length) % SALON_EXHIBITS.length]
    const nextExhibit = SALON_EXHIBITS[(idx + 1) % SALON_EXHIBITS.length]
    ;[prevExhibit, nextExhibit].forEach((ex) => {
      if (!ex?.image) return
      const preloader = new window.Image()
      preloader.src = ex.image
    })
  }, [selectedExhibit])

  // Keyboard navigation for dossier viewer
  const handleKeyDown = useCallback(
    (e) => {
      if (!selectedExhibit) return
      if (e.key === 'Escape') {
        setSelectedExhibit(null)
      } else if (e.key === 'ArrowRight') {
        const currentIndex = SALON_EXHIBITS.findIndex((item) => item.id === selectedExhibit.id)
        setSelectedExhibit(SALON_EXHIBITS[(currentIndex + 1) % SALON_EXHIBITS.length])
      } else if (e.key === 'ArrowLeft') {
        const currentIndex = SALON_EXHIBITS.findIndex((item) => item.id === selectedExhibit.id)
        setSelectedExhibit(
          SALON_EXHIBITS[(currentIndex - 1 + SALON_EXHIBITS.length) % SALON_EXHIBITS.length]
        )
      }
    },
    [selectedExhibit]
  )

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [handleKeyDown])

  // Lock body scroll & pause Lenis when dossier modal is open
  useEffect(() => {
    if (selectedExhibit) {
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
  }, [selectedExhibit])

  const openExhibit = useCallback((exhibit) => {
    hoveredIndexRef.current = -1
    setHoveredState(null)
    setSelectedExhibit(exhibit)
  }, [])

  const navigateExhibit = (direction) => {
    if (!selectedExhibit) return
    const currentIndex = SALON_EXHIBITS.findIndex((item) => item.id === selectedExhibit.id)
    const nextIndex =
      direction === 'next'
        ? (currentIndex + 1) % SALON_EXHIBITS.length
        : (currentIndex - 1 + SALON_EXHIBITS.length) % SALON_EXHIBITS.length
    setSelectedExhibit(SALON_EXHIBITS[nextIndex])
  }

  // Measure active stage coordinates & hard boundary margins (runs on mount, resize, & ScrollTrigger refresh)
  const measureStageMetrics = useCallback(() => {
    const activeStage = stageRef.current
    if (!activeStage) return
    const activeRect = activeStage.getBoundingClientRect()
    if (activeRect.width <= 0 || activeRect.height <= 0) return

    const isMobile = activeStage.dataset.layout === 'mobile'
    const stageWidth = activeRect.width
    const stageHeight = activeRect.height
    const centerX = stageWidth / 2
    const centerY = stageHeight / 2
    const padding = isMobile ? 4 : 6

    const items = fieldTiles.map((tile, index) => {
      const slotEl = slotRefs.current[index]
      if (!slotEl) {
        return {
          ...tile,
          cx: centerX,
          cy: centerY,
          dx: 0,
          dy: 0,
          normX: 0,
          normY: 0,
          halfW: 40,
          halfH: 40,
          minShiftX: -24,
          maxShiftX: 24,
          minShiftY: -24,
          maxShiftY: 24,
        }
      }

      // Layout-space coordinates invariant to GSAP scaling transforms
      const w = slotEl.offsetWidth || 64
      const h = slotEl.offsetHeight || 64
      const left = slotEl.offsetLeft
      const top = slotEl.offsetTop
      const cx = left + w / 2
      const cy = top + h / 2
      const dx = cx - centerX
      const dy = cy - centerY

      return {
        ...tile,
        cx,
        cy,
        dx,
        dy,
        normX: centerX > 0 ? dx / centerX : 0,
        normY: centerY > 0 ? dy / centerY : 0,
        halfW: w / 2,
        halfH: h / 2,
        minShiftX: Math.min(0, -left + padding),
        maxShiftX: Math.max(0, stageWidth - (left + w) - padding),
        minShiftY: Math.min(0, -top + padding),
        maxShiftY: Math.max(0, stageHeight - (top + h) - padding),
      }
    })

    metricsRef.current = {
      stageWidth,
      stageHeight,
      centerX,
      centerY,
      isMobile,
      items,
    }
  }, [fieldTiles])

  // Re-measure and re-observe active stage whenever breakpoint switches mobile <-> desktop
  useEffect(() => {
    const stageEl = stageRef.current
    if (!stageEl) return undefined
    measureStageMetrics()
    const observer =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(() => measureStageMetrics()) : null
    observer?.observe(stageEl)
    return () => observer?.disconnect()
  }, [isMobileLayout, measureStageMetrics])

  // GSAP ScrollTrigger: Radial Entrance + Scroll Progress + Reduced Motion Listener
  useEffect(() => {
    const sectionEl = sectionRef.current
    const fieldEl = fieldRef.current
    if (!sectionEl || !fieldEl) return undefined

    const mediaQuery =
      typeof window !== 'undefined' && window.matchMedia
        ? window.matchMedia('(prefers-reduced-motion: reduce)')
        : null
    reducedMotionRef.current = Boolean(mediaQuery?.matches)
    const handleReducedChange = (e) => {
      reducedMotionRef.current = e.matches
      reducedResetDoneRef.current = false
    }
    mediaQuery?.addEventListener('change', handleReducedChange)

    measureStageMetrics()
    window.addEventListener('resize', measureStageMetrics)
    ScrollTrigger.addEventListener('refresh', measureStageMetrics)

    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        const headerNodes = gsap.utils.toArray('[data-legacy-header]', sectionEl)
        if (headerNodes.length) {
          gsap.from(headerNodes, {
            y: 22,
            opacity: 0,
            duration: 0.85,
            stagger: 0.08,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: sectionEl,
              start: 'top 84%',
              once: true,
              refreshPriority: 4,
            },
          })
        }

        // Center-outward radial reveal paired with starting Open -> Close bloom choreography
        const slots = slotRefs.current.filter(Boolean)
        if (slots.length) {
          const ordered = [...slots].sort(
            (a, b) => Number(a.dataset.distCenter || 0) - Number(b.dataset.distCenter || 0)
          )
          gsap.fromTo(
            ordered,
            { scale: 0.65, opacity: 0 },
            {
              scale: 1,
              opacity: 1,
              duration: 0.75,
              stagger: 0.018,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: fieldEl,
                start: 'top 86%',
                once: true,
                refreshPriority: 4,
                onEnter: () => playOpenCloseSequence(0.76),
              },
            }
          )
        }

        // Scroll progress sync across the section
        ScrollTrigger.create({
          trigger: fieldEl,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
          refreshPriority: 4,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            scrollProgressRef.current = self.progress
          },
        })
      }, sectionRef)

      return () => ctx.revert()
    })

    return () => {
      mediaQuery?.removeEventListener('change', handleReducedChange)
      window.removeEventListener('resize', measureStageMetrics)
      ScrollTrigger.removeEventListener('refresh', measureStageMetrics)
      introTweenRef.current?.kill()
      mm.revert()
    }
  }, [measureStageMetrics, playOpenCloseSequence])

  // Single Unified 60fps Second-Order Physics Motion Solver
  useEffect(() => {
    activeLegacyRafLoops += 1
    let rafId = null
    const startTime = performance.now()
    let prevTime = startTime
    let lastDebugPublish = 0
    const states = SALON_EXHIBITS.map(() => ({
      x: 0,
      y: 0,
      scale: 1,
      rot: 0,
      vx: 0,
      vy: 0,
      vScale: 0,
      vRot: 0,
    }))

    const tick = (now) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - prevTime) / 1000))
      prevTime = now
      const elapsed = (now - startTime) / 1000

      if (reducedMotionRef.current) {
        if (!reducedResetDoneRef.current) {
          for (let i = 0; i < motionRefs.current.length; i += 1) {
            const el = motionRefs.current[i]
            if (el) el.style.transform = 'translate3d(0px, 0px, 0px) scale(1) rotate(0deg)'
          }
          reducedResetDoneRef.current = true
        }
        rafId = requestAnimationFrame(tick)
        return
      }

      const mode = motionModeRef.current
      const metrics = metricsRef.current
      const pointer = pointerRef.current
      const scrollP = scrollProgressRef.current
      const hoveredIdx = hoveredIndexRef.current
      const items = metrics.items

      if (items.length === 0) {
        rafId = requestAnimationFrame(tick)
        return
      }

      // Frame-rate independent pointer smoothing
      const pointerLerp = 1 - Math.exp(-15 * dt)
      pointer.x += (pointer.targetX - pointer.x) * pointerLerp
      pointer.y += (pointer.targetY - pointer.y) * pointerLerp

      // Prune expired ripple wavefronts (< 2.4s)
      impulsesRef.current = impulsesRef.current.filter((imp) => now - imp.time < 2400)

      // Continuous concentric ambient wave pulses in Ripple (and gentle idle pulses in Motion Field)
      const idleSinceMove = now - pointer.lastSpawnTime
      const ambientCadence = mode === 'ripple' ? 1.05 : mode === 'field' ? 2.6 : 0
      if (
        ambientCadence > 0 &&
        (!pointer.active || idleSinceMove > 1400) &&
        metrics.stageWidth > 0
      ) {
        const autoStep = Math.floor(elapsed / ambientCadence)
        if (autoStep !== lastAutoRippleStepRef.current) {
          lastAutoRippleStepRef.current = autoStep
          impulsesRef.current.push({
            x: metrics.centerX + Math.cos(elapsed * 0.95) * (metrics.stageWidth * 0.24),
            y: metrics.centerY + Math.sin(elapsed * 1.25) * (metrics.stageHeight * 0.2),
            time: now,
            strength: mode === 'ripple' ? 1.45 : 0.95,
          })
          if (impulsesRef.current.length > 12) impulsesRef.current.shift()
        }
      }

      const hoveredMetric = !metrics.isMobile && hoveredIdx >= 0 ? items[hoveredIdx] : null

      for (let i = 0; i < items.length; i += 1) {
        const item = items[i]
        const el = motionRefs.current[i]
        if (!el) continue

        const solved = solveLegacyTileFrame({
          item,
          index: i,
          mode,
          elapsed,
          now,
          stageWidth: metrics.stageWidth,
          isMobile: metrics.isMobile,
          scrollP,
          pointer,
          impulses: impulsesRef.current,
          hoveredIdx,
          hoveredMetric,
          introGather: introGatherRef.current,
        })

        const state = states[i]
        stepSmoothSpring(state, solved, solved.springRate, solved.damping, dt)

        el.style.transform = `translate3d(${state.x.toFixed(3)}px, ${state.y.toFixed(
          3
        )}px, 0) scale(${state.scale.toFixed(5)}) rotate(${state.rot.toFixed(3)}deg)`
      }

      if (import.meta.env.DEV && typeof window !== 'undefined' && now - lastDebugPublish > 250) {
        lastDebugPublish = now
        window.__legacyMotionDebug = {
          activeMode: mode,
          activeLoops: activeLegacyRafLoops,
          tileCount: items.length,
          stageWidth: Math.round(metrics.stageWidth),
          stageHeight: Math.round(metrics.stageHeight),
          isMobile: metrics.isMobile,
          sampleCenterTile: states[10]
            ? {
                x: Number(states[10].x.toFixed(2)),
                y: Number(states[10].y.toFixed(2)),
                scale: Number(states[10].scale.toFixed(3)),
                rot: Number(states[10].rot.toFixed(2)),
              }
            : null,
        }
      }

      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)
    return () => {
      activeLegacyRafLoops = Math.max(0, activeLegacyRafLoops - 1)
      if (rafId) cancelAnimationFrame(rafId)
      if (import.meta.env.DEV && typeof window !== 'undefined') {
        delete window.__legacyMotionDebug
      }
    }
  }, [])

  const spawnRipple = (x, y, strength = 1) => {
    const now = performance.now()
    impulsesRef.current.push({ x, y, time: now, strength })
    if (impulsesRef.current.length > 10) {
      impulsesRef.current.shift()
    }
  }

  const getActiveStageElement = () => stageRef.current

  const handleStagePointerMove = (e) => {
    const stageEl = getActiveStageElement()
    if (!stageEl) return
    const rect = stageEl.getBoundingClientRect()
    if (rect.width <= 0 || rect.height <= 0) return

    const px = clamp(e.clientX - rect.left, 0, rect.width)
    const py = clamp(e.clientY - rect.top, 0, rect.height)
    const pointer = pointerRef.current

    pointer.active = true
    pointer.targetX = px
    pointer.targetY = py

    if (hudCoordsRef.current) {
      const normH = ((px / rect.width) * 5).toFixed(2)
      const normV = ((py / rect.height) * 5).toFixed(2)
      hudCoordsRef.current.textContent = `H ${normH}   V ${normV}`
    }

    const now = performance.now()
    if (pointer.lastSpawnX === null || pointer.lastSpawnY === null) {
      pointer.lastSpawnX = px
      pointer.lastSpawnY = py
      pointer.lastSpawnTime = now
      spawnRipple(px, py, 1.15)
      return
    }

    const movedDist = Math.hypot(px - pointer.lastSpawnX, py - pointer.lastSpawnY)
    const spawnMinDist = motionModeRef.current === 'ripple' ? 14 : 32
    const spawnMinInterval = motionModeRef.current === 'ripple' ? 30 : 55
    if (movedDist > spawnMinDist && now - pointer.lastSpawnTime > spawnMinInterval) {
      spawnRipple(px, py, clamp(movedDist / 48, 0.8, 1.5))
      pointer.lastSpawnX = px
      pointer.lastSpawnY = py
      pointer.lastSpawnTime = now
    }
  }

  const handleStagePointerDown = (e) => {
    const stageEl = getActiveStageElement()
    if (!stageEl) return
    const rect = stageEl.getBoundingClientRect()
    if (rect.width <= 0 || rect.height <= 0) return

    const px = clamp(e.clientX - rect.left, 0, rect.width)
    const py = clamp(e.clientY - rect.top, 0, rect.height)
    pointerRef.current.active = true
    pointerRef.current.targetX = px
    pointerRef.current.targetY = py
    pointerRef.current.lastSpawnX = px
    pointerRef.current.lastSpawnY = py
    pointerRef.current.lastSpawnTime = performance.now()
    spawnRipple(px, py, 1.4)
  }

  const handleStagePointerLeave = () => {
    pointerRef.current.active = false
    pointerRef.current.lastSpawnX = null
    pointerRef.current.lastSpawnY = null
    setHoveredState(null)
  }

  const handlePresetClick = (id) => {
    motionModeRef.current = id
    setMotionMode(id)
    if (id === 'ripple' && metricsRef.current.stageWidth > 0) {
      lastAutoRippleStepRef.current = -1
      spawnRipple(metricsRef.current.centerX, metricsRef.current.centerY, 1.55)
    } else {
      impulsesRef.current = []
      if (id === 'field' || id === 'breathe') {
        playOpenCloseSequence(0.42)
      }
    }
  }

  const isVelvet = textureTheme === 'velvet'

  return (
    <section
      ref={sectionRef}
      id="legacy"
      style={{
        backgroundImage: isVelvet
          ? 'radial-gradient(ellipse 85% 60% at 50% 48%, rgba(197, 163, 107, 0.14) 0%, rgba(28, 6, 14, 0.92) 55%, rgba(15, 2, 7, 1) 100%)'
          : 'radial-gradient(ellipse 85% 60% at 50% 48%, rgba(255, 252, 245, 0.72) 0%, rgba(235, 224, 206, 0.94) 60%, rgba(214, 198, 174, 1) 100%)',
      }}
      className={`relative py-24 sm:py-32 overflow-x-clip transition-colors duration-500 ${
        isVelvet ? 'bg-[#120309] text-ivory-100' : 'bg-[#EFE7D8] text-charcoal-900'
      }`}
    >
      <div className="pointer-events-none absolute top-0 inset-x-0 h-28 bg-gradient-to-b from-[#1a080d] to-transparent" />

      <Container size="wide" className="relative z-10">
        {/* Centered Header & Intro */}
        <div className="text-center max-w-4xl mx-auto mb-10 sm:mb-14">
          <div
            data-legacy-header
            className={`inline-flex items-center gap-3 px-5 py-2 rounded-full border backdrop-blur-md mb-6 shadow-md ${
              isVelvet
                ? 'border-gold-500/40 bg-[#35101D]/70 text-gold-300'
                : 'border-burgundy-800/30 bg-ivory-100/80 text-burgundy-900'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-gold-500" />
            <span className="text-xs uppercase tracking-royal font-sans font-semibold">
              Brahma Events &amp; Traders &bull; Rayagada, Odisha
            </span>
            <Sparkles className="w-3.5 h-3.5 text-gold-500" />
          </div>

          <h2
            data-legacy-header
            className={`font-serif text-3xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.15] ${
              isVelvet ? 'text-gold-200' : 'text-burgundy-950'
            }`}
          >
            The Legacy of Celebrations
          </h2>

          <div data-legacy-header className="flex items-center justify-center gap-4 my-5 sm:my-6">
            <span className="w-12 sm:w-20 h-px bg-gradient-to-r from-transparent to-gold-400/60" />
            <span className="w-2.5 h-2.5 rotate-45 bg-gold-400 border border-gold-200 shadow-[0_0_8px_rgba(197,163,107,0.7)]" />
            <span className="w-12 sm:w-20 h-px bg-gradient-to-l from-transparent to-gold-400/60" />
          </div>

          <p
            data-legacy-header
            className={`font-sans text-sm sm:text-base lg:text-lg max-w-2xl mx-auto leading-relaxed ${
              isVelvet ? 'text-ivory-200/85' : 'text-charcoal-800/85'
            }`}
          >
            Explore our event heritage archive across weddings, cultural festivals, public
            exhibitions, and production milestones in Rayagada, Odisha. Move across the frames or
            click any tile to inspect its story.
          </p>

          {/* 5 Motion Controls + 2 Visual Texture Controls */}
          <div data-legacy-header className="flex flex-wrap items-center justify-center gap-3 mt-7">
            <div
              className={`inline-flex flex-wrap items-center justify-center p-1 rounded-full border backdrop-blur-md shadow-inner ${
                isVelvet
                  ? 'bg-burgundy-950/85 border-gold-500/30'
                  : 'bg-ivory-200/90 border-burgundy-800/25'
              }`}
            >
              {MOTION_MODES.map(({ id, label, icon: Icon }) => {
                const isActive = motionMode === id
                return (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => handlePresetClick(id)}
                    className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-sans font-medium transition-all cursor-pointer ${
                      isActive
                        ? 'bg-gradient-to-r from-[#A37B3C] via-[#C5A36B] to-[#8C6F3D] text-[#241A19] shadow'
                        : isVelvet
                          ? 'text-gold-300/80 hover:text-gold-100'
                          : 'text-charcoal-700 hover:text-burgundy-950'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{label}</span>
                  </button>
                )
              })}
            </div>

            <div
              className={`inline-flex items-center p-1 rounded-full border shadow-inner ${
                isVelvet
                  ? 'bg-burgundy-950/85 border-gold-500/30'
                  : 'bg-ivory-200/90 border-burgundy-800/25'
              }`}
            >
              <button
                type="button"
                aria-pressed={isVelvet}
                onClick={() => setTextureTheme('velvet')}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-sans font-medium transition-all cursor-pointer ${
                  isVelvet
                    ? 'bg-[#35151F] text-gold-200 border border-gold-500/40'
                    : 'text-charcoal-700 hover:text-burgundy-900'
                }`}
              >
                <Layers className="w-3 h-3" />
                <span>Velvet</span>
              </button>

              <button
                type="button"
                aria-pressed={!isVelvet}
                onClick={() => setTextureTheme('parchment')}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-sans font-medium transition-all cursor-pointer ${
                  !isVelvet
                    ? 'bg-ivory-50 text-burgundy-950 border border-burgundy-800/30 shadow-sm'
                    : 'text-gold-300/75 hover:text-gold-200'
                }`}
              >
                <Layers className="w-3 h-3" />
                <span>Parchment</span>
              </button>
            </div>
          </div>
        </div>
      </Container>

      {/* =========================================================
          BOUNDED INTERACTIVE 31-TILE MOTION FIELD CANVAS
          ========================================================= */}
      <div className="relative max-w-[1360px] mx-auto px-3 sm:px-6 lg:px-10">
        <div
          ref={fieldRef}
          onPointerMove={handleStagePointerMove}
          onPointerDown={handleStagePointerDown}
          onPointerLeave={handleStagePointerLeave}
          className={`relative py-4 sm:py-6 select-none overflow-hidden rounded-sm border ${
            isVelvet ? 'border-gold-500/15' : 'border-burgundy-900/15'
          }`}
        >
          {/* Subtle Architectural Crosshair Backdrop */}
          <div
            className="pointer-events-none absolute inset-0 opacity-20"
            style={{
              backgroundImage: isVelvet
                ? 'linear-gradient(to right, rgba(197,163,107,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(197,163,107,0.08) 1px, transparent 1px)'
                : 'linear-gradient(to right, rgba(66,23,36,0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(66,23,36,0.07) 1px, transparent 1px)',
              backgroundSize: '140px 140px',
            }}
          />

          {/* Responsive Single-Tree Stage: Irregular Field (sm+) or Compact Staggered Field (mobile) */}
          {isMobileLayout ? (
            <div
              ref={stageRef}
              data-layout="mobile"
              className="relative grid grid-cols-3 gap-x-4 gap-y-5 p-5"
            >
              {fieldTiles.map(({ exhibit, slot }, index) => (
                <div
                  key={exhibit.id}
                  ref={(el) => {
                    slotRefs.current[index] = el
                  }}
                  data-dist-center={index}
                  className={`${slot.aspect} ${
                    index % 3 === 1 ? 'translate-y-2' : index % 3 === 2 ? '-translate-y-1.5' : ''
                  }`}
                >
                  {/* Layer 2: Dedicated GPU motion wrapper controlled exclusively by RAF */}
                  <div
                    ref={(el) => {
                      motionRefs.current[index] = el
                    }}
                    className="w-full h-full will-change-transform [backface-visibility:hidden] [transform-style:preserve-3d]"
                  >
                    {/* Layer 3: Interactive image button with zero CSS transform conflicts */}
                    <button
                      type="button"
                      onClick={() => openExhibit(exhibit)}
                      aria-label={`Inspect Exhibit #${exhibit.id}: ${exhibit.title}`}
                      className="group relative w-full h-full block overflow-hidden bg-charcoal-950 ring-1 ring-gold-500/35 text-left shadow-lg"
                    >
                      <img
                        src={exhibit.image}
                        alt={exhibit.title}
                        loading="lazy"
                        draggable={false}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                      <div className="absolute inset-x-0 bottom-0 p-1.5">
                        <span className="font-sans text-[8px] uppercase tracking-wider text-gold-300 block">
                          #{exhibit.id} &bull; {exhibit.year}
                        </span>
                      </div>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div
              ref={stageRef}
              data-layout="desktop"
              className="relative w-full h-[540px] md:h-[620px] lg:h-[710px] xl:h-[770px]"
            >
              {fieldTiles.map(({ exhibit, slot }, index) => {
                const isHovered = !selectedExhibit && hoveredState?.index === index
                const isDimmed = !selectedExhibit && hoveredState !== null && !isHovered
                const distFromCenter = Math.hypot(
                  parseFloat(slot.left) - 45,
                  parseFloat(slot.top) - 40
                ).toFixed(1)
                const nearBottom = parseFloat(slot.top) > 58
                const nearLeft = parseFloat(slot.left) < 18
                const nearRight = parseFloat(slot.left) > 68
                const cardHorizontalClass = nearLeft
                  ? 'left-0'
                  : nearRight
                    ? 'right-0'
                    : 'left-1/2 -translate-x-1/2'

                // Layer 1: Spatial slot positioning, z-layering & stationary hover zone
                return (
                  <div
                    key={exhibit.id}
                    ref={(el) => {
                      slotRefs.current[index] = el
                    }}
                    data-dist-center={distFromCenter}
                    onMouseEnter={() => {
                      if (selectedExhibit) return
                      setHoveredState({ exhibit, index, nearBottom, cardHorizontalClass })
                      const metric = metricsRef.current.items[index]
                      if (metric) spawnRipple(metric.cx, metric.cy, 1.1)
                    }}
                    onMouseLeave={() => setHoveredState(null)}
                    style={{ left: slot.left, top: slot.top, width: slot.width }}
                    className={`absolute ${slot.aspect} ${isHovered ? 'z-[60]' : slot.z}`}
                  >
                    {/* Layer 2: Dedicated GPU motion wrapper controlled exclusively by RAF */}
                    <div
                      ref={(el) => {
                        motionRefs.current[index] = el
                      }}
                      className="w-full h-full will-change-transform [backface-visibility:hidden] [transform-style:preserve-3d]"
                    >
                      {/* Layer 3: Interactive frame & image presentation */}
                      <button
                        type="button"
                        onClick={() => openExhibit(exhibit)}
                        aria-label={`Inspect Exhibit #${exhibit.id}: ${exhibit.title}`}
                        className={`group relative w-full h-full block overflow-hidden cursor-pointer text-left focus:outline-none transition-[opacity,box-shadow] duration-300 bg-charcoal-950 ${
                          isHovered
                            ? 'ring-2 ring-[#E2C995] shadow-[0_32px_80px_rgba(0,0,0,0.92)]'
                            : 'ring-1 ring-[#C5A36B]/35 shadow-[0_18px_45px_rgba(0,0,0,0.62)]'
                        } ${isDimmed ? 'opacity-85' : 'opacity-100'}`}
                      >
                        <img
                          src={exhibit.image}
                          alt={exhibit.title}
                          loading="eager"
                          draggable={false}
                          className="w-full h-full object-cover filter contrast-[1.04] brightness-[0.95] group-hover:brightness-105 transition-[filter] duration-300"
                        />
                      </button>
                    </div>

                    {/* Floating Event Info Card on Hover */}
                    {isHovered && (
                      <div
                        className={`pointer-events-none absolute ${cardHorizontalClass} z-[70] w-56 sm:w-64 px-3.5 py-2.5 bg-[#16040A]/95 backdrop-blur-md border border-[#C5A36B]/70 shadow-[0_18px_45px_rgba(0,0,0,0.88)] ${
                          nearBottom ? 'bottom-full mb-3' : 'top-full mt-3'
                        }`}
                      >
                        <span className="font-sans text-[9px] uppercase tracking-[0.2em] text-gold-300 font-semibold block">
                          Exhibit #{String(exhibit.id).padStart(2, '0')} &bull; {exhibit.year}
                        </span>
                        <h4 className="font-serif text-sm sm:text-base text-ivory-50 leading-snug mt-0.5">
                          {exhibit.title}
                        </h4>
                        <p className="font-sans text-[10px] text-ivory-200/75 mt-0.5">
                          {exhibit.category} &bull; {exhibit.venue}
                        </p>
                        <span className="inline-flex items-center gap-1.5 font-sans text-[9px] uppercase tracking-[0.18em] text-gold-300 mt-1.5">
                          <Eye className="w-3 h-3 text-gold-400" />
                          <span>Click to inspect</span>
                        </span>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          )}

          {/* Minimal Coordinate Telemetry & Active Exhibit Bar */}
          <div className="relative z-20 mt-6 sm:mt-8 flex flex-wrap items-center justify-between gap-4 px-4 text-xs">
            <div className="flex items-center gap-4">
              <span
                ref={hudCoordsRef}
                className={`font-sans text-[11px] tracking-[0.2em] uppercase font-medium ${
                  isVelvet ? 'text-gold-400/90' : 'text-burgundy-900'
                }`}
              >
                H 0.00 &nbsp; V 0.00
              </span>
              <span className="hidden sm:inline text-gold-500/40">&bull;</span>
              <span
                className={`hidden sm:inline font-serif italic text-sm ${
                  isVelvet ? 'text-ivory-200/80' : 'text-charcoal-800'
                }`}
              >
                {hoveredState
                  ? `${hoveredState.exhibit.title} (${hoveredState.exhibit.year}) — ${hoveredState.exhibit.category}`
                  : '31 Portfolio Highlights — Hover to ripple, click to inspect'}
              </span>
            </div>

            <span
              className={`inline-flex items-center gap-2 font-sans text-[10px] uppercase tracking-[0.22em] ${
                isVelvet ? 'text-gold-300/80' : 'text-burgundy-800'
              }`}
            >
              <Eye className="w-3.5 h-3.5 text-gold-500" />
              <span>Interactive Motion Archive</span>
            </span>
          </div>
        </div>
      </div>

      {/* FULL-SCREEN ROYAL ARCHIVAL DOSSIER LIGHTBOX (Portaled to document.body above all stacking contexts) */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {selectedExhibit && (
              <div className="fixed inset-0 z-[999] flex items-center justify-center p-3 sm:p-6 lg:p-10 select-none">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedExhibit(null)}
              className="absolute inset-0 bg-black/88 backdrop-blur-md"
            />

            <motion.div
              data-lenis-prevent
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 20 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-gradient-to-br from-[#240813] via-[#1A050D] to-[#120207] border-2 border-gold-400/60 shadow-[0_30px_90px_rgba(0,0,0,0.98)] rounded-xs z-10 flex flex-col no-scrollbar"
            >
              <div className="sticky top-0 z-20 flex items-center justify-between px-5 sm:px-8 py-3.5 bg-[#17030A]/95 border-b border-gold-500/30 backdrop-blur-md">
                <div className="flex items-center gap-3">
                  <span className="w-2 h-2 rotate-45 bg-gold-400" />
                  <span className="text-[11px] sm:text-xs uppercase tracking-royal text-gold-300 font-sans font-medium">
                    Brahma Events Archive &bull; {selectedExhibit.chapter}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <div className="flex items-center mr-2 border border-gold-500/30 rounded-xs overflow-hidden">
                    <button
                      type="button"
                      onClick={() => navigateExhibit('prev')}
                      title="Previous exhibit (Left arrow)"
                      className="p-1.5 hover:bg-gold-500/20 text-gold-300 transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <span className="px-2 text-[10px] font-serif text-gold-300/80 border-x border-gold-500/30">
                      {selectedExhibit.id} / {SALON_EXHIBITS.length}
                    </span>
                    <button
                      type="button"
                      onClick={() => navigateExhibit('next')}
                      title="Next exhibit (Right arrow)"
                      className="p-1.5 hover:bg-gold-500/20 text-gold-300 transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedExhibit(null)}
                    className="p-1.5 rounded-full hover:bg-gold-500/20 text-gold-300 hover:text-white transition-colors cursor-pointer"
                    aria-label="Close dossier"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-6 flex flex-col items-center">
                  <div className="relative p-3 sm:p-4 rounded-xs bg-gradient-to-br from-[#D8BD8A] via-[#B89458] to-[#6E4F22] border-2 sm:border-4 border-[#E2C58F] shadow-[0_20px_50px_rgba(0,0,0,0.9),inset_0_1px_3px_rgba(255,255,255,0.7),inset_0_-2px_4px_rgba(0,0,0,0.6)] w-full">
                    <div className="p-2 sm:p-3 bg-[#F6F0E6] border border-[#8C6F3D]/50 shadow-inner">
                      <div className="relative aspect-square sm:aspect-[4/3] overflow-hidden bg-charcoal-950">
                        <AnimatePresence mode="wait">
                          <motion.img
                            key={selectedExhibit.id}
                            src={selectedExhibit.image}
                            alt={selectedExhibit.title}
                            initial={{ opacity: 0, scale: 1.04 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.98 }}
                            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                            className="w-full h-full object-cover filter contrast-[1.06] brightness-[0.98]"
                          />
                        </AnimatePresence>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 w-full text-center">
                    <div className="inline-block px-5 py-1.5 bg-gradient-to-r from-[#8C6F3D] via-[#DFBA7F] to-[#8C6F3D] text-[#1F1206] font-serif font-bold text-xs uppercase tracking-widest rounded-xs shadow-[0_3px_10px_rgba(0,0,0,0.5)] border border-[#FFE7B3]">
                      ARCHIVE #{String(selectedExhibit.id).padStart(3, '0')} &bull;{' '}
                      {selectedExhibit.year === 'Year to be confirmed' ||
                      selectedExhibit.year === 'To be confirmed'
                        ? selectedExhibit.year
                        : `YEAR ${selectedExhibit.year}`}
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-6 flex flex-col space-y-5 text-left">
                  <div>
                    <span className="inline-block px-3 py-1 text-[10px] uppercase tracking-royal text-gold-300 bg-burgundy-900/60 border border-gold-500/30 rounded-xs mb-3">
                      {selectedExhibit.category}
                    </span>
                    <h3 className="font-serif text-2xl sm:text-3xl text-gold-200 leading-tight">
                      {selectedExhibit.title}
                    </h3>
                    <div className="flex items-center gap-2 text-ivory-300/70 text-xs sm:text-sm font-sans mt-2">
                      <MapPin className="w-3.5 h-3.5 text-gold-400 flex-shrink-0" />
                      <span>{selectedExhibit.provenance}</span>
                    </div>
                  </div>

                  <p className="text-ivory-200/90 font-sans text-sm sm:text-base leading-relaxed">
                    {selectedExhibit.description}
                  </p>

                  <div className="p-4 bg-[#2D0F1B]/70 border-l-2 border-gold-400 rounded-r-xs shadow-inner">
                    <p className="text-[10px] uppercase tracking-wider text-gold-400 font-serif font-bold mb-1">
                      Portfolio Note:
                    </p>
                    <p className="font-serif italic text-xs sm:text-sm text-ivory-100/90">
                      “{selectedExhibit.fieldNote}”
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-3 pt-2 text-xs border-t border-gold-500/20">
                    <div>
                      <p className="text-[10px] uppercase text-ivory-300/50 font-sans tracking-wide">
                        Production Team
                      </p>
                      <p className="text-ivory-100 font-serif font-medium mt-0.5">
                        {selectedExhibit.artisans}
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase text-ivory-300/50 font-sans tracking-wide">
                        Location
                      </p>
                      <p className="text-ivory-100 font-serif font-medium mt-0.5">
                        {selectedExhibit.venue}
                      </p>
                    </div>
                  </div>

                  <div className="pt-3">
                    <a
                      href={`https://wa.me/${BRAND_INFO.contact.whatsapp}?text=${encodeURIComponent(
                        `Hello Brahma Events, I am exploring your Legacy of Celebrations archive and saw Exhibit #${selectedExhibit.id}: "${selectedExhibit.title}" (${selectedExhibit.year}). I would like to enquire about planning a similar event.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2.5 w-full py-3 px-6 bg-gradient-to-r from-[#A37B3C] via-[#C5A36B] to-[#8C6F3D] hover:from-[#B89458] hover:via-[#DFBA7F] hover:to-[#A37B3C] text-[#241A19] font-sans font-semibold text-xs uppercase tracking-royal rounded-xs shadow-[0_6px_20px_rgba(0,0,0,0.6)] transition-all duration-300"
                    >
                      <MessageCircle className="w-4 h-4 fill-current" />
                      <span>Enquire About This Setup</span>
                    </a>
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
