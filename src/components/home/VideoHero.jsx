import { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Crown } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Button from '../common/Button'
import IMAGES from '../../config/images'
import localHeroVideo from './video/SRI SAI DECORATIONS 2.mp4'

gsap.registerPlugin(ScrollTrigger)

export default function VideoHero({
  videoSrc = localHeroVideo,
  posterSrc = IMAGES.hero.src,
}) {
  const [videoError, setVideoError] = useState(false)
  const videoRef = useRef(null)
  const heroRef = useRef(null)
  const heroMediaRef = useRef(null)
  const heroContentRef = useRef(null)

  useEffect(() => {
    // Attempt play to avoid autoplay policy restrictions
    if (videoRef.current) {
      videoRef.current.play().catch(() => {
        // Autoplay policy or interaction restriction handled
      })
    }
  }, [])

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
    const target = document.querySelector('#legacy-wall')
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
      className="relative min-h-screen w-full flex items-center justify-center bg-burgundy-950 text-ivory-100 overflow-hidden"
    >
      {/* Background Media: Local Video Asset or Poster Fallback */}
      <div
        ref={heroMediaRef}
        className="absolute inset-0 w-full h-full z-0 overflow-hidden will-change-transform"
      >
        {!videoError ? (
          <video
            ref={videoRef}
            autoPlay
            muted
            loop
            playsInline
            poster={posterSrc}
            onError={() => setVideoError(true)}
            className="w-full h-full object-cover object-center filter brightness-[0.45] contrast-[1.08]"
          >
            <source src={videoSrc} type="video/mp4" />
            <source src="/video/hero.mp4" type="video/mp4" />
            <source src="/video/SRI SAI DECORATIONS 2.mp4" type="video/mp4" />
          </video>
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
              className="w-full h-full object-cover object-center filter brightness-[0.42] contrast-[1.08]"
            />
          </motion.div>
        )}
      </div>

      {/* Subtle Dark Luxury Overlays for High Legibility */}
      <div className="absolute inset-0 z-1 bg-gradient-to-t from-burgundy-950 via-burgundy-950/40 to-burgundy-950/70" />
      <div className="absolute inset-0 z-1 bg-black/35" />

      {/* Central Content */}
      <div
        ref={heroContentRef}
        className="relative z-10 max-w-5xl mx-auto px-6 sm:px-8 text-center flex flex-col items-center pt-20 pb-16 will-change-transform"
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center"
        >
          {/* Royal Crest / Eyebrow */}
          <div className="inline-flex items-center space-x-2.5 px-4 py-1.5 border border-gold-500/40 bg-burgundy-950/80 backdrop-blur-md mb-8 shadow-lg">
            <Crown className="w-3.5 h-3.5 text-gold-400" />
            <span className="font-royal text-[10px] sm:text-[11px] uppercase tracking-royal text-gold-200">
              Brahma Events &bull; Rayagada, Odisha
            </span>
          </div>

          {/* Headline */}
          <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-normal leading-[1.12] sm:leading-[1.08] tracking-tight text-ivory-50 max-w-4xl drop-shadow-lg mb-6">
            &ldquo;Some celebrations become memories. <br className="hidden sm:inline" />
            <span className="italic text-gold-400 font-light">Some become legacies.&rdquo;</span>
          </h1>

          {/* Gold Hairline Ornament */}
          <div className="flex items-center justify-center space-x-4 my-2 w-full max-w-xs">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent to-gold-500/80" />
            <span className="text-gold-400 font-serif text-xs select-none">✦</span>
            <div className="h-px flex-1 bg-gradient-to-l from-transparent to-gold-500/80" />
          </div>

          {/* Supporting Text */}
          <p className="font-sans text-sm sm:text-base md:text-lg text-ivory-200/90 font-light tracking-wide max-w-2xl leading-relaxed my-6">
            Creating extraordinary celebrations for over two decades.
          </p>

          {/* Minimal Explore Our Story CTA */}
          <div className="mt-4 flex flex-col sm:flex-row items-center gap-4">
            <Button
              href="#legacy-wall"
              onClick={handleScrollToStory}
              variant="gold"
              size="lg"
            >
              Explore Our Story
            </Button>
            <Button
              href="#contact"
              variant="outline"
              size="lg"
            >
              Plan a Celebration
            </Button>
          </div>
        </motion.div>
      </div>

      {/* Subtle Scroll Indicator */}
      <a
        href="#legacy-wall"
        onClick={handleScrollToStory}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center space-y-2 text-gold-400/80 hover:text-gold-200 transition-colors group cursor-pointer"
        aria-label="Scroll to The Legacy Wall"
      >
        <span className="font-royal text-[9px] uppercase tracking-royal select-none">
          Archive
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="w-5 h-8 border border-gold-500/40 rounded-full flex items-start justify-center p-1"
        >
          <div className="w-1 h-2 bg-gold-400 rounded-full" />
        </motion.div>
      </a>

      {/* Bottom ambient gold hairline */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/35 to-transparent z-10" />
    </section>
  )
}
