import { useState, useRef, useEffect, useMemo } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Button from '../common/Button'
import IMAGES from '../../config/images'

gsap.registerPlugin(ScrollTrigger)

const DEFAULT_HERO_VIDEOS = ['/video/hero-1.mp4', '/video/hero-2.mp4']

export default function VideoHero({
  videoSrc,
  videoSources = DEFAULT_HERO_VIDEOS,
  posterSrc = IMAGES.hero.src,
}) {
  const playlist = useMemo(
    () => (videoSrc ? [videoSrc] : videoSources),
    [videoSrc, videoSources],
  )
  const [activeIndex, setActiveIndex] = useState(0)
  const [failedIndices, setFailedIndices] = useState([])
  const videoRefs = useRef([])
  const heroRef = useRef(null)
  const heroMediaRef = useRef(null)
  const heroContentRef = useRef(null)

  const allVideosFailed =
    playlist.length === 0 || failedIndices.length >= playlist.length

  useEffect(() => {
    if (allVideosFailed) return

    videoRefs.current.forEach((videoEl, idx) => {
      if (!videoEl) return
      if (idx === activeIndex) {
        if (videoEl.readyState > 0) {
          videoEl.currentTime = 0
        }
        videoEl.play().catch(() => {
          // Autoplay policy or interaction restriction handled
        })
      } else {
        videoEl.pause()
      }
    })
  }, [activeIndex, allVideosFailed, playlist])

  const handleVideoEnded = (idx) => {
    if (idx !== activeIndex || playlist.length <= 1) return

    setActiveIndex((prev) => {
      for (let offset = 1; offset <= playlist.length; offset += 1) {
        const nextIdx = (prev + offset) % playlist.length
        if (!failedIndices.includes(nextIdx)) {
          return nextIdx
        }
      }
      return prev
    })
  }

  const handleVideoError = (idx) => {
    setFailedIndices((prev) => {
      const nextFailed = prev.includes(idx) ? prev : [...prev, idx]
      if (idx === activeIndex && nextFailed.length < playlist.length) {
        for (let offset = 1; offset < playlist.length; offset += 1) {
          const nextIdx = (idx + offset) % playlist.length
          if (!nextFailed.includes(nextIdx)) {
            setActiveIndex(nextIdx)
            break
          }
        }
      }
      return nextFailed
    })
  }

  // GSAP ScrollTrigger parallax & scale out on hero scroll
  useEffect(() => {
    const heroEl = heroRef.current
    if (!heroEl) return undefined

    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        if (heroMediaRef.current) {
          gsap.to(heroMediaRef.current, {
            yPercent: 14,
            scale: 1.07,
            ease: 'none',
            scrollTrigger: {
              trigger: heroEl,
              start: 'top top',
              end: 'bottom top',
              scrub: true,
              invalidateOnRefresh: true,
            },
          })
        }
        if (heroContentRef.current) {
          gsap.to(heroContentRef.current, {
            y: -44,
            opacity: 0.2,
            ease: 'none',
            scrollTrigger: {
              trigger: heroEl,
              start: 'top top',
              end: 'bottom top',
              scrub: true,
              invalidateOnRefresh: true,
            },
          })
        }
      }, heroRef)

      return () => ctx.revert()
    })

    return () => mm.revert()
  }, [])

  const handleScrollToStory = (e) => {
    e.preventDefault()
    const target = document.querySelector('#about')
    if (target) {
      if (window.__lenis) {
        window.__lenis.scrollTo(target, { offset: -40, duration: 1.4 })
      } else {
        target.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative min-h-[100svh] sm:min-h-screen w-full flex items-end sm:items-center justify-center bg-burgundy-950 text-ivory-100 overflow-hidden"
    >
      {/* Background Media: Local Video Asset or Poster Fallback */}
      <div
        ref={heroMediaRef}
        className="pointer-events-none absolute inset-0 w-full h-full z-0 overflow-hidden will-change-transform"
      >
        {!allVideosFailed ? (
          playlist.map((src, idx) => (
            <video
              key={src}
              ref={(el) => {
                videoRefs.current[idx] = el
              }}
              src={src}
              autoPlay={idx === 0}
              muted
              loop={playlist.length === 1}
              playsInline
              preload="auto"
              poster={idx === 0 ? posterSrc : undefined}
              onEnded={() => handleVideoEnded(idx)}
              onError={() => handleVideoError(idx)}
              className={`absolute inset-0 w-full h-full object-cover object-center filter brightness-[0.72] sm:brightness-[0.58] contrast-[1.06] transition-opacity duration-700 ${
                idx === activeIndex
                  ? 'opacity-100 z-[1]'
                  : 'opacity-0 z-0 pointer-events-none'
              }`}
            />
          ))
        ) : (
          <motion.div
            initial={{ scale: 1.08 }}
            animate={{ scale: 1 }}
            transition={{ duration: 2.4, ease: [0.16, 1, 0.3, 1] }}
            className="w-full h-full"
          >
            <img
              src={posterSrc}
              alt="Brahma Events Cinematic Royal Palace Mandap"
              className="w-full h-full object-cover object-center filter brightness-[0.62] sm:brightness-[0.5] contrast-[1.06]"
            />
          </motion.div>
        )}
      </div>

      {/* Subtle Luxury Overlays: Keep upper video vivid on mobile, crisp scrim behind text */}
      <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-burgundy-950/95 via-burgundy-950/35 sm:via-burgundy-950/30 to-burgundy-950/50 sm:to-burgundy-950/60" />
      <div className="pointer-events-none absolute inset-0 z-[1] bg-black/10 sm:bg-black/25" />

      {/* Central Content */}
      <div
        ref={heroContentRef}
        className="relative z-10 w-full max-w-5xl mx-auto px-5 sm:px-8 text-center flex flex-col items-center pt-24 pb-10 sm:pt-24 sm:pb-16 will-change-transform"
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center w-full"
        >
          {/* Headline */}
          <h1 className="font-serif text-[1.9rem] leading-[1.16] sm:text-5xl md:text-6xl lg:text-7xl font-normal sm:leading-[1.08] tracking-tight text-ivory-50 max-w-4xl drop-shadow-[0_4px_24px_rgba(0,0,0,0.8)] mb-5 sm:mb-7">
            &ldquo;Some celebrations become memories. <br />
            <span className="italic text-gold-400 font-light">Some become legacies.&rdquo;</span>
          </h1>

          {/* Minimal Explore Our Story CTA */}
          <div className="mt-1 sm:mt-4 w-full max-w-[300px] sm:max-w-none sm:w-auto flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4">
            <Button
              href="#about"
              onClick={handleScrollToStory}
              variant="gold"
              size="lg"
              className="w-full sm:w-auto !px-6 !py-3.5 !text-[11px] sm:!px-9 sm:!py-4 sm:!text-sm shadow-[0_8px_24px_rgba(0,0,0,0.45)]"
            >
              Explore Our Story
            </Button>
            <Button
              href="#contact"
              variant="outline"
              size="lg"
              className="w-full sm:w-auto !px-6 !py-3.5 !text-[11px] sm:!px-9 sm:!py-4 sm:!text-sm bg-burgundy-950/50 backdrop-blur-sm border-gold-400/75 text-gold-200 hover:text-gold-100"
            >
              Plan a Celebration
            </Button>
          </div>
        </motion.div>
      </div>

      {/* Bottom ambient gold hairline */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/35 to-transparent z-10" />
    </section>
  )
}
